export function delayedWindow(q: string, start: number, dates: string[]) {
  if (
    !start ||
    !dates.length ||
    /20\d\d[-年/.]/.test(q) ||
    !/(最近|过去|近\s*\d|last|past|latest|直近|최근|últimos|derniers|letzten|последн|terakhir|gần đây)/i.test(
      q,
    )
  )
    return false;
  return (
    Date.parse(dates.at(-1)!) <
    Math.floor(start / 86400000) * 86400000 - 86400000
  );
}
const copy = {
  zh: "数据更新延迟，最新完整日",
  "zh-Hant": "資料更新延遲，最新完整日",
  en: "Delayed data · Last complete day",
  ja: "データ遅延・最終日",
  ko: "데이터 지연 · 최종일",
  es: "Datos con retraso · Último día",
  fr: "Données retardées · Dernier jour",
  de: "Daten verzögert · Letzter Tag",
  pt: "Dados atrasados · Último dia",
  ru: "Задержка данных · Последний день",
  id: "Data tertunda · Hari terakhir",
  vi: "Dữ liệu trễ · Ngày cuối",
};
export const cutoffText = (lang: string) => copy[lang] || copy.en;
