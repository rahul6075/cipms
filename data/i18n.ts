export const supportedLocales = ["hi", "en"] as const;

export type Locale = (typeof supportedLocales)[number];

export const defaultLocale: Locale = "hi";

export const languageLabels: Record<Locale, string> = {
  hi: "हिन्दी",
  en: "English",
};
