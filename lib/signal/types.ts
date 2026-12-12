export const signalCategories = {
  ai: "AI & Models",
  tools: "Developer Tools",
  frameworks: "Frameworks",
  automation: "Automation",
} as const;

export type SignalCategory = keyof typeof signalCategories;

export type SignalArticle = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  publishedAt: string | null;
  excerpt: string;
  category: SignalCategory;
  kind: "story" | "release";
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function formatSignalDate(value: string) {
  return dateFormat.format(new Date(value));
}
