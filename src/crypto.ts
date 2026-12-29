import { wantsNews, webGuide } from "./context.ts";
import {
  chartInstruction,
  replyLanguage,
  type ReplyLanguage,
} from "./language.ts";
import type { DomeryApi, NewConversationParams } from "./api.ts";
import {
  conversationIdFrom,
  messageIdFrom,
  lastCompletedMessage,
} from "./fragment.ts";
export const repo = "market-3e99134e-0abb-4da7-94fc-5d44a82dd19d";
export const valid = (v: unknown): v is string =>
  typeof v === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(v);
export function requestCrypto(
  question: string,
  id?: string,
  lang: ReplyLanguage = replyLanguage(question),
  search = wantsNews(question),
): NewConversationParams {
  if (!question?.trim() || (id !== undefined && !valid(id)))
    throw Error("Invalid request");
  const guidance =
    lang === "zh"
      ? "仅使用指定的加密货币知识库。除非用户明确指定其他语言，否则标题、表头和正文均用简体中文。先简述结论，注明数据表、交易所、交易对、计价单位、时区、实际区间和最新完整数据日期。剔除未结束的当日，不把历史日线当实时行情。不同交易所或计价单位不可直接混算。说明缺失或延迟，仅报告实际计算的指标。比较时使用 Markdown 表格。"
      : "Use only the selected crypto dataset. Reply in the requested language or that of the question. Lead with findings. State the table, venue, pairs, quote units, time zone, range and latest complete date. Exclude incomplete days. Do not mix venues or quotes. Disclose stale or missing data, never claim live quotes. Report only computed metrics. Use Markdown tables for comparisons.";
  return {
    content:
      question.trim() +
      "\n\n" +
      (search
        ? guidance.replace(
            /^Use only [^.]+\. ?|^仅使用指定的加密货币知识库。/,
            "",
          ) + webGuide
        : guidance) +
      (question.includes("The client renders") ? "" : chartInstruction(lang)),
    model_id: "20210", // DeepSeek V4.1 Flash
    thinking_enabled: false,
    ...(search ? { use_search: 1 as const } : {}),
    repo_info: [{ type: "table_repo", values: [repo] }],
    ...(id ? { conversation_id: id } : {}),
  };
}
export async function start(
  api: DomeryApi,
  q: string,
  previous?: string,
  lang?: ReplyLanguage,
  search?: boolean,
) {
  const r = await api.newConversation(requestCrypto(q, previous, lang, search));
  const id = conversationIdFrom(r) || previous,
    mid = messageIdFrom(r);
  if (!valid(id) || !valid(mid)) throw Error("Unconfirmed submission");
  return { id, mid };
}
export async function inspect(api: DomeryApi, id: string, mid: string) {
  if (!valid(id) || !valid(mid)) throw Error("Invalid IDs");
  const find = (d: any) =>
    (Array.isArray(d) ? d : (d?.messages ?? [])).find(
      (m: any) => (m.message_id ?? m.messageId ?? m.id) === mid,
    );
  const result = await api.listMessages(id);
  let m = find(result.data);
  if (!m) return { state: "unresolved" };
  if (Number(m.status) === -1)
    m = find((await api.listMessages(id, false)).data);
  if (!m || m.message_type === "user" || m.role === "user")
    return { state: "unresolved" };
  switch (String(m.status)) {
    case "1":
      return { state: "pending" };
    case "2":
      return { state: "stopped" };
    case "3":
      return { state: "needs-input" };
    case "5":
      return { state: "failed" };
    case "0": {
      const content = lastCompletedMessage(result, mid)?.content;
      return content?.trim()
        ? { state: "ready", content }
        : { state: "unresolved" };
    }
    default:
      return { state: "unresolved" };
  }
}
