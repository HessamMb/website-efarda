import type { Locale } from "@/i18n/provider";

export function pageAlternates(locale: Locale, path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const fa = base + path;
  const en = base + "/en" + path;
  return {
    canonical: locale === "en" ? en : fa,
    languages: { fa, en, "x-default": fa },
  };
}
