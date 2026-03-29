import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CreditCard,
  Globe2,
  HandHeart,
  MessageSquareText,
  MonitorPlay,
  Newspaper,
  Users2,
  Video,
} from "lucide-react";
import { defaultLocale, type Locale } from "@/data/i18n";

type ServiceSection = {
  title: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

type CoreServicesPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  snapshotBadge: string;
  snapshotTitle: string;
  snapshotDescription: string;
  coverageLabel: string;
  highlights: {
    label: string;
    value: string;
    icon: LucideIcon;
  }[];
  sections: ServiceSection[];
};

const coreServicesContent: Record<Locale, CoreServicesPageContent> = {
  hi: {
    eyebrow: "CIPMS मुख्य सेवाएं",
    title: "राजनीतिक अभियानों के लिए बने वे मुख्य मॉड्यूल जो डिजिटल, ग्राउंड और फंडरेज़िंग संचालन को जोड़ते हैं।",
    description:
      "यह पेज CIPMS की प्रमुख सेवाओं को दिखाता है, ताकि आपकी टीम समझ सके कि वेबसाइट, कम्युनिकेशन, मीडिया इंटेलिजेंस, सहयोग, मतदाता सहभागिता, ग्राउंड मोबिलाइजेशन और डोनेशन वर्कफ़्लो कैसे एक सिस्टम में साथ काम करते हैं।",
    ctaLabel: "सेवाएँ देखें",
    snapshotBadge: "सेवा झलक",
    snapshotTitle: "कैंपेन ऑपरेशंस स्टैक",
    snapshotDescription:
      "कम्युनिकेशन, मीडिया, मोबिलाइजेशन और फंडरेज़िंग के लिए एक जुड़ी हुई लेयर।",
    coverageLabel: "इस पेज में शामिल सेवाएँ",
    highlights: [
      {
        label: "इंटीग्रेटेड वर्कफ़्लो",
        value: "7 मॉड्यूल",
        icon: BadgeCheck,
      },
      {
        label: "वोटर + फील्ड ऑपरेशंस",
        value: "एकीकृत",
        icon: HandHeart,
      },
    ],
    sections: [
      {
        title: "डिजिटल प्रेज़ेंस",
        description:
          "अभियान की आधिकारिक वेबसाइट, सोशल चैनल और ब्रांड उपस्थिति को एक नियंत्रित और तेज़ प्रकाशन प्रणाली से चलाइए।",
        icon: Globe2,
        points: [
          "कैंपेन वेबसाइट प्रबंधन",
          "सोशल मीडिया पब्लिशिंग सपोर्ट",
          "ब्रांड-अनुरूप लैंडिंग पेज और अपडेट",
        ],
      },
      {
        title: "कम्युनिकेशन इंजन",
        description:
          "SMS, bulk alerts और unified posting workflows से आपकी टीम संदेशों को समन्वित ढंग से प्रसारित कर सकती है।",
        icon: MessageSquareText,
        points: [
          "SMS outreach और alert campaigns",
          "एकीकृत कंटेंट पब्लिशिंग वर्कफ़्लो",
          "केंद्रीकृत कम्युनिकेशन अप्रूवल्स",
        ],
      },
      {
        title: "मीडिया इंटेलिजेंस",
        description:
          "न्यूज़ फीड, कवरेज ट्रैकिंग और नैरेटिव मॉनिटरिंग से टीम को समय रहते प्रतिक्रिया देने की क्षमता मिलती है।",
        icon: Newspaper,
        points: [
          "लाइव न्यूज़ फीड मॉनिटरिंग",
          "मीडिया भाव-रुझान ट्रैकिंग",
          "नैरेटिव escalation alerts",
        ],
      },
      {
        title: "कोलैबोरेशन",
        description:
          "रणनीतिक बैठकों, वीडियो कॉन्फ्रेंसिंग और टीम समन्वय के लिए एक जुड़ी हुई collaboration layer तैयार करें।",
        icon: Video,
        points: [
          "वीडियो कॉन्फ्रेंसिंग वर्कफ़्लो",
          "साझा coordination spaces",
          "लीडरशिप और टीम sync support",
        ],
      },
      {
        title: "मतदाता इंटरैक्शन",
        description:
          "फॉर्म, सर्वे, सुझाव और शिकायत दर्ज करने वाले टूल्स के जरिए मतदाताओं की प्रतिक्रिया, समस्याएँ और प्राथमिकताओं को संरचित तरीके से इकट्ठा करें।",
        icon: MonitorPlay,
        points: [
          "सर्वे, प्रतिक्रिया, सुझाव और शिकायत फॉर्म",
          "मुद्दा-आधारित मतदाता इनपुट संग्रह",
          "शिकायत ट्रैकिंग और संरचित सहभागिता कार्यप्रवाह",
        ],
      },
      {
        title: "ग्राउंड ऑपरेशंस",
        description:
          "Volunteer management, mobilisation और local execution tracking के लिए यह मॉड्यूल अभियान को जमीन पर गति देता है।",
        icon: Users2,
        points: [
          "volunteer assignment और follow-up",
          "mobilisation planning",
          "स्थानीय activity और execution tracking",
        ],
      },
      {
        title: "डोनेशन मैनेजमेंट सिस्टम",
        description:
          "UPI, card payments और contribution tracking के साथ fundraising workflows को अभियान के बाकी सिस्टम से जोड़िए।",
        icon: CreditCard,
        points: [
          "UPI और card-based donation flows",
          "contribution tracking और reporting",
          "supporter follow-up और donor management",
        ],
      },
    ],
  },
  en: {
    eyebrow: "CIPMS Core Services",
    title: "The major modules that connect digital, ground, and fundraising operations for political campaigns.",
    description:
      "This page outlines the principal CIPMS capabilities so your team can understand how website operations, communication, media intelligence, collaboration, voter engagement, mobilisation, and donation workflows work together in one system.",
    ctaLabel: "Explore Services",
    snapshotBadge: "Service Snapshot",
    snapshotTitle: "Campaign operations stack",
    snapshotDescription:
      "One connected layer for communication, media, mobilisation, and fundraising.",
    coverageLabel: "What this page covers",
    highlights: [
      {
        label: "Integrated workflows",
        value: "7 modules",
        icon: BadgeCheck,
      },
      {
        label: "Voter + field operations",
        value: "Unified",
        icon: HandHeart,
      },
    ],
    sections: [
      {
        title: "Digital Presence",
        description:
          "Run the official campaign website, social channels, and brand presence from one fast and controlled publishing system.",
        icon: Globe2,
        points: [
          "Campaign website management",
          "Social media publishing support",
          "Brand-consistent landing pages and updates",
        ],
      },
      {
        title: "Communication Engine",
        description:
          "Coordinate campaign messages through SMS, bulk alerts, and unified posting workflows.",
        icon: MessageSquareText,
        points: [
          "SMS outreach and alert campaigns",
          "Unified content publishing workflows",
          "Centralized communication approvals",
        ],
      },
      {
        title: "Media Intelligence",
        description:
          "Track news feeds, coverage, and narrative shifts so your team can respond on time.",
        icon: Newspaper,
        points: [
          "Live news feed monitoring",
          "Media sentiment tracking",
          "Narrative escalation alerts",
        ],
      },
      {
        title: "Collaboration",
        description:
          "Support strategic meetings, video conferencing, and team alignment through a connected collaboration layer.",
        icon: Video,
        points: [
          "Video conferencing workflows",
          "Shared coordination spaces",
          "Leadership and team sync support",
        ],
      },
      {
        title: "Voter Interaction",
        description:
          "Capture voter sentiment, suggestions, complaints, and preferences through structured forms, surveys, and engagement tools.",
        icon: MonitorPlay,
        points: [
          "Survey, feedback, suggestion, and complaint forms",
          "Issue-based voter input collection",
          "Complaint tracking and structured engagement workflows",
        ],
      },
      {
        title: "Ground Operations",
        description:
          "Give campaign teams momentum on the ground through volunteer management, mobilisation, and local execution tracking.",
        icon: Users2,
        points: [
          "Volunteer assignment and follow-up",
          "Mobilisation planning",
          "Local activity and execution tracking",
        ],
      },
      {
        title: "Donation Management System",
        description:
          "Connect UPI, card payments, and contribution tracking directly with the wider campaign workflow.",
        icon: CreditCard,
        points: [
          "UPI and card-based donation flows",
          "Contribution tracking and reporting",
          "Supporter follow-up and donor management",
        ],
      },
    ],
  },
};

export function getCoreServicesContent(locale: Locale = defaultLocale) {
  return coreServicesContent[locale] ?? coreServicesContent[defaultLocale];
}
