import type { LucideIcon } from "lucide-react";
import {
  BadgeDollarSign,
  Globe2,
  MessagesSquare,
  Newspaper,
  PenSquare,
  RadioTower,
  Users2,
} from "lucide-react";
import { defaultLocale, type Locale } from "@/data/i18n";

type EcosystemNode = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  visualKey:
    | "digital"
    | "communication"
    | "media"
    | "ground"
    | "fundraising"
    | "content"
    | "golive";
  highlights: string[];
};

type SystemOverviewContent = {
  eyebrow: string;
  title: string;
  description: string;
  centerLabel: string;
  centerTitle: string;
  centerDescription: string;
  mapBadge: string;
  gridTitle: string;
  gridDescription: string;
  flowLabel: string;
  ecosystem: EcosystemNode[];
};

const systemOverviewContent: Record<Locale, SystemOverviewContent> = {
  hi: {
    eyebrow: "CIPMS सिस्टम ओवरव्यू",
    title: "CIPMS इकोसिस्टम को एक नज़र में समझिए, जहाँ हर राजनीतिक फ़ंक्शन एक-दूसरे से जुड़ा हुआ है।",
    description:
      "यह सिस्टम ओवरव्यू पेज दिखाता है कि डिजिटल उपस्थिति, संचार, मीडिया, ग्राउंड ऑपरेशंस, फंडरेज़िंग और प्रभाव-संबंधी कार्यप्रवाह कैसे एक एकीकृत राजनीतिक प्रबंधन तंत्र बनाते हैं।",
    centerLabel: "इकोसिस्टम कोर",
    centerTitle: "CIPMS कंट्रोल लेयर",
    centerDescription:
      "एक साझा संचालन परत जो अभियान टीमों, नेतृत्व, मीडिया प्रतिक्रिया और मतदाता-केंद्रित गतिविधियों को जोड़ती है।",
    mapBadge: "इकोसिस्टम मैप",
    gridTitle: "मुख्य सिस्टम घटक",
    gridDescription:
      "हर मॉड्यूल अलग काम करता है, लेकिन सभी मिलकर एक समन्वित अभियान संचालन तंत्र बनाते हैं।",
    flowLabel: "एकीकृत राजनीतिक ऑपरेटिंग फ्लो",
    ecosystem: [
      {
        title: "डिजिटल प्रेज़ेंस",
        description:
          "हमारे प्रत्येक क्लाइंट के लिए अनुकूलित वेबसाइट, समर्पित पोर्टल, लैंडिंग पेज और सोशल मीडिया उपस्थिति को एकीकृत प्रकाशन परत से संचालित कीजिए।",
        icon: Globe2,
        accent: "bg-orange-50 text-orange-700 border-orange-100",
        visualKey: "digital",
        highlights: ["कस्टम वेबसाइट", "सोशल प्रोफाइल", "लैंडिंग पेज"],
      },
      {
        title: "कम्युनिकेशन इंजन",
        description:
          "SMS, प्रसारण अलर्ट, सुझाव-शिकायत स्वीकृति संदेश और समन्वित प्रकाशन कार्यप्रवाह के जरिए संदेश अनुशासन बनाए रखिए।",
        icon: MessagesSquare,
        accent: "bg-sky-50 text-sky-700 border-sky-100",
        visualKey: "communication",
        highlights: ["SMS अलर्ट", "पोस्ट शेड्यूल", "सुझाव-शिकायत"],
      },
      {
        title: "मीडिया इंटेलिजेंस",
        description:
          "न्यूज़ फ़ीड ट्रैकिंग, जन-भावना संकेतों और नैरेटिव अलर्ट्स के आधार पर समय रहते मीडिया प्रतिक्रिया दीजिए।",
        icon: Newspaper,
        accent: "bg-violet-50 text-violet-700 border-violet-100",
        visualKey: "media",
        highlights: ["न्यूज़ फ़ीड", "सेंटिमेंट वॉच", "नैरेटिव अलर्ट"],
      },
      {
        title: "ग्राउंड ऑपरेशंस",
        description:
          "स्वयंसेवक समन्वय, मोबलाइज़ेशन योजना और स्थानीय गतिविधि ट्रैकिंग से जमीनी क्रियान्वयन को मजबूत बनाइए।",
        icon: Users2,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
        visualKey: "ground",
        highlights: ["स्वयंसेवक नेटवर्क", "मोबलाइज़ेशन", "स्थानीय ट्रैकिंग"],
      },
      {
        title: "फंडरेज़िंग सिस्टम",
        description:
          "UPI, कार्ड आधारित योगदान, ट्रैकिंग और समर्थक फॉलो-अप को अभियान वित्त कार्यप्रवाह से जोड़िए।",
        icon: BadgeDollarSign,
        accent: "bg-amber-50 text-amber-700 border-amber-100",
        visualKey: "fundraising",
        highlights: ["UPI", "कार्ड भुगतान", "समर्थक फॉलो-अप"],
      },
      {
        title: "कंटेंट और इन्फ्लुएंस",
        description:
          "भाषण प्रारूप, प्रेस नोट, डिजिटल क्रिएटिव और प्रभावशाली संदेशों को एक समन्वित कंटेंट फ्लो में रखिए।",
        icon: PenSquare,
        accent: "bg-rose-50 text-rose-700 border-rose-100",
        visualKey: "content",
        highlights: ["भाषण ड्राफ्ट", "डिजिटल क्रिएटिव", "इन्फ्लुएंस संदेश"],
      },
      {
        title: "गो लाइव कम्युनिकेशन",
        description:
          "जनप्रतिनिधि किसी भी समय लाइव जाकर जनता, समर्थकों और निर्वाचन क्षेत्र के लोगों तक वीडियो या ऑडियो संदेश सीधे पहुँचा सकें।",
        icon: RadioTower,
        accent: "bg-red-50 text-red-700 border-red-100",
        visualKey: "golive",
        highlights: ["लाइव वीडियो", "लाइव ऑडियो", "सीधा संदेश"],
      },
    ],
  },
  en: {
    eyebrow: "CIPMS System Overview",
    title: "Understand the CIPMS ecosystem at a glance, where every political function is connected.",
    description:
      "This system overview page shows how digital presence, communication, media, ground operations, fundraising, and influence workflows combine into one unified political management stack.",
    centerLabel: "Ecosystem Core",
    centerTitle: "CIPMS Control Layer",
    centerDescription:
      "A shared orchestration layer that connects campaign teams, leadership, media response, and voter-facing operations.",
    mapBadge: "Ecosystem Map",
    gridTitle: "Core system components",
    gridDescription:
      "Each module has a clear role, but together they form one coordinated campaign operating system.",
    flowLabel: "Unified political operating flow",
    ecosystem: [
      {
        title: "Digital Presence",
        description:
          "Manage each client’s customized website, dedicated portal, landing pages, and social media presence through one unified publishing layer.",
        icon: Globe2,
        accent: "bg-orange-50 text-orange-700 border-orange-100",
        visualKey: "digital",
        highlights: ["Custom website", "Social profiles", "Landing pages"],
      },
      {
        title: "Communication Engine",
        description:
          "Maintain message discipline through SMS, broadcast alerts, suggestion and complaint acknowledgements, and coordinated posting workflows.",
        icon: MessagesSquare,
        accent: "bg-sky-50 text-sky-700 border-sky-100",
        visualKey: "communication",
        highlights: ["SMS alerts", "Post scheduling", "Suggestion desk"],
      },
      {
        title: "Media Intelligence",
        description:
          "Respond on time with news-feed tracking, sentiment watch, and narrative alerts.",
        icon: Newspaper,
        accent: "bg-violet-50 text-violet-700 border-violet-100",
        visualKey: "media",
        highlights: ["News feed", "Sentiment watch", "Narrative alerts"],
      },
      {
        title: "Ground Operations",
        description:
          "Strengthen field execution through volunteer coordination, mobilisation planning, and local activity tracking.",
        icon: Users2,
        accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
        visualKey: "ground",
        highlights: ["Volunteer network", "Mobilisation", "Local tracking"],
      },
      {
        title: "Fundraising System",
        description:
          "Connect UPI, card donations, contribution tracking, and supporter follow-up to the campaign finance workflow.",
        icon: BadgeDollarSign,
        accent: "bg-amber-50 text-amber-700 border-amber-100",
        visualKey: "fundraising",
        highlights: ["UPI", "Card payments", "Supporter follow-up"],
      },
      {
        title: "Content & Influence",
        description:
          "Keep speeches, press notes, digital creatives, and influence messaging inside one content command flow.",
        icon: PenSquare,
        accent: "bg-rose-50 text-rose-700 border-rose-100",
        visualKey: "content",
        highlights: ["Speech drafts", "Digital creatives", "Influence messaging"],
      },
      {
        title: "Go Live Communication",
        description:
          "Let leaders go live at any moment to deliver video or audio messages directly to constituents, supporters, and local audiences.",
        icon: RadioTower,
        accent: "bg-red-50 text-red-700 border-red-100",
        visualKey: "golive",
        highlights: ["Live video", "Live audio", "Direct address"],
      },
    ],
  },
};

export function getSystemOverviewContent(locale: Locale = defaultLocale) {
  return systemOverviewContent[locale] ?? systemOverviewContent[defaultLocale];
}
