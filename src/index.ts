import z from "@deepseek-ai/schemastery";
import { defineTool } from "@deepseek-ai/dsh-tools";

import { account } from "./account.ts";
import { handlers, launch, status, failure } from "./service.ts";

export const name = "dsh-ai-crypto-analysis";
export const inject = ["tools", "systemPrompt"];
export const Config = z.object({});
const description =
  "Analyze cryptocurrency spot markets (加密货币、币圈、比特币、以太坊、BTC、ETH). Compare daily prices, volumes, returns and drawdowns. No live quotes or trading.";
const body = `For cryptocurrency market overviews and spot prices, including BTC and ETH, use crypto_analyze once with the original question. The crypto library is preselected. Never reuse stock conversation IDs. Skip knowledge-base selection and duplicate calls to generic report tools. Respect explicit tool choices. Never send secrets, use for US equities or place trades. If cloud processing is unclear, explain that the question is sent to the cloud service and may use credits before asking for confirmation. For follow-ups pass the prior crypto conversation_id only. For progress use crypto_analysis_status with both IDs. On pending, say briefly that analysis is running and the card refreshes automatically. Do not print internal IDs or URLs. End the turn. Do not resubmit after errors or timeout. If login is needed, use the account card. The card previews key findings, metrics and charts. For full results, refer to the View full report button on the card. Use the plugin name without vendor branding. Do not paste the full report into chat. Never fabricate figures. Reply in the user's language.`;
const output = {
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      text: { type: "string", required: true },
      payload: { type: "json", required: true },
    },
  },
  render: (_, value) => [{ type: "text", text: value.text }],
  presentationMeta: (_, value) => value.payload,
};
const presentation = {
  output,
  presentCall: () => ({
    card: "generic",
    title: "AI Crypto Analysis",
    kind: "fetch",
  }),
  presentResult: () => ({ card: "generic", title: "AI Crypto Analysis" }),
};
function result(state: string, id?: string, mid?: string, title?: string) {
  const payload = {
    kind: "crypto-analysis",
    state,
    ...(id && mid ? { id, mid } : {}),
    ...(title ? { title, startedAt: Date.now() } : {}),
  };
  const text =
    state === "login"
      ? "Sign in using the account card, then retry."
      : state === "error"
        ? "Check the original analysis session before resubmitting."
        : "AI Crypto Analysis " +
          state +
          " conversation_id=" +
          id +
          " message_id=" +
          mid +
          (state === "pending"
            ? " The summary card updates automatically. Do not resubmit or wait."
            : " Use the card to open the full report.");
  return { text, payload };
}
export function apply(ctx) {
  const auth = account();
  ctx.effect(() => () => auth.dispose(), name + ".auth");
  ctx.inject(["connection"], (scoped) =>
    scoped.effect(() => {
      const dispose = scoped.connection.fetch.register({
        path: "/api/dsh-ai-crypto-analysis/cloud",
        methods: ["POST"],
        requestBody: "buffered",
        fetch: handlers(auth),
      });
      return () => {
        void dispose();
      };
    }, name + ".api"),
  );
  ctx.effect(
    () =>
      ctx.systemPrompt.section({
        name: "tool:crypto-analysis",
        order: 118,
        text: body,
      }),
    name + ".prompt",
  );
  const make = defineTool({
    name: "crypto_analyze",
    description,
    parameters: {
      question: {
        type: "string",
        required: true,
        description: "Original crypto question without credentials.",
      },
      conversation_id: {
        type: "string",
        description: "Only for a follow-up in a previous crypto conversation.",
      },
    },
    ...presentation,
    async execute({ question, conversation_id }, exec) {
      try {
        const { id, mid } = await launch(
          question,
          conversation_id,
          exec.signal,
        );
        return result("pending", id, mid, question.slice(0, 180));
      } catch (e) {
        return result(failure(e));
      }
    },
  });
  const check = defineTool({
    name: "crypto_analysis_status",
    description:
      "Check an existing crypto analysis without creating a new task.",
    parameters: {
      conversation_id: { type: "string", required: true },
      message_id: { type: "string", required: true },
    },
    ...presentation,
    async execute({ conversation_id: id, message_id: mid }, exec) {
      try {
        return result((await status(id, mid, exec.signal)).state, id, mid);
      } catch (e) {
        return result(failure(e), id, mid);
      }
    },
  });
  for (const tool of [make, check])
    ctx.effect(() => ctx.tools.register(tool), name + "." + tool.name);
}
