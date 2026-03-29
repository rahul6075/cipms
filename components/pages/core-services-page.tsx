import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCoreServicesContent } from "@/data/core-services";
import { defaultLocale, type Locale } from "@/data/i18n";
import { withLocale } from "@/lib/locale-routing";

type CoreServicesPageViewProps = {
  locale?: Locale;
};

export function CoreServicesPageView({
  locale = defaultLocale,
}: CoreServicesPageViewProps) {
  const content = getCoreServicesContent(locale);

  return (
    <div className="flex w-full flex-col gap-8 lg:gap-12">
      <section className="animate-fade-up grid gap-8 rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
        <div className="space-y-6">
          <Badge variant="muted" className="w-fit rounded-full">
            {content.eyebrow}
          </Badge>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {content.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              {content.description}
            </p>
          </div>
          <Button asChild size="lg">
            <Link href={withLocale(locale, "#services-grid")}>
              {content.ctaLabel}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <Card className="overflow-hidden border-slate-900/10 bg-slate-950 text-white">
          <CardHeader className="border-b border-white/10">
            <Badge className="w-fit">{content.snapshotBadge}</Badge>
            <CardTitle className="text-2xl text-white">
              {content.snapshotTitle}
            </CardTitle>
            <CardDescription className="text-slate-300">
              {content.snapshotDescription}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {content.highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-cyan-400/15 p-3 text-cyan-300">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-white">
                          {item.value}
                        </p>
                        <p className="text-sm text-slate-400">{item.label}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-medium text-slate-300">
                {content.coverageLabel}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {content.sections.map((section) => (
                  <div
                    key={section.title}
                    className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                  >
                    <p className="text-sm font-medium text-white">
                      {section.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      {section.points[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section
        className="animate-fade-up animate-fade-up-delay-1 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        id="services-grid"
      >
        {content.sections.map((section) => {
          const Icon = section.icon;

          return (
            <Card
              key={section.title}
              className="group h-full rounded-[1.75rem] bg-white/88 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
            >
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
                  <Icon className="size-5" />
                </div>
                <CardTitle className="mt-4 text-2xl">{section.title}</CardTitle>
                <CardDescription className="text-base leading-7">
                  {section.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {section.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan-600" />
                    <p className="text-sm leading-6 text-slate-600">{point}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
