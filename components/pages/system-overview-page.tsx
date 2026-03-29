import { ArrowRightLeft, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSystemOverviewContent } from "@/data/system-overview";
import { defaultLocale, type Locale } from "@/data/i18n";

type SystemOverviewPageViewProps = {
  locale?: Locale;
};

export function SystemOverviewPageView({
  locale = defaultLocale,
}: SystemOverviewPageViewProps) {
  const content = getSystemOverviewContent(locale);

  return (
    <div className="flex w-full flex-col gap-8 lg:gap-12">
      <section className="animate-fade-up rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8 lg:p-10">
        <div className="max-w-4xl space-y-5">
          <Badge variant="muted" className="w-fit rounded-full">
            {content.eyebrow}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {content.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            {content.description}
          </p>
        </div>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-1 rounded-[2rem] border border-amber-100 bg-[linear-gradient(180deg,#fffdf8_0%,#fff6ea_100%)] p-6 shadow-[0_24px_80px_rgba(217,119,6,0.08)] sm:p-8 lg:p-10">
        <div className="mb-8 max-w-2xl space-y-3">
          <Badge className="w-fit border-amber-200 bg-white text-amber-700">
            {content.mapBadge}
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {content.gridTitle}
          </h2>
          <p className="text-base leading-7 text-slate-600">
            {content.gridDescription}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr_1fr]">
          <div className="grid gap-5">
            {content.ecosystem.slice(0, 2).map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="rounded-[1.75rem] border-slate-200 bg-white/90">
                  <CardContent className="p-6">
                    <div className={`inline-flex rounded-2xl border px-4 py-4 ${item.accent}`}>
                      <Icon className="size-6" />
                    </div>
                    <p className="mt-5 text-xl font-semibold text-slate-950">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="flex items-center justify-center">
            <Card className="relative w-full overflow-hidden rounded-[2rem] border-amber-200 bg-[linear-gradient(180deg,#fff6e5_0%,#ffffff_100%)]">
              <div className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-amber-200/40 blur-2xl" />
              <div className="absolute -right-8 bottom-8 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl" />
              <CardHeader className="relative items-center text-center">
                <div className="flex size-16 items-center justify-center rounded-3xl bg-slate-950 text-amber-300 shadow-[0_20px_50px_rgba(15,23,42,0.18)]">
                  <Sparkles className="size-7" />
                </div>
                <Badge className="mt-4 w-fit border-amber-200 bg-white text-amber-700">
                  {content.centerLabel}
                </Badge>
                <CardTitle className="text-3xl">{content.centerTitle}</CardTitle>
                <CardDescription className="max-w-sm text-base leading-7">
                  {content.centerDescription}
                </CardDescription>
              </CardHeader>
              <CardContent className="relative pb-8">
                <div className="mx-auto flex max-w-xs items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                  <ArrowRightLeft className="size-4 text-amber-600" />
                  {content.flowLabel}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-5">
            {content.ecosystem.slice(2, 4).map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="rounded-[1.75rem] border-slate-200 bg-white/90">
                  <CardContent className="p-6">
                    <div className={`inline-flex rounded-2xl border px-4 py-4 ${item.accent}`}>
                      <Icon className="size-6" />
                    </div>
                    <p className="mt-5 text-xl font-semibold text-slate-950">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {content.ecosystem.slice(4).map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-[1.75rem] border-slate-200 bg-white/90">
                <CardContent className="flex gap-4 p-6">
                  <div className={`inline-flex h-fit rounded-2xl border px-4 py-4 ${item.accent}`}>
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-950">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
