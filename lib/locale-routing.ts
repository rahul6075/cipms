import { defaultLocale, supportedLocales, type Locale } from "@/data/i18n";

export function isLocale(value: string): value is Locale {
  return supportedLocales.includes(value as Locale);
}

export function withLocale(locale: Locale, href: string) {
  if (!href) {
    return `/${locale}`;
  }

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return href;
  }

  if (href.startsWith("#")) {
    return `/${locale}${href}`;
  }

  if (href === "/") {
    return `/${locale}`;
  }

  if (href.startsWith("/")) {
    const segments = href.split("/").filter(Boolean);

    if (segments[0] && isLocale(segments[0])) {
      segments[0] = locale;
      return `/${segments.join("/")}`;
    }

    return `/${locale}${href}`;
  }

  return `/${locale}/${href}`;
}

export function switchLocaleInPathname(pathname: string, locale: Locale) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] && isLocale(segments[0])) {
    segments[0] = locale;
    return `/${segments.join("/")}`;
  }

  if (pathname === "/") {
    return `/${locale}`;
  }

  return withLocale(locale, pathname || `/${defaultLocale}`);
}
