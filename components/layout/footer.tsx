import Link from "next/link";
import { ArrowUpRight, Mail, RadioTower, Users } from "lucide-react";
import { getSiteContent } from "@/data/content";
import { type Locale } from "@/data/i18n";
import { ActionFormDialog } from "@/components/forms/action-form-dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { withLocale } from "@/lib/locale-routing";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  const content = getSiteContent(locale);

  return (
    <footer
      className="border-t border-amber-100/80 bg-[linear-gradient(180deg,#fffdf9_0%,#fff7ec_38%,#f4f7f2_100%)] text-slate-700"
      id="contact"
    >
      <div className="mx-auto grid w-[min(92vw,1440px)] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8 2xl:w-[80vw]">
        <div className="space-y-6">
          <div className="space-y-3">
            <Badge className="w-fit border-amber-200 bg-white text-amber-700">
              {content.footer.eyebrow}
            </Badge>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {content.footer.title}
            </h2>
            <p className="max-w-2xl text-base leading-7 text-slate-600">
              {content.footer.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {content.footer.quickLinks.map((item) => (
              <Link
                key={item.href}
                className="inline-flex items-center gap-2 rounded-full border border-amber-100 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-amber-200 hover:bg-amber-50 hover:text-slate-950"
                href={withLocale(locale, item.href)}
              >
                {item.label}
                <ArrowUpRight className="size-4" />
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionFormDialog
              locale={locale}
              triggerLabel={locale === "hi" ? "डेमो बुक करें" : "Book Demo"}
              type="book_demo"
            />
            <ActionFormDialog
              locale={locale}
              triggerLabel={locale === "hi" ? "संपर्क करें" : "Contact Us"}
              triggerVariant="outline"
              type="contact"
            />
            <ActionFormDialog
              locale={locale}
              triggerLabel={locale === "hi" ? "सुझाव / शिकायत" : "Suggestion / Complaint"}
              triggerVariant="outline"
              type="suggestion_complaint"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="border-amber-100 bg-white/88 text-slate-900 shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
              <CardContent className="flex items-start gap-3 p-5">
                <RadioTower className="mt-0.5 size-5 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold">
                    {content.footer.featureCards[0]?.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {content.footer.featureCards[0]?.description}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-amber-100 bg-white/88 text-slate-900 shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
              <CardContent className="flex items-start gap-3 p-5">
                <Users className="mt-0.5 size-5 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold">
                    {content.footer.featureCards[1]?.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {content.footer.featureCards[1]?.description}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-amber-100 bg-white/88 text-slate-900 shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
              <CardContent className="flex items-start gap-3 p-5">
                <Mail className="mt-0.5 size-5 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold">
                    {content.footer.featureCards[2]?.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {content.footer.featureCards[2]?.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {content.footer.columns.map((column) => (
            <div key={column.title} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                {column.title}
              </h3>
              <div className="flex flex-col gap-3 text-sm">
                {column.links.map((item) => (
                  <Link
                    key={item.href}
                    className="transition hover:text-slate-950"
                    href={withLocale(locale, item.href)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-amber-100">
        <div className="mx-auto flex w-[min(92vw,1440px)] flex-col gap-3 px-4 py-5 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 2xl:w-[80vw]">
          <p>{content.footer.copyright}</p>
          <p>{content.footer.closingLine}</p>
        </div>
      </div>
    </footer>
  );
}
