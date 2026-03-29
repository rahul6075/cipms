import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AudioLines,
  Megaphone,
  Radar,
  ShieldAlert,
} from "lucide-react";
import { defaultLocale, type Locale } from "@/data/i18n";

type NewsFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

type DashboardMetric = {
  label: string;
  value: string;
  trend: string;
};

type DashboardListItem = {
  title: string;
  meta: string;
  status: string;
};

type NewsMediaContent = {
  eyebrow: string;
  title: string;
  description: string;
  featuresTitle: string;
  featuresDescription: string;
  features: NewsFeature[];
  dashboard: {
    badge: string;
    title: string;
    description: string;
    deskLabel: string;
    deskTitle: string;
    metrics: DashboardMetric[];
    liveFeedLabel: string;
    incidentsLabel: string;
    responseQueueLabel: string;
    metricsList: DashboardListItem[];
    incidentList: DashboardListItem[];
    responseQueue: DashboardListItem[];
  };
};

const newsMediaContent: Record<Locale, NewsMediaContent> = {
  hi: {
    eyebrow: "हमारा घोषणा पत्र",
    title: "CIPMS घोषणा पत्र: सूचना, प्रतिक्रिया और प्रभाव को एक जिम्मेदार राजनीतिक वर्कफ़्लो में संगठित करना।",
    description:
      "यह पेज CIPMS के उस घोषणा पत्र को दिखाता है जिसमें रीयल-टाइम सूचना, जन-भावना समझ, मीडिया निगरानी, फेक न्यूज़ प्रतिक्रिया और कंटेंट amplification को जिम्मेदार अभियान संचालन का हिस्सा माना गया है।",
    featuresTitle: "घोषणा पत्र के स्तंभ",
    featuresDescription:
      "यहाँ बताए गए स्तंभ यह स्पष्ट करते हैं कि CIPMS कैसे अभियान संचार को अनुशासित, तथ्य-आधारित और action-ready बनाता है।",
    features: [
      {
        title: "रीयल-टाइम न्यूज़ ट्रैकिंग",
        description:
          "राष्ट्रीय, क्षेत्रीय और डिजिटल स्रोतों से आती खबरों को तुरंत ट्रैक कीजिए और अभियान से जुड़ी महत्वपूर्ण updates अलग कीजिए।",
        icon: Radar,
        accent: "bg-sky-50 text-sky-700 border-sky-100",
      },
      {
        title: "सेंटिमेंट एनालिसिस",
        description:
          "मीडिया कवरेज, जन-भावना और मुद्दा-आधारित sentiment को positive, neutral और negative buckets में समझिए।",
        icon: Activity,
        accent: "bg-violet-50 text-violet-700 border-violet-100",
      },
      {
        title: "मीडिया मॉनिटरिंग",
        description:
          "टीवी clips, online portals, social chatter और spokesperson mentions को एक combined monitoring layer में देखिए।",
        icon: AudioLines,
        accent: "bg-orange-50 text-orange-700 border-orange-100",
      },
      {
        title: "फेक न्यूज़ प्रतिक्रिया",
        description:
          "Misleading claims, doctored content और rumor spikes पर तेज़ verification और rebuttal workflow चलाइए।",
        icon: ShieldAlert,
        accent: "bg-rose-50 text-rose-700 border-rose-100",
      },
      {
        title: "कंटेंट amplification",
        description:
          "Approved narratives, clips, quotes और campaign assets को सही channels पर तुरंत amplify कीजिए।",
        icon: Megaphone,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
      },
    ],
    dashboard: {
      badge: "घोषणा पत्र व्यवहार में",
      title: "मीडिया संचालन की वास्तविक झलक",
      description:
        "यह सेक्शन दिखाता है कि घोषणा पत्र की प्रतिबद्धताएँ वास्तविक संचालन में कैसे बदलती हैं, जहाँ campaign media team live feed, incident response और amplification queue को साथ में देख सकती है।",
      deskLabel: "CIPMS मीडिया डेस्क",
      deskTitle: "न्यूज़ और प्रतिक्रिया डैशबोर्ड",
      metrics: [
        { label: "ट्रैक की गई खबरें", value: "148", trend: "+24 आज" },
        { label: "सेंटिमेंट बदलाव", value: "19", trend: "5 critical" },
        { label: "फेक न्यूज़ flags", value: "11", trend: "3 urgent" },
        { label: "Amplified assets", value: "62", trend: "+18 जारी" },
      ],
      liveFeedLabel: "लाइव न्यूज़ फ़ीड",
      incidentsLabel: "मीडिया incidents",
      responseQueueLabel: "रिस्पॉन्स queue",
      metricsList: [
        { title: "Prime-time debate mention", meta: "9 मिनट पहले", status: "High" },
        { title: "Regional portal narrative shift", meta: "21 मिनट पहले", status: "Watch" },
        { title: "Press quote pickup", meta: "35 मिनट पहले", status: "Stable" },
      ],
      incidentList: [
        { title: "Doctored clip circulating", meta: "Verification in progress", status: "Urgent" },
        { title: "Misquoted spokesperson line", meta: "Correction draft ready", status: "Action" },
        { title: "Opposition hashtag spike", meta: "Monitoring escalation", status: "Track" },
      ],
      responseQueue: [
        { title: "Fact-check card release", meta: "Digital response team", status: "Queued" },
        { title: "Spokesperson talking points", meta: "Editorial desk", status: "Review" },
        { title: "Media amplification pack", meta: "Distribution team", status: "Ready" },
      ],
    },
  },
  en: {
    eyebrow: "Our Manifesto",
    title: "The CIPMS manifesto for disciplined information flow, rapid response, and responsible political communication.",
    description:
      "This page presents the CIPMS manifesto around how campaigns should manage information, understand sentiment, monitor media, respond to fake news, and amplify approved communication responsibly.",
    featuresTitle: "Manifesto pillars",
    featuresDescription:
      "These pillars explain how CIPMS turns media and communication workflows into a more disciplined and accountable operating model.",
    features: [
      {
        title: "Real-time news tracking",
        description:
          "Track stories from national, regional, and digital sources in real time and isolate campaign-relevant developments.",
        icon: Radar,
        accent: "bg-sky-50 text-sky-700 border-sky-100",
      },
      {
        title: "Sentiment analysis",
        description:
          "Interpret coverage, public mood, and issue-level sentiment across positive, neutral, and negative buckets.",
        icon: Activity,
        accent: "bg-violet-50 text-violet-700 border-violet-100",
      },
      {
        title: "Media monitoring",
        description:
          "Combine TV clips, online portals, social chatter, and spokesperson mentions in one monitoring layer.",
        icon: AudioLines,
        accent: "bg-orange-50 text-orange-700 border-orange-100",
      },
      {
        title: "Fake news response",
        description:
          "Run fast verification and rebuttal workflows on misleading claims, doctored content, and rumor spikes.",
        icon: ShieldAlert,
        accent: "bg-rose-50 text-rose-700 border-rose-100",
      },
      {
        title: "Content amplification",
        description:
          "Push approved narratives, clips, quotes, and campaign assets to the right channels at speed.",
        icon: Megaphone,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
      },
    ],
    dashboard: {
      badge: "Manifesto in action",
      title: "A live view of media operations",
      description:
        "This section shows how manifesto commitments translate into operational media workflows, with live feeds, incident response, and amplification activity in one place.",
      deskLabel: "CIPMS Media Desk",
      deskTitle: "News and Response Dashboard",
      metrics: [
        { label: "Tracked stories", value: "148", trend: "+24 today" },
        { label: "Sentiment shifts", value: "19", trend: "5 critical" },
        { label: "Fake news flags", value: "11", trend: "3 urgent" },
        { label: "Amplified assets", value: "62", trend: "+18 issued" },
      ],
      liveFeedLabel: "Live news feed",
      incidentsLabel: "Media incidents",
      responseQueueLabel: "Response queue",
      metricsList: [
        { title: "Prime-time debate mention", meta: "9 minutes ago", status: "High" },
        { title: "Regional portal narrative shift", meta: "21 minutes ago", status: "Watch" },
        { title: "Press quote pickup", meta: "35 minutes ago", status: "Stable" },
      ],
      incidentList: [
        { title: "Doctored clip circulating", meta: "Verification in progress", status: "Urgent" },
        { title: "Misquoted spokesperson line", meta: "Correction draft ready", status: "Action" },
        { title: "Opposition hashtag spike", meta: "Monitoring escalation", status: "Track" },
      ],
      responseQueue: [
        { title: "Fact-check card release", meta: "Digital response team", status: "Queued" },
        { title: "Spokesperson talking points", meta: "Editorial desk", status: "Review" },
        { title: "Media amplification pack", meta: "Distribution team", status: "Ready" },
      ],
    },
  },
};

export function getNewsMediaContent(locale: Locale = defaultLocale) {
  return newsMediaContent[locale] ?? newsMediaContent[defaultLocale];
}

export const newsMediaStatusColors: Record<string, string> = {
  High: "bg-rose-50 text-rose-700",
  Watch: "bg-amber-50 text-amber-700",
  Stable: "bg-emerald-50 text-emerald-700",
  Urgent: "bg-rose-50 text-rose-700",
  Action: "bg-sky-50 text-sky-700",
  Track: "bg-violet-50 text-violet-700",
  Queued: "bg-slate-100 text-slate-700",
  Review: "bg-amber-50 text-amber-700",
  Ready: "bg-emerald-50 text-emerald-700",
};
