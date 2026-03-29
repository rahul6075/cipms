import Image from "next/image";
import {
  ArrowRightLeft,
  BellRing,
  CreditCard,
  Facebook,
  Globe2,
  IndianRupee,
  Instagram,
  MessageCircle,
  Newspaper,
  PenSquare,
  QrCode,
  RadioTower,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users2,
  Youtube,
  type LucideIcon,
} from "lucide-react";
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

const overviewVisuals = {
  rally: {
    src: "/images/overview/rally-crowd.jpg",
    alt: "Indian election rally crowd",
  },
  campaign: {
    src: "/images/overview/polling.jpg",
    alt: "Indian polling scene",
  },
  donation: {
    src: "/images/overview/donation-box.webp",
    alt: "Donation box",
  },
};

function getVisualDetails(
  visualKey:
    | "digital"
    | "communication"
    | "media"
    | "ground"
    | "fundraising"
    | "content"
    | "golive",
): { icons: LucideIcon[]; tone: string } {
  switch (visualKey) {
    case "digital":
      return {
        icons: [Globe2, Facebook, Instagram, Youtube],
        tone: "bg-orange-50 text-orange-700 border-orange-100",
      };
    case "communication":
      return {
        icons: [MessageCircle, BellRing, Send, Smartphone],
        tone: "bg-sky-50 text-sky-700 border-sky-100",
      };
    case "media":
      return {
        icons: [Newspaper, RadioTower, BellRing, Globe2],
        tone: "bg-violet-50 text-violet-700 border-violet-100",
      };
    case "ground":
      return {
        icons: [Users2, MessageCircle, Smartphone, ShieldCheck],
        tone: "bg-emerald-50 text-emerald-700 border-emerald-100",
      };
    case "fundraising":
      return {
        icons: [IndianRupee, QrCode, CreditCard, ShieldCheck],
        tone: "bg-amber-50 text-amber-700 border-amber-100",
      };
    case "content":
      return {
        icons: [PenSquare, Instagram, Youtube, Send],
        tone: "bg-rose-50 text-rose-700 border-rose-100",
      };
    case "golive":
      return {
        icons: [RadioTower, Smartphone, MessageCircle, Youtube],
        tone: "bg-red-50 text-red-700 border-red-100",
      };
  }
}

function EcosystemNodeCard({
  item,
}: {
  item: ReturnType<typeof getSystemOverviewContent>["ecosystem"][number];
}) {
  const Icon = item.icon;
  const visual = getVisualDetails(item.visualKey);

  return (
    <Card className="rounded-[1.75rem] border-slate-200 bg-white/90">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className={`inline-flex rounded-2xl border px-4 py-4 ${item.accent}`}>
            <Icon className="size-6" />
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {visual.icons.map((MiniIcon, index) => (
              <div
                key={`${item.title}-${index}`}
                className={`flex size-10 items-center justify-center rounded-2xl border ${visual.tone}`}
              >
                <MiniIcon className="size-4.5" />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-5 text-xl font-semibold text-slate-950">{item.title}</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.highlights.map((highlight) => (
            <div
              key={highlight}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              {highlight}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function SystemOverviewPageView({
  locale = defaultLocale,
}: SystemOverviewPageViewProps) {
  const content = getSystemOverviewContent(locale);

  return (
    <div className="flex w-full flex-col gap-8 lg:gap-12">
      <section className="animate-fade-up overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.96)_0%,rgba(255,249,239,0.95)_50%,rgba(242,250,245,0.94)_100%)] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8 lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-10 lg:p-10">
        <div className="space-y-5">
          <Badge variant="muted" className="w-fit rounded-full">
            {content.eyebrow}
          </Badge>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {content.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            {content.description}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.4rem] border border-white/80 bg-white/85 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {locale === "hi" ? "वेबसाइट" : "Website"}
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-950">
                {locale === "hi" ? "कस्टम पब्लिक फेस" : "Custom public face"}
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-white/80 bg-white/85 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {locale === "hi" ? "पोर्टल" : "Portal"}
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-950">
                {locale === "hi" ? "आंतरिक ऑपरेशन डेस्क" : "Internal operations desk"}
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-white/80 bg-white/85 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {locale === "hi" ? "कमांड" : "Command"}
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-950">
                {locale === "hi" ? "एकीकृत अभियान फ़्लो" : "Unified campaign flow"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:mt-0">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="group overflow-hidden rounded-[1.7rem] border border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <div className="relative h-48">
                <Image
                  alt={overviewVisuals.rally.alt}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  src={overviewVisuals.rally.src}
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-slate-900">
                  {locale === "hi" ? "डिजिटल प्रेज़ेंस से जनता तक" : "From digital presence to public reach"}
                </p>
              </div>
            </div>
            <div className="group overflow-hidden rounded-[1.7rem] border border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <div className="relative h-48">
                <Image
                  alt={overviewVisuals.campaign.alt}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  src={overviewVisuals.campaign.src}
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-slate-900">
                  {locale === "hi" ? "कैंपेन संदेश और जन-ऊर्जा" : "Campaign messaging and crowd energy"}
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.8rem] border border-amber-100 bg-white/92 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
            <div className="grid gap-4 p-5 sm:grid-cols-[0.95fr_1.05fr] sm:items-center">
              <div className="relative overflow-hidden rounded-[1.5rem] border border-amber-100 bg-amber-50">
                <div className="relative h-44">
                  <Image
                    alt={overviewVisuals.donation.alt}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 100vw, 24vw"
                    src={overviewVisuals.donation.src}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                  {locale === "hi" ? "फंडरेज़िंग सिस्टम" : "Fundraising system"}
                </p>
                <p className="text-xl font-semibold text-slate-950">
                  {locale === "hi"
                    ? "डोनेशन संग्रह, UPI और सपोर्टर वर्कफ़्लो भी इसी इकोसिस्टम का हिस्सा हैं।"
                    : "Digital donation box, UPI flows, and supporter response are part of the same ecosystem."}
                </p>
              </div>
            </div>
          </div>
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
              return <EcosystemNodeCard key={item.title} item={item} />;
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
                <div className="mt-6 grid gap-3 px-4 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-[1.25rem] border border-amber-100 bg-white shadow-sm">
                    <div className="relative h-28">
                      <Image
                        alt={overviewVisuals.rally.alt}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 18vw"
                        src={overviewVisuals.rally.src}
                      />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-[1.25rem] border border-emerald-100 bg-white shadow-sm">
                    <div className="relative h-28">
                      <Image
                        alt={overviewVisuals.donation.alt}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 18vw"
                        src={overviewVisuals.donation.src}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-5">
            {content.ecosystem.slice(2, 4).map((item) => {
              return <EcosystemNodeCard key={item.title} item={item} />;
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {content.ecosystem.slice(4).map((item) => {
            return <EcosystemNodeCard key={item.title} item={item} />;
          })}
        </div>
      </section>
    </div>
  );
}
