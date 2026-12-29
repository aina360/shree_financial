import services from "@/content/services.json";

type Sec = { h: string; html: string };
const S = services as Record<string, { title: string; sections: Sec[] }>;

const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/** First real paragraph of a service page, straight from the original Shah copy. */
export function serviceSummary(slug: string): string {
  const secs = S[slug]?.sections ?? [];
  for (const s of secs) {
    const ps = [...s.html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).filter((t) => t.length > 60);
    if (ps.length) return ps[0];
  }
  return "";
}

/** Bold lead-in terms of the first bulleted list (e.g. the fund types) used as chips. */
export function serviceChips(slug: string, max = 4): string[] {
  const secs = S[slug]?.sections ?? [];
  for (const s of secs) {
    if (!/<ul>/.test(s.html)) continue;
    const terms = [...s.html.matchAll(/<li>\s*<b>([\s\S]*?)<\/b>/g)].map((m) => text(m[1]).replace(/[:\-–]\s*$/, ""));
    if (terms.length) return terms.slice(0, max);
  }
  return [];
}
