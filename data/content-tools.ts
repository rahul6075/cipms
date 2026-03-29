import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  Clapperboard,
  MessageCircleMore,
  Music4,
  Palette,
  PenTool,
  ShieldAlert,
} from "lucide-react";
import { defaultLocale, type Locale } from "@/data/i18n";

type ToolItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

type ContentToolsContent = {
  eyebrow: string;
  title: string;
  description: string;
  sectionTitle: string;
  sectionDescription: string;
  cardNote: string;
  tools: ToolItem[];
};

const contentToolsContent: Record<Locale, ContentToolsContent> = {
  hi: {
    eyebrow: "Campaign Content & Influence Tools",
    title: "कैंपेन कंटेंट, प्रभाव और त्वरित संदेश वितरण के लिए एकीकृत टूलकिट।",
    description:
      "यह पेज उन टूल्स को दिखाता है जिनके जरिए अभियान टीमें वीडियो, डिजाइन, लेखन, notification systems, WhatsApp coordination, musical messaging और crisis response को एक coordinated communication stack में बदल सकती हैं।",
    sectionTitle: "मुख्य टूल्स",
    sectionDescription:
      "हर टूल का उद्देश्य campaign influence को मजबूत करना है, ताकि संदेश सही फॉर्मेट, सही audience और सही समय तक पहुँच सके।",
    cardNote:
      "CIPMS इस क्षमता को व्यापक content, outreach और influence workflow के हिस्से के रूप में सक्षम बनाता है।",
    tools: [
      {
        title: "AI Videos",
        description:
          "तेज़ campaign videos, issue explainers, candidate clips और rapid-response visual narratives तैयार कीजिए।",
        icon: Clapperboard,
        accent: "bg-sky-50 text-sky-700 border-sky-100",
      },
      {
        title: "Content Design",
        description:
          "पोस्टर, creatives, social cards और visual communication assets को एक consistent design system के साथ बनाइए।",
        icon: Palette,
        accent: "bg-orange-50 text-orange-700 border-orange-100",
      },
      {
        title: "Campaign Writing",
        description:
          "भाषण, press notes, captions, outreach copy और issue-based drafts को disciplined editorial workflows में तैयार कीजिए।",
        icon: PenTool,
        accent: "bg-violet-50 text-violet-700 border-violet-100",
      },
      {
        title: "Push Notifications",
        description:
          "समर्थकों, volunteers और internal teams तक तेज़ alerts और important updates तुरंत पहुँचाइए।",
        icon: BellRing,
        accent: "bg-amber-50 text-amber-700 border-amber-100",
      },
      {
        title: "WhatsApp Booth Groups",
        description:
          "बूथ-स्तर coordination, local updates और volunteer communication के लिए structured WhatsApp group workflows तैयार कीजिए।",
        icon: MessageCircleMore,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
      },
      {
        title: "Musical Content",
        description:
          "जिंगल्स, campaign songs, short audio hooks और rally-ready sound content के जरिए recall और emotional connection बढ़ाइए।",
        icon: Music4,
        accent: "bg-rose-50 text-rose-700 border-rose-100",
      },
      {
        title: "Crisis Management",
        description:
          "गलत सूचना, narrative attacks और sudden controversies पर pre-planned response content और escalation workflows चलाइए।",
        icon: ShieldAlert,
        accent: "bg-slate-100 text-slate-700 border-slate-200",
      },
    ],
  },
  en: {
    eyebrow: "Campaign Content & Influence Tools",
    title: "An integrated toolkit for campaign content, influence, and fast message distribution.",
    description:
      "This page outlines the tools that help campaign teams turn video, design, writing, notification systems, WhatsApp coordination, musical messaging, and crisis response into one coordinated communication stack.",
    sectionTitle: "Core tools",
    sectionDescription:
      "Each tool is designed to strengthen campaign influence so the right message reaches the right audience in the right format at the right time.",
    cardNote:
      "CIPMS enables this capability as part of a broader content, outreach, and influence workflow.",
    tools: [
      {
        title: "AI Videos",
        description:
          "Produce fast campaign videos, issue explainers, candidate clips, and rapid-response visual narratives.",
        icon: Clapperboard,
        accent: "bg-sky-50 text-sky-700 border-sky-100",
      },
      {
        title: "Content Design",
        description:
          "Create posters, social creatives, campaign cards, and visual communication assets within one consistent design system.",
        icon: Palette,
        accent: "bg-orange-50 text-orange-700 border-orange-100",
      },
      {
        title: "Campaign Writing",
        description:
          "Prepare speeches, press notes, captions, outreach copy, and issue-based drafts through disciplined editorial workflows.",
        icon: PenTool,
        accent: "bg-violet-50 text-violet-700 border-violet-100",
      },
      {
        title: "Push Notifications",
        description:
          "Send fast alerts and important updates to supporters, volunteers, and internal teams.",
        icon: BellRing,
        accent: "bg-amber-50 text-amber-700 border-amber-100",
      },
      {
        title: "WhatsApp Booth Groups",
        description:
          "Structure booth-level coordination, local updates, and volunteer communication with dedicated WhatsApp group workflows.",
        icon: MessageCircleMore,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
      },
      {
        title: "Musical Content",
        description:
          "Increase recall and emotional connection through jingles, campaign songs, short audio hooks, and rally-ready sound content.",
        icon: Music4,
        accent: "bg-rose-50 text-rose-700 border-rose-100",
      },
      {
        title: "Crisis Management",
        description:
          "Run pre-planned response content and escalation workflows for misinformation, narrative attacks, and sudden controversies.",
        icon: ShieldAlert,
        accent: "bg-slate-100 text-slate-700 border-slate-200",
      },
    ],
  },
};

export function getContentToolsContent(locale: Locale = defaultLocale) {
  return contentToolsContent[locale] ?? contentToolsContent[defaultLocale];
}
