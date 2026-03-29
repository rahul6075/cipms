import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  getNewsMediaContent,
  newsMediaStatusColors,
} from "@/data/news-media";
import { defaultLocale, type Locale } from "@/data/i18n";

type NewsMediaPageViewProps = {
  locale?: Locale;
};

export function NewsMediaPageView({
  locale = defaultLocale,
}: NewsMediaPageViewProps) {
  const content = getNewsMediaContent(locale);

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

      <section className="animate-fade-up animate-fade-up-delay-1 space-y-6">
        <div className="max-w-2xl space-y-3">
          <Badge className="w-fit border-sky-200 bg-sky-50 text-sky-700">
            {content.featuresTitle}
          </Badge>
          <p className="text-base leading-7 text-slate-600">
            {content.featuresDescription}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {content.features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="group h-full rounded-[1.75rem] border-slate-200 bg-white/90 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
              >
                <CardContent className="p-6">
                  <div className={`inline-flex rounded-2xl border px-4 py-4 ${feature.accent}`}>
                    <Icon className="size-6" />
                  </div>
                  <p className="mt-5 text-xl font-semibold text-slate-950">{feature.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-2 rounded-[2rem] border border-sky-100 bg-[linear-gradient(180deg,#fffdfb_0%,#f2f9ff_100%)] p-6 shadow-[0_24px_80px_rgba(14,165,233,0.08)] sm:p-8 lg:p-10">
        <div className="mb-8 max-w-2xl space-y-3">
          <Badge className="w-fit border-sky-200 bg-white text-sky-700">
            {content.dashboard.badge}
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {content.dashboard.title}
          </h2>
          <p className="text-base leading-7 text-slate-600">
            {content.dashboard.description}
          </p>
        </div>

        <Card className="overflow-hidden rounded-[2rem] border-slate-200 bg-white">
          <CardContent className="p-0">
            <div className="border-b border-slate-200 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] px-5 py-4">
              <p className="text-sm font-medium text-slate-500">{content.dashboard.deskLabel}</p>
              <p className="mt-1 text-xl font-semibold text-slate-950">{content.dashboard.deskTitle}</p>
            </div>
            <div className="grid gap-5 p-5">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {content.dashboard.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">{metric.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-950">{metric.value}</p>
                    <p className="mt-2 text-sm text-sky-700">{metric.trend}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 xl:grid-cols-3">
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-600">{content.dashboard.liveFeedLabel}</p>
                  <div className="mt-4 space-y-3">
                    {content.dashboard.metricsList.map((item) => (
                      <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <span className={`rounded-full px-2 py-1 text-xs ${newsMediaStatusColors[item.status] ?? "bg-slate-100 text-slate-700"}`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{item.meta}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-600">{content.dashboard.incidentsLabel}</p>
                  <div className="mt-4 space-y-3">
                    {content.dashboard.incidentList.map((item) => (
                      <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <span className={`rounded-full px-2 py-1 text-xs ${newsMediaStatusColors[item.status] ?? "bg-slate-100 text-slate-700"}`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{item.meta}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-600">{content.dashboard.responseQueueLabel}</p>
                  <div className="mt-4 space-y-3">
                    {content.dashboard.responseQueue.map((item) => (
                      <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <span className={`rounded-full px-2 py-1 text-xs ${newsMediaStatusColors[item.status] ?? "bg-slate-100 text-slate-700"}`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{item.meta}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
