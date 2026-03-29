"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Languages, Menu, Rocket } from "lucide-react";
import { getSiteContent } from "@/data/content";
import { languageLabels, supportedLocales, type Locale } from "@/data/i18n";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { ActionFormDialog } from "@/components/forms/action-form-dialog";
import { cn } from "@/lib/utils";
import { switchLocaleInPathname, withLocale } from "@/lib/locale-routing";

const compactLanguageLabels: Record<Locale, string> = {
  hi: "हि",
  en: "EN",
};

type NavbarProps = {
  locale: Locale;
};

export function Navbar({ locale }: NavbarProps) {
  const content = getSiteContent(locale);
  const [isCompact, setIsCompact] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 48);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 text-slate-900 backdrop-blur-2xl transition-all duration-300",
        isCompact
          ? "border-b border-white/80 bg-white/90 shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
          : "border-b border-white/70 bg-white/78 shadow-[0_16px_40px_rgba(15,23,42,0.08)]",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-[min(92vw,1440px)] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 2xl:w-[80vw]",
          isCompact ? "py-2.5" : "py-3.5",
        )}
      >
        <Link
          className="flex min-w-0 shrink-0 items-center gap-3"
          href={withLocale(locale, "/")}
        >
          <div
            className={cn(
              "flex items-center justify-center border border-white/80 bg-[linear-gradient(135deg,#ff9f32_0%,#fff7e6_52%,#1f9d55_100%)] font-bold tracking-[0.28em] text-slate-950 shadow-[0_14px_32px_rgba(245,158,11,0.22)] transition-all duration-300",
              isCompact ? "h-10 w-10 rounded-[1rem] text-xs" : "h-11 w-11 rounded-[1.15rem] text-sm",
            )}
            >
              {content.brand.shortName}
            </div>
          <div
            className={cn(
              "min-w-0 overflow-hidden transition-all duration-300",
              isCompact
                ? "max-w-0 opacity-0"
                : "max-w-[9rem] opacity-100 lg:max-w-[10.5rem] xl:max-w-[14rem]",
            )}
          >
            <p className="truncate text-lg font-semibold tracking-tight text-slate-950">
              {content.brand.name}
            </p>
            <p className="hidden truncate text-xs uppercase tracking-[0.28em] text-slate-500 xl:block">
              {content.brand.tagline}
            </p>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className={cn(
            "hidden min-w-0 flex-1 items-center justify-center md:flex",
            isCompact
              ? "gap-0.5 rounded-full border border-slate-200/80 bg-white/92 px-1.5 py-1.5 shadow-[0_10px_24px_rgba(15,23,42,0.06)]"
              : "gap-1 rounded-[1.35rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(255,247,235,0.88)_100%)] px-2 py-2 shadow-[0_10px_30px_rgba(15,23,42,0.04)]",
          )}
        >
          {content.navigation.primary.map((item) => (
            <Link
              key={item.href}
              className={cn(
                "whitespace-nowrap rounded-full font-medium text-slate-700 transition hover:bg-white hover:text-slate-950 hover:shadow-sm",
                isCompact
                  ? "px-2.5 py-2 text-[12px] lg:px-3"
                  : "px-2.5 py-2 text-[12px] lg:px-3 lg:text-[13px] xl:px-3.5 xl:text-sm",
              )}
              href={withLocale(locale, item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <div
            className={cn(
              "flex items-center overflow-hidden rounded-full border border-amber-100 bg-white/90 text-xs font-medium text-slate-600 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-300",
              isCompact ? "gap-1 px-2 py-1.5" : "gap-1.5 px-2.5 py-2",
            )}
          >
            <Languages className="size-4 shrink-0 text-amber-600" />
            <div
              className={cn(
                "flex items-center transition-all duration-300",
                isCompact ? "max-w-[5rem] opacity-100" : "max-w-[8rem] opacity-100",
              )}
            >
              {supportedLocales.map((itemLocale) => (
                <span
                  key={itemLocale}
                  className={
                    itemLocale === locale
                      ? "mr-2 rounded-full bg-amber-50 px-2 py-1 text-slate-950 shadow-sm last:mr-0"
                      : "mr-2 last:mr-0"
                  }
                >
                  <Link href={switchLocaleInPathname(pathname, itemLocale)}>
                    {isCompact ? compactLanguageLabels[itemLocale] : languageLabels[itemLocale]}
                  </Link>
                </span>
              ))}
            </div>
          </div>

          <ActionFormDialog
            locale={locale}
            triggerClassName={cn(
              isCompact ? "animate-pulse-glow" : undefined,
              !isCompact ? "px-4 lg:px-4 xl:px-5" : undefined,
            )}
            triggerIcon={<Rocket className="size-4" />}
            triggerLabel={isCompact ? "" : content.navigation.cta}
            triggerSize={isCompact ? "icon" : "default"}
            triggerVariant={isCompact ? "default" : "secondary"}
            type="book_demo"
          />
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              aria-label="Open navigation menu"
              className="md:hidden"
              size="icon"
              variant="outline"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader className="pr-12">
              <Badge className="w-fit">{languageLabels[locale]}</Badge>
              <SheetTitle>{content.brand.name}</SheetTitle>
              <SheetDescription>{content.brand.tagline}</SheetDescription>
            </SheetHeader>

            <div className="mt-8 flex flex-col gap-3">
              {content.navigation.primary.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    href={withLocale(locale, item.href)}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {supportedLocales.map((itemLocale) => (
                <Badge
                  key={itemLocale}
                  className={itemLocale === locale ? "" : "border-slate-200 bg-slate-50 text-slate-600"}
                  variant={itemLocale === locale ? "default" : "muted"}
                >
                  <Link href={switchLocaleInPathname(pathname, itemLocale)}>
                    {languageLabels[itemLocale]}
                  </Link>
                </Badge>
              ))}
            </div>

            <ActionFormDialog
              locale={locale}
              triggerClassName="mt-8 w-full animate-pulse-glow"
              triggerLabel={content.navigation.cta}
              triggerSize="lg"
              type="book_demo"
            />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
