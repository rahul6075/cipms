import Link from "next/link";
import {
  BellRing,
  ChartColumn,
  CircleDollarSign,
  FileText,
  Globe2,
  Languages,
  Layers3,
  LayoutDashboard,
  Megaphone,
  Mic,
  RadioTower,
  ShieldCheck,
  Users2,
} from "lucide-react";
import { IndiaCampaignSlider } from "@/components/home/india-campaign-slider";
import { ActionFormDialog } from "@/components/forms/action-form-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSiteContent } from "@/data/content";
import { defaultLocale, type Locale } from "@/data/i18n";
import { withLocale } from "@/lib/locale-routing";

type HomePageViewProps = {
  locale?: Locale;
};

export function HomePageView({ locale = defaultLocale }: HomePageViewProps) {
  const content = getSiteContent(locale);
  const serviceIcons = [
    LayoutDashboard,
    Users2,
    FileText,
    ShieldCheck,
    ChartColumn,
    BellRing,
    Globe2,
    Megaphone,
  ];
  const highlightIcons = [Languages, Globe2, Layers3];

  return (
    <div className="flex w-full flex-col gap-10 lg:gap-16">
      <section
        className="animate-fade-up relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.96)_0%,rgba(255,248,237,0.94)_45%,rgba(242,250,245,0.94)_100%)] p-6 shadow-[0_30px_90px_rgba(15,23,42,0.09)] sm:p-8 lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10 lg:p-10"
        id="overview"
      >
        <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.65),transparent)]" />
        <div className="absolute -right-16 top-10 h-44 w-44 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="space-y-6">
          <Badge variant="muted" className="w-fit rounded-full">
            {content.home.eyebrow}
          </Badge>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {content.home.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              {content.home.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ActionFormDialog
              locale={locale}
              triggerLabel={content.home.primaryAction}
              triggerSize="lg"
              type="book_demo"
            />
            <Button asChild size="lg" variant="outline">
              <Link href={withLocale(locale, "#core-services")}>
                {content.home.secondaryAction}
              </Link>
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {content.home.heroStats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.4rem] border border-white/80 bg-white/80 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.05)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-6 hidden h-16 w-16 rounded-full border border-white/70 bg-white/70 blur-sm lg:block" />
          <IndiaCampaignSlider
            badge={content.home.dashboard.commandCenterBadge}
            slides={content.home.heroSlides}
          />
        </div>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-1 grid gap-4 md:grid-cols-3">
        {content.home.stats.map((item, index) => {
          const Icon = highlightIcons[index] ?? Globe2;
          return (
            <Card key={item.label} className="rounded-[1.7rem] border-white/80 bg-white/88">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-[linear-gradient(135deg,#111827_0%,#1f2937_100%)] p-3 text-amber-300">
                    <Icon className="size-5" />
                  </div>
                  <p className="text-2xl font-semibold text-slate-950">{item.value}</p>
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-900">{item.label}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="animate-fade-up animate-fade-up-delay-1 space-y-6" id="core-services">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge variant="muted" className="w-fit rounded-full">
              {content.home.labels.coreServicesBadge}
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {content.home.servicesTitle}
            </h2>
            <p className="text-base leading-7 text-slate-600">{content.home.servicesDescription}</p>
          </div>

          <div className="grid max-w-xl gap-3 sm:grid-cols-3">
            {content.home.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.35rem] border border-amber-100 bg-white/75 px-4 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
              >
                <p className="text-xl font-semibold text-slate-950">{item.value}</p>
                <p className="mt-1 text-sm text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="overflow-hidden border-amber-200/80 bg-[linear-gradient(135deg,#fffdf6_0%,#ffffff_42%,#f5faf4_100%)]">
          <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-4">
              <Badge className="w-fit border-amber-200 bg-white text-amber-700">
                {content.home.clientPortal.eyebrow}
              </Badge>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                {content.home.clientPortal.title}
              </h2>
              <p className="max-w-2xl text-base leading-7 text-slate-600">
                {content.home.clientPortal.description}
              </p>
            </div>

            <div className="grid gap-3">
              {content.home.clientPortal.bullets.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.4rem] border border-slate-200 bg-white/90 p-4 text-sm leading-6 text-slate-600 shadow-sm"
                >
                  {item}
                </div>
              ))}
              <ActionFormDialog
                locale={locale}
                triggerClassName="mt-2 w-full sm:w-fit"
                triggerLabel={locale === "hi" ? "कस्टम सेटअप अनुरोध" : "Request Custom Setup"}
                type="custom_setup"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {content.home.services.map((service, index) => {
            const Icon = serviceIcons[index] ?? LayoutDashboard;
            return (
              <Card
                key={service.title}
                className="group relative h-full overflow-hidden rounded-[1.85rem] border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(248,250,252,0.96)_100%)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(15,23,42,0.12)]"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-amber-100/60 blur-2xl transition group-hover:bg-amber-200/70" />
                <CardContent className="relative flex h-full flex-col p-6">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-950 text-amber-300 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                    <Icon className="size-5" />
                  </div>
                  <p className="mt-5 text-lg font-semibold text-slate-950">{service.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-2 space-y-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge variant="muted" className="w-fit rounded-full">
              {content.home.labels.newsDonationsBadge}
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {content.home.labels.newsDonationsTitle}
            </h2>
            <p className="text-base leading-7 text-slate-600">
              {content.home.labels.newsDonationsDescription}
            </p>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
          <Card className="overflow-hidden border-sky-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#eef8ff_100%)]" id="news">
            <CardHeader className="pb-4">
              <Badge className="w-fit border-sky-200 bg-sky-50 text-sky-700">
                {content.home.mediaMonitoring.eyebrow}
              </Badge>
              <CardTitle className="max-w-2xl text-3xl text-slate-950">{content.home.mediaMonitoring.title}</CardTitle>
              <CardDescription className="max-w-3xl text-slate-600">
                {content.home.mediaMonitoring.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-[1.5rem] border border-sky-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-sky-100 p-3 text-sky-700">
                      <RadioTower className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">{content.home.labels.mediaSignalFeed}</p>
                      <p className="text-xl font-semibold text-slate-950">{content.home.labels.realtimeLabel}</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {content.home.mediaMonitoring.bullets.slice(0, 2).map((item) => (
                      <div key={item} className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-sm leading-6 text-slate-600">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {content.home.mediaMonitoring.bullets.map((item, index) => (
                    <div
                      key={item}
                      className={`rounded-[1.5rem] border p-5 text-sm leading-6 shadow-sm ${
                        index === 0 ? "border-sky-100 bg-white text-slate-600" : index === 1 ? "border-indigo-100 bg-indigo-50/60 text-slate-600" : "border-cyan-100 bg-cyan-50/60 text-slate-600"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-emerald-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#eefaf3_100%)]" id="campaign">
            <CardHeader className="pb-4">
              <Badge className="w-fit border-emerald-200 bg-emerald-50 text-emerald-700">
                {content.home.donation.eyebrow}
              </Badge>
              <CardTitle className="max-w-xl text-3xl text-slate-950">{content.home.donation.title}</CardTitle>
              <CardDescription className="max-w-2xl text-slate-600">
                {content.home.donation.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-[1.5rem] border border-emerald-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                      <CircleDollarSign className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">{content.home.labels.donationFlow}</p>
                      <p className="text-2xl font-semibold text-slate-950">₹1.84 Cr</p>
                    </div>
                  </div>
                  <div className="hidden rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 sm:block">
                    18.4% conversion
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
                {content.home.donation.bullets.map((item) => (
                  <div key={item} className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-sm leading-6 text-slate-600">
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-2">
        <Card className="overflow-hidden border-rose-200/80 bg-[linear-gradient(135deg,#fff7f5_0%,#ffffff_45%,#fff7ed_100%)]">
          <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <div className="space-y-4">
              <Badge className="w-fit border-rose-200 bg-rose-50 text-rose-700">{content.home.goLive.eyebrow}</Badge>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                {content.home.goLive.title}
              </h2>
              <p className="max-w-2xl text-base leading-7 text-slate-600">{content.home.goLive.description}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {content.home.goLive.bullets.map((item) => (
                  <div key={item} className="rounded-[1.35rem] border border-rose-100 bg-white/90 p-4 text-sm leading-6 text-slate-600 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
              <ActionFormDialog
                locale={locale}
                triggerClassName="w-full sm:w-fit"
                triggerLabel={locale === "hi" ? "गो लाइव डेमो माँगें" : "Request Go Live Demo"}
                triggerVariant="secondary"
                type="book_demo"
              />
            </div>

            <div className="rounded-[1.8rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-300">{content.home.goLive.primaryMetric}</p>
                  <p className="mt-1 text-2xl font-semibold text-white">LIVE</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-rose-500/15 px-3 py-1.5 text-sm font-medium text-rose-300">
                  <span className="size-2.5 rounded-full bg-rose-400 animate-pulse" />
                  {content.home.goLive.statusLabel}
                </div>
              </div>
              <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-300">
                    <Mic className="size-5" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">{content.home.goLive.secondaryMetric}</p>
                    <p className="mt-1 text-sm text-slate-300">{content.home.goLive.reachDescription}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">{content.home.goLive.videoLabel}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{content.home.goLive.videoValue}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">{content.home.goLive.reachLabel}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{content.home.goLive.reachValue}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-2 grid gap-6 xl:grid-cols-[0.88fr_1.12fr]" id="content-tools">
        <div className="space-y-4">
          <Badge variant="muted" className="w-fit rounded-full">{content.home.dashboard.eyebrow}</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{content.home.dashboard.title}</h2>
          <p className="max-w-xl text-base leading-7 text-slate-600">{content.home.dashboard.description}</p>
        </div>

        <Card className="overflow-hidden border-white/80 bg-white/92 text-slate-900">
          <CardContent className="p-0">
            <div className="border-b border-slate-200 bg-[linear-gradient(180deg,#fffaf0_0%,#fff7ec_54%,#f7fbf7_100%)] px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">{content.home.dashboard.executiveLabel}</p>
                  <p className="text-xl font-semibold text-slate-950">{content.home.dashboard.operationalViewTitle}</p>
                </div>
                <Badge className="w-fit border-amber-200 bg-amber-50 text-amber-700">{content.home.dashboard.previewLabel}</Badge>
              </div>
            </div>
            <div className="grid gap-5 p-5">
              <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-500">{content.home.dashboard.commandCenterBadge}</p>
                      <p className="mt-1 text-2xl font-semibold text-slate-950">{content.home.dashboard.commandCenterTitle}</p>
                    </div>
                    <div className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">{content.home.dashboard.liveLabel}</div>
                  </div>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">{content.home.dashboard.commandCenterDescription}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">{content.home.dashboard.pulseLabel}</div>
                    <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm font-medium text-sky-800">{content.home.dashboard.feedLabel}</div>
                    <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{content.home.dashboard.commandCenterBadge}</div>
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                  <p className="text-sm font-medium text-slate-300">{content.home.dashboard.commandCenterTitle}</p>
                  <div className="mt-4 space-y-3">
                    {content.home.dashboard.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm text-slate-300">{metric.label}</p>
                          <span className="text-xs text-emerald-300">{metric.trend}</span>
                        </div>
                        <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {content.home.dashboard.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">{metric.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-950">{metric.value}</p>
                    <p className="mt-2 text-sm text-cyan-700">{metric.trend}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-600">{content.home.dashboard.alertPanelLabel}</p>
                    <span className="text-xs text-slate-400">{content.home.dashboard.updatedLabel}</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {content.home.dashboard.alerts.map((item) => (
                      <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <span className="rounded-full bg-cyan-50 px-2 py-1 text-xs text-cyan-700">{item.status}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{item.meta}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-600">{content.home.dashboard.taskPipelineLabel}</p>
                    <span className="text-xs text-slate-400">{content.home.dashboard.todayLabel}</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {content.home.dashboard.pipeline.map((item) => (
                      <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <p className="text-sm font-medium text-slate-900">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.meta}</p>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${
                              item.status === "Active" ? "w-4/5 bg-emerald-400" : item.status === "In Progress" ? "w-3/5 bg-cyan-400" : "w-2/5 bg-amber-400"
                            }`}
                          />
                        </div>
                        <p className="mt-2 text-xs text-slate-500">{item.status}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section
        className="animate-fade-up animate-fade-up-delay-3 relative overflow-hidden rounded-[2.1rem] border border-amber-200 bg-[linear-gradient(135deg,#fffaf0_0%,#fff3df_52%,#f2faf4_100%)] px-6 py-10 text-slate-950 shadow-[0_24px_80px_rgba(217,119,6,0.08)] sm:px-8 lg:px-10"
        id="case-studies"
      >
        <div className="absolute -right-10 top-0 h-36 w-36 rounded-full bg-amber-200/45 blur-3xl" />
        <div className="absolute -bottom-10 left-10 h-36 w-36 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="relative space-y-4">
            <Badge className="w-fit border-amber-200 bg-white text-amber-700">{content.home.finalCta.eyebrow}</Badge>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{content.home.finalCta.title}</h2>
            <p className="max-w-2xl text-base leading-7 text-slate-600">{content.home.finalCta.description}</p>
          </div>
          <ActionFormDialog
            locale={locale}
            triggerLabel={content.home.finalCta.action}
            triggerSize="lg"
            type="book_demo"
          />
        </div>
      </section>
    </div>
  );
}
