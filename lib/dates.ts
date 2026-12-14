import type { Job, Lang } from "@/data";

const months = {
  es: ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

export function formatPeriod({ start, end }: Job, lang: Lang) {
  const format = (value: string) => {
    const [year, month] = value.split("-");
    return `${months[lang][Number(month) - 1]} ${year}`;
  };
  return `${format(start)} - ${end ? format(end) : lang === "es" ? "actualidad" : "present"}`;
}

/** Duración contando el mes inicial y el final, como LinkedIn. */
export function formatDuration(start: string, end: string, lang: Lang) {
  const [y1, m1] = start.split("-").map(Number);
  const [y2, m2] = end.split("-").map(Number);
  const total = (y2 - y1) * 12 + (m2 - m1) + 1;
  const plural = (n: number, one: string, many: string) => (n ? `${n} ${n === 1 ? one : many}` : "");
  const [year, years, month, monthPlural] = lang === "es" ? ["año", "años", "mes", "meses"] : ["year", "years", "month", "months"];
  return [plural(Math.floor(total / 12), year, years), plural(total % 12, month, monthPlural)].filter(Boolean).join(" ");
}
