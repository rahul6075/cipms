import { defaultLocale, type Locale } from "@/data/i18n";

type NavItem = {
  label: string;
  href: string;
};

type FooterColumn = {
  title: string;
  links: NavItem[];
};

type SiteStat = {
  label: string;
  value: string;
  description: string;
};

type ServiceItem = {
  title: string;
  description: string;
};

type ClientPortalFeature = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
};

type FeatureHighlight = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
};

type SocialFeature = {
  eyebrow: string;
  title: string;
  description: string;
  platforms: string[];
  bullets: string[];
  highlights: string[];
};

type GoLiveFeature = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  primaryMetric: string;
  secondaryMetric: string;
  statusLabel: string;
  reachDescription: string;
  videoLabel: string;
  videoValue: string;
  reachLabel: string;
  reachValue: string;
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

type HeroSlide = {
  title: string;
  description: string;
  accent: string;
  stats: string[];
  imageSrc: string;
  imageAlt: string;
};

type SiteContent = {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
  };
  navigation: {
    primary: NavItem[];
    cta: string;
  };
  home: {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
    highlightsTitle: string;
    stats: SiteStat[];
    heroStats: SiteStat[];
    heroSlides: HeroSlide[];
    clientPortal: ClientPortalFeature;
    servicesTitle: string;
    servicesDescription: string;
    services: ServiceItem[];
    social: SocialFeature;
    goLive: GoLiveFeature;
    donation: FeatureHighlight;
    mediaMonitoring: FeatureHighlight;
    dashboard: {
      eyebrow: string;
      title: string;
      description: string;
      commandCenterBadge: string;
      commandCenterTitle: string;
      commandCenterDescription: string;
      pulseLabel: string;
      liveLabel: string;
      feedLabel: string;
      executiveLabel: string;
      operationalViewTitle: string;
      previewLabel: string;
      alertPanelLabel: string;
      updatedLabel: string;
      taskPipelineLabel: string;
      todayLabel: string;
      metrics: DashboardMetric[];
      alerts: DashboardListItem[];
      pipeline: DashboardListItem[];
    };
    finalCta: {
      eyebrow: string;
      title: string;
      description: string;
      action: string;
    };
    labels: {
      coreServicesBadge: string;
      donationFlow: string;
      mediaSignalFeed: string;
      realtimeLabel: string;
      newsDonationsBadge: string;
      newsDonationsTitle: string;
      newsDonationsDescription: string;
    };
  };
  footer: {
    eyebrow: string;
    title: string;
    description: string;
    quickLinks: NavItem[];
    columns: FooterColumn[];
    featureCards: {
      title: string;
      description: string;
    }[];
    copyright: string;
    closingLine: string;
  };
};

export const siteContent: Record<Locale, SiteContent> = {
  hi: {
    brand: {
      name: "CIPMS",
      shortName: "सीआई",
      // tagline: "कैंपेन इंटेलिजेंस प्लेटफ़ॉर्म",
      tagline: "",
    },
    navigation: {
      primary: [
        { label: "होम", href: "/" },
        { label: "ओवरव्यू", href: "/system-overview" },
        { label: "मुख्य सेवाएं", href: "/core-services" },
        { label: "कंटेंट टूल्स", href: "/content-tools" },
        { label: "घोषणा पत्र", href: "/manifesto" },
        { label: "संपर्क", href: "#contact" },
      ],
      cta: "रणनीति कॉल बुक करें",
    },
    home: {
      eyebrow: "कम्प्लीट पॉलिटिकल मैनेजमेंट सिस्टम",
      title: "चुनावी रणनीति, दान प्रबंधन, मीडिया मॉनिटरिंग और ग्राउंड ऑपरेशन को एक प्लेटफ़ॉर्म पर लाइए।",
      description:
        "CIPMS राजनीतिक अभियानों के लिए ऐसा एकीकृत सिस्टम है जो संदेश अनुशासन, फंडरेज़िंग, न्यूज़ ट्रैकिंग, कंटेंट ऑपरेशन और डेटा-आधारित निर्णय को एक ही डैशबोर्ड में जोड़ता है।",
      primaryAction: "डेमो बुक करें",
      secondaryAction: "मुख्य सेवाएं देखें",
      highlightsTitle: "प्लेटफ़ॉर्म हाइलाइट्स",
      stats: [
        {
          label: "डिफ़ॉल्ट भाषा",
          value: "हिंदी",
          description: "पूरा अनुभव हिंदी-प्रथम लॉन्च के लिए अनुकूलित है।",
        },
        {
          label: "तैयार भाषाएँ",
          value: "2+",
          description: "हिंदी और अंग्रेज़ी अभी से कॉन्फ़िगर हैं, आगे नई भाषाएँ जोड़ना आसान रहेगा।",
        },
        {
          label: "अभियान नियंत्रण",
          value: "360°",
          description: "कैंपेन, मीडिया, डोनेशन और फील्ड को एक नज़र में देखने की क्षमता।",
        },
      ],
      heroStats: [
        {
          label: "कैंपेन वॉर-रूम रेडी",
          value: "24/7",
          description: "रीयल-टाइम अपडेट, ट्रैकिंग और फास्ट निर्णय।",
        },
        {
          label: "फंडरेज़िंग वर्कफ़्लो",
          value: "स्मार्ट",
          description: "डोनेशन ट्रैकिंग और रिस्पॉन्स ऑटोमेशन के साथ।",
        },
        {
          label: "मीडिया पल्स",
          value: "लाइव",
          description: "न्यूज़, सोशल ट्रेंड और नैरेटिव शिफ्ट पर सतत नजर।",
        },
      ],
      heroSlides: [
        {
          title: "भारत-केंद्रित राजनीतिक कमांड सेंटर",
          description:
            "राष्ट्रीय संदेश, क्षेत्रीय रणनीति और अभियान संचालन को एक ऐसे विजुअल सिस्टम में देखिए जो भारतीय राजनीति के संदर्भ को सामने रखता है।",
          accent: "bg-amber-50 text-amber-700",
          stats: ["राष्ट्रीय नैरेटिव", "क्षेत्रीय फोकस", "हिंदी-प्रथम"],
          imageSrc: "/images/home/rally-crowd.jpg",
          imageAlt: "भारतीय चुनावी रैली में उपस्थित लोग",
        },
        {
          title: "मतदाता कनेक्शन और चुनावी भागीदारी",
          description:
            "सर्वे, जन-संपर्क, स्थानीय प्रतिक्रिया और डिजिटल भागीदारी को एक चुनाव-प्रथम वर्कफ़्लो में व्यवस्थित कीजिए।",
          accent: "bg-emerald-50 text-emerald-700",
          stats: ["वोटर इनपुट", "फॉर्म + सर्वे", "लोकल फीडबैक"],
          imageSrc: "/images/home/polling.jpg",
          imageAlt: "मतदान के लिए कतार में खड़े भारतीय मतदाता",
        },
        {
          title: "रैली, संदेश और मीडिया उपस्थिति",
          description:
            "रैली नैरेटिव, प्रवक्ता तैयारी और मीडिया विस्तार को अभियान कथा के साथ समन्वित कीजिए।",
          accent: "bg-sky-50 text-sky-700",
          stats: ["रैली प्लान", "मीडिया ब्रीफ", "मैसेज डिसिप्लिन"],
          imageSrc: "/images/home/rally-crowd.jpg",
          imageAlt: "अभियान रैली में उपस्थित समर्थक",
        },
      ],
      clientPortal: {
        eyebrow: "कस्टम वेबसाइट और पोर्टल",
        title: "हमारे क्लाइंट जनप्रतिनिधि या राजनीतिक दल के लिए अलग से अनुकूलित वेबसाइट और समर्पित पोर्टल उपलब्ध कराया जाएगा।",
        description:
          "CIPMS सिर्फ एक सामान्य प्लेटफ़ॉर्म नहीं है। हम अपने प्रत्येक क्लाइंट के लिए उनकी पहचान, संदेश, संगठनात्मक संरचना और क्षेत्रीय ज़रूरतों के अनुसार अलग अनुकूलित वेबसाइट और सुरक्षित कार्य-पोर्टल तैयार करते हैं।",
        bullets: [
          "जनप्रतिनिधि या राजनीतिक दल की पहचान के अनुसार अनुकूलित सार्वजनिक वेबसाइट",
          "टीम, मीडिया, कंटेंट और संचालन के लिए समर्पित आंतरिक पोर्टल",
          "निर्वाचन क्षेत्र, अभियान चरण और संगठनात्मक कार्यप्रवाह के अनुसार तैयार सेटअप",
        ],
      },
      servicesTitle: "मुख्य सेवाएं",
      servicesDescription:
        "राजनीतिक अभियानों की योजना, संचार, ग्राउंड प्रबंधन और प्रदर्शन विश्लेषण के लिए CIPMS के मुख्य मॉड्यूल।",
      services: [
        {
          title: "कैंपेन प्लानिंग",
          description: "टार्गेट सीट, चरणवार रणनीति और संदेश अनुक्रम को एकजुट करें।",
        },
        {
          title: "मतदाता संपर्क",
          description: "बूथ-स्तर से लेकर क्षेत्रीय संपर्क तक आउटरीच गतिविधियों का प्रबंधन।",
        },
        {
          title: "कंटेंट कमांड सेंटर",
          description: "भाषण, सोशल पोस्ट, प्रेस नोट और क्रिएटिव एसेट्स के लिए एक साझा हब।",
        },
        {
          title: "वॉलंटियर प्रबंधन",
          description: "स्वयंसेवक नेटवर्क, कार्य वितरण और फॉलो-अप को सुव्यवस्थित करें।",
        },
        {
          title: "एनालिटिक्स और रिपोर्टिंग",
          description: "अभियान प्रदर्शन, प्रतिक्रिया और संसाधन उपयोग पर स्पष्ट रिपोर्ट।",
        },
        {
          title: "वॉर रूम अलर्ट",
          description: "महत्वपूर्ण मुद्दों, विरोधी संदेशों और मीडिया ट्रिगर्स पर त्वरित अलर्ट।",
        },
        {
          title: "निर्वाचन क्षेत्र इनसाइट्स",
          description: "क्षेत्रीय मुद्दे, जनमत और लोकल पैटर्न को निर्णय में शामिल करें।",
        },
        {
          title: "लीडरशिप डैशबोर्ड",
          description: "शीर्ष नेतृत्व के लिए संक्षिप्त लेकिन निर्णायक विज़न-पैनल।",
        },
      ],
      social: {
        eyebrow: "सोशल मीडिया और संचार",
        title: "सोशल मीडिया उपस्थिति को संगठित, तेज़ और निर्वाचन क्षेत्र के अनुरूप बनाइए।",
        description:
          "फेसबुक, इंस्टाग्राम, यूट्यूब, व्हाट्सऐप और अभियान संदेशों को एक समन्वित कंटेंट फ्लो में चलाइए, ताकि हमारे क्लाइंट की डिजिटल उपस्थिति हर स्तर पर प्रभावशाली दिखे।",
        platforms: ["Facebook", "Instagram", "YouTube", "WhatsApp", "Telegram"],
        bullets: [
          "एक ही डेस्क से पोस्ट प्लानिंग, शॉर्ट वीडियो, पोस्टर और प्रतिक्रिया संदेश तैयार कीजिए।",
          "बूथ समूहों, कार्यकर्ताओं और समर्थकों तक अलग-अलग कम्युनिकेशन स्ट्रीम पहुँचाइए।",
          "दैनिक नैरेटिव, स्थानीय मुद्दों और अभियान लाइन को चैनल-दर-चैनल अनुशासन में रखिए।",
        ],
        highlights: ["मल्टी-प्लेटफ़ॉर्म शेड्यूल", "बूथ ग्रुप कम्युनिकेशन", "रील्स + शॉर्ट वीडियो"],
      },
      goLive: {
        eyebrow: "गो लाइव फीचर",
        title: "जनप्रतिनिधि सीधे अपनी विधानसभा और समर्थकों से लाइव संदेश साझा कर सकें।",
        description:
          "CIPMS का गो लाइव मॉड्यूल जनप्रतिनिधियों को किसी भी समय वीडियो या ऑडियो संदेश प्रसारित करने, प्रमुख घोषणाएँ साझा करने और क्षेत्र की जनता तक तुरंत पहुँचने की सुविधा देता है।",
        bullets: [
          "जनप्रतिनिधि के लिए तुरंत लाइव जाने का नियंत्रण",
          "निर्वाचन क्षेत्र, समर्थक समूह या बूथ नेटवर्क तक सीधा प्रसारण",
          "महत्वपूर्ण संदेश, अपील और आपातकालीन प्रतिक्रिया के लिए एक ही कम्युनिकेशन लेयर",
        ],
        primaryMetric: "लाइव संदेश",
        secondaryMetric: "क्षेत्रीय पहुँच",
        statusLabel: "अभी प्रसारण में",
        reachDescription:
          "बूथ समूहों, स्थानीय कार्यकर्ताओं और पूरे निर्वाचन क्षेत्र तक एक ही संदेश तुरंत पहुँचाया जा सकता है।",
        videoLabel: "वीडियो प्रसारण",
        videoValue: "एचडी लाइव",
        reachLabel: "संदेश पहुँच",
        reachValue: "बहु-चैनल",
      },
      donation: {
        eyebrow: "डोनेशन सिस्टम",
        title: "डोनेशन प्रबंधन को पारदर्शी, तेज़ और अभियान-केंद्रित बनाइए।",
        description:
          "CIPMS डोनेशन इनफ्लो, समर्थक वर्गीकरण, प्रतिक्रिया संदेश और रिपोर्टिंग को एक सरल वर्कफ़्लो में बदलता है, ताकि फंडरेज़िंग टीम तेज़ी से काम कर सके।",
        bullets: [
          "डोनर सेगमेंटेशन और योगदान इतिहास का स्पष्ट दृश्य",
          "ऑनलाइन और ऑफलाइन डोनेशन ट्रैकिंग के लिए एकीकृत सिस्टम",
          "त्वरित स्वीकृति और follow-up communication workflow",
        ],
      },
      mediaMonitoring: {
        eyebrow: "न्यूज़ और मीडिया मॉनिटरिंग",
        title: "मीडिया नैरेटिव बदलने से पहले उसे पहचानिए और जवाब दीजिए।",
        description:
          "न्यूज़ चैनल, डिजिटल मीडिया, सोशल संकेत और लोकल चर्चा को ट्रैक करके CIPMS आपकी टीम को रीयल-टाइम प्रतिक्रिया और संदेश नियंत्रण की क्षमता देता है।",
        bullets: [
          "नकारात्मक, तटस्थ और सकारात्मक कवरेज का त्वरित वर्गीकरण",
          "प्राथमिक मुद्दों पर alert-based response planning",
          "प्रेस, सोशल और विपक्षी नैरेटिव के लिए संयुक्त मॉनिटरिंग लेयर",
        ],
      },
      dashboard: {
        eyebrow: "डैशबोर्ड प्रीव्यू",
        title: "एक आधुनिक कमांड सेंटर जहाँ अभियान की पूरी तस्वीर एक स्क्रीन पर दिखे।",
        description:
          "वरिष्ठ समन्वय टीम, मीडिया, फील्ड और फंडरेज़िंग इकाइयाँ एक साझा डैशबोर्ड में अपडेट देखें, जोखिम पहचानें और अगला कदम तय करें।",
        commandCenterBadge: "CIPMS कमांड सेंटर",
        commandCenterTitle: "कैंपेन ओवरव्यू",
        commandCenterDescription:
          "फंडरेज़िंग, मीडिया पल्स और फील्ड तैयारी एक ही लाइव स्क्रीन पर।",
        pulseLabel: "दैनिक कैंपेन पल्स",
        liveLabel: "लाइव",
        feedLabel: "कमांड फ़ीड",
        executiveLabel: "एग्जीक्यूटिव डैशबोर्ड",
        operationalViewTitle: "CIPMS ऑपरेशनल व्यू",
        previewLabel: "लाइव प्रीव्यू",
        alertPanelLabel: "अलर्ट पैनल",
        updatedLabel: "5 मिनट पहले अपडेट",
        taskPipelineLabel: "टास्क पाइपलाइन",
        todayLabel: "आज",
        metrics: [
          { label: "सक्रिय अभियान", value: "12", trend: "+3 इस सप्ताह" },
          { label: "मीडिया अलर्ट", value: "28", trend: "6 उच्च प्राथमिकता" },
          { label: "डोनेशन रूपांतरण", value: "18.4%", trend: "+2.1%" },
          { label: "फील्ड कवरेज", value: "84%", trend: "9 जिले सक्रिय" },
        ],
        alerts: [
          { title: "राष्ट्रीय मीडिया ट्रेंड", meta: "पिछले 2 घंटे", status: "High" },
          { title: "विपक्षी नैरेटिव स्पाइक", meta: "डिजिटल मॉनिटरिंग", status: "Watch" },
          { title: "प्रेस ब्रीफिंग विंडो", meta: "आज शाम 6:00", status: "Ready" },
        ],
        pipeline: [
          { title: "भाषण ड्राफ्ट अप्रूवल", meta: "वरिष्ठ समन्वय डेस्क", status: "Pending" },
          { title: "डोनेशन outreach अभियान", meta: "फंडरेज़िंग टीम", status: "Active" },
          { title: "बूथ-स्तर रिपोर्ट समेकन", meta: "ग्राउंड ऑप्स", status: "In Progress" },
        ],
      },
      finalCta: {
        eyebrow: "लॉन्च के लिए तैयार",
        title: "अपनी राजनीतिक टीम के लिए CIPMS का डेमो बुक करें और एकीकृत अभियान संचालन शुरू करें।",
        description:
          "यदि आपको हिंदी-प्रथम, डेटा-सक्षम और पूरी तरह समन्वित राजनीतिक प्रबंधन प्लेटफ़ॉर्म चाहिए, तो अगला कदम एक लाइव डेमो है।",
        action: "डेमो बुक करें",
      },
      labels: {
        coreServicesBadge: "मुख्य सेवाएं",
        donationFlow: "डोनेशन फ़्लो",
        mediaSignalFeed: "मीडिया सिग्नल फ़ीड",
        realtimeLabel: "रीयल-टाइम",
        newsDonationsBadge: "न्यूज़ + डोनेशंस",
        newsDonationsTitle: "कैंपेन प्रतिक्रिया और फंडरेज़िंग को एक साथ प्रमुख रूप से दिखाइए",
        newsDonationsDescription:
          "मीडिया गतिविधियों को ट्रैक करते हुए डोनेशन सिस्टम को अभियान टीमों के लिए स्पष्ट और उपयोगी बनाए रखिए।",
      },
    },
    footer: {
      eyebrow: "CIPMS",
      title: "अनुशासित संदेश, तेज़ प्रतिक्रिया और बहुभाषी विस्तार के लिए बना कैंपेन सिस्टम।",
      description:
        "CIPMS राजनीतिक टीमों को रणनीति, कंटेंट, न्यूज़ प्रतिक्रिया और जनसंपर्क को एक ही संरचना में जोड़ने में मदद करता है। अभी वेबसाइट हिंदी-प्रथम है, लेकिन भाषा प्रणाली आगे के विस्तार के लिए तैयार है।",
      quickLinks: [
        { label: "वॉलंटियर नेटवर्क", href: "#campaign" },
        { label: "प्रेस ब्रीफिंग्स", href: "#news" },
        { label: "मुख्यालय संपर्क", href: "#contact" },
      ],
      columns: [
        {
          title: "प्लेटफ़ॉर्म",
          links: [
            { label: "ओवरव्यू", href: "#overview" },
            { label: "मुख्य सेवाएं", href: "/core-services" },
            { label: "कंटेंट टूल्स", href: "#content-tools" },
          ],
        },
        {
          title: "कैंपेन",
          links: [
            { label: "न्यूज़", href: "/news-media-management" },
            { label: "कैंपेन", href: "#campaign" },
            { label: "केस स्टडीज़", href: "#case-studies" },
          ],
        },
        {
          title: "कनेक्ट",
          links: [
            { label: "संपर्क", href: "#contact" },
            { label: "वॉलंटियर", href: "#campaign" },
            { label: "मीडिया पूछताछ", href: "#news" },
          ],
        },
      ],
      featureCards: [
        {
          title: "तेज़ प्रतिक्रिया",
          description: "मीडिया और नैरेटिव बदलाव पर तुरंत कार्रवाई।",
        },
        {
          title: "फील्ड तालमेल",
          description: "अभियान टीमों के लिए स्पष्ट, साझा ऑपरेशन लेयर।",
        },
        {
          title: "सीधा संपर्क",
          description: "रणनीति, मीडिया या सहयोग के लिए सीधे संपर्क करें।",
        },
      ],
      copyright:
        "© 2026 CIPMS. आधुनिक राजनीतिक टीमों के लिए अभियान वेबसाइट इंफ्रास्ट्रक्चर।",
      closingLine:
        "तेज़ निर्णय, स्पष्ट संदेश और समन्वित अभियान संचालन के लिए तैयार।",
    },
  },
  en: {
    brand: {
      name: "CIPMS",
      shortName: "CI",
      // tagline: "Campaign Intelligence Platform",
      tagline: ""
    },
    navigation: {
      primary: [
        { label: "Home", href: "/" },
        { label: "Overview", href: "/system-overview" },
        { label: "Core Services", href: "/core-services" },
        { label: "Content Tools", href: "/content-tools" },
        { label: "Our Manifesto", href: "/manifesto" },
        { label: "Contact", href: "#contact" },
      ],
      cta: "Book Strategy Call",
    },
    home: {
      eyebrow: "Complete Political Management System",
      title: "Bring campaign strategy, donations, media monitoring, and field operations onto one platform.",
      description:
        "CIPMS is a unified operating system for political campaigns that connects message discipline, fundraising, news tracking, content execution, and data-led decisions in one command center.",
      primaryAction: "Book Demo",
      secondaryAction: "Explore Core Services",
      highlightsTitle: "Platform Highlights",
      stats: [
        {
          label: "Default language",
          value: "Hindi",
          description: "The launch experience is optimized for a Hindi-first audience.",
        },
        {
          label: "Prepared locales",
          value: "2+",
          description: "Hindi and English are already configured, with room for more.",
        },
        {
          label: "Campaign control",
          value: "360°",
          description: "A unified view across campaign, media, donation, and field teams.",
        },
      ],
      heroStats: [
        {
          label: "Campaign war-room ready",
          value: "24/7",
          description: "Live updates, tracking, and fast decision support.",
        },
        {
          label: "Fundraising workflows",
          value: "Smart",
          description: "Built for donation tracking and response automation.",
        },
        {
          label: "Media pulse",
          value: "Live",
          description: "Continuous visibility into news, social trends, and narrative shifts.",
        },
      ],
      heroSlides: [
        {
          title: "An India-focused political command center",
          description:
            "See national messaging, regional strategy, and campaign operations inside one visual system shaped for the realities of Indian politics.",
          accent: "bg-amber-50 text-amber-700",
          stats: ["National narrative", "Regional focus", "Hindi first"],
          imageSrc: "/images/home/rally-crowd.jpg",
          imageAlt: "Indian voters attending an election rally",
        },
        {
          title: "Voter connection and election participation",
          description:
            "Organize surveys, outreach, local response, and digital participation through one election-first workflow.",
          accent: "bg-emerald-50 text-emerald-700",
          stats: ["Voter input", "Forms + surveys", "Local feedback"],
          imageSrc: "/images/home/polling.jpg",
          imageAlt: "Queues of Indian voters at polling time",
        },
        {
          title: "Rallies, messaging, and media presence",
          description:
            "Align rally narratives, spokesperson readiness, and media amplification with disciplined campaign storytelling.",
          accent: "bg-sky-50 text-sky-700",
          stats: ["Rally planning", "Media briefings", "Message discipline"],
          imageSrc: "/images/home/rally-crowd.jpg",
          imageAlt: "Campaign rally audience in India",
        },
      ],
      clientPortal: {
        eyebrow: "Custom Website and Portal",
        title: "Our client, whether a politician or a party, gets a customized website and a dedicated working portal.",
        description:
          "CIPMS is not just a generic platform. We build each client a tailored public-facing website and a secure internal portal shaped around their brand, message, organization, and constituency needs.",
        bullets: [
          "Customized public website aligned with the leader or party brand",
          "Dedicated internal portal for team, media, content, and operations",
          "Tailored setup based on constituency needs, campaign phase, and organizational workflow",
        ],
      },
      servicesTitle: "Core Services",
      servicesDescription:
        "The major CIPMS modules for campaign planning, communications, field management, and performance intelligence.",
      services: [
        { title: "Campaign Planning", description: "Coordinate target seats, phase plans, and messaging sequences." },
        { title: "Voter Outreach", description: "Manage outreach from booth-level activity to regional engagement." },
        { title: "Content Command Center", description: "Centralize speeches, social posts, press notes, and creative assets." },
        { title: "Volunteer Management", description: "Streamline volunteer networks, task assignment, and follow-up." },
        { title: "Analytics & Reporting", description: "Track campaign performance, responses, and resource usage clearly." },
        { title: "War Room Alerts", description: "React quickly to sensitive issues, opposition attacks, and media triggers." },
        { title: "Constituency Insights", description: "Bring local issues, opinion, and constituency signals into decisions." },
        { title: "Leadership Dashboard", description: "Give leadership a concise but decisive campaign control panel." },
      ],
      social: {
        eyebrow: "Social Media and Communication",
        title: "Make your social media presence structured, fast, and campaign-ready for every constituency.",
        description:
          "Run Facebook, Instagram, YouTube, WhatsApp, and campaign messaging through one coordinated content flow so our client’s digital influence feels active, consistent, and locally relevant.",
        platforms: ["Facebook", "Instagram", "YouTube", "WhatsApp", "Telegram"],
        bullets: [
          "Plan posts, short videos, posters, and response messaging from one communication desk.",
          "Deliver separate communication streams for booth groups, workers, and supporter communities.",
          "Keep the daily narrative, local issues, and campaign line disciplined across every channel.",
        ],
        highlights: ["Multi-platform scheduling", "Booth group communication", "Reels + short video"],
      },
      goLive: {
        eyebrow: "Go Live Feature",
        title: "Let leaders go live instantly to address constituents and supporters directly.",
        description:
          "The CIPMS Go Live module gives leadership a fast way to broadcast video or audio messages, share major updates, and communicate directly with people across the constituency.",
        bullets: [
          "One-click live control for the leader’s communication desk",
          "Direct broadcast to constituency audiences, supporter groups, or booth networks",
          "A unified channel for major announcements, appeals, and urgent campaign responses",
        ],
        primaryMetric: "Live message desk",
        secondaryMetric: "Constituency reach",
        statusLabel: "On Air",
        reachDescription:
          "Booth groups, local workers, and constituency audiences can receive the same message immediately.",
        videoLabel: "Video Broadcast",
        videoValue: "HD Live",
        reachLabel: "Message Reach",
        reachValue: "Multi-channel",
      },
      donation: {
        eyebrow: "Donation System",
        title: "Make fundraising transparent, faster, and tightly connected to campaign execution.",
        description:
          "CIPMS turns donation inflow, supporter segmentation, response messaging, and reporting into one streamlined workflow for your fundraising team.",
        bullets: [
          "Clear donor segmentation and contribution history",
          "Unified online and offline donation tracking",
          "Fast acknowledgment and follow-up communication workflows",
        ],
      },
      mediaMonitoring: {
        eyebrow: "News & Media Monitoring",
        title: "Identify shifting narratives early and respond before they define the cycle.",
        description:
          "Track television, digital media, social signals, and local discussions so your team can respond in real time and keep message control.",
        bullets: [
          "Fast classification of positive, neutral, and negative coverage",
          "Alert-based response planning on priority issues",
          "One monitoring layer across press, social, and opposition messaging",
        ],
      },
      dashboard: {
        eyebrow: "Dashboard Preview",
        title: "A modern command center where the full campaign picture appears on one screen.",
        description:
          "Leadership, media, field, and fundraising teams can work from the same dashboard to spot risk, review updates, and decide the next move.",
        commandCenterBadge: "CIPMS Command Center",
        commandCenterTitle: "Campaign Overview",
        commandCenterDescription:
          "Fundraising, media pulse, and field readiness on one live screen.",
        pulseLabel: "Daily campaign pulse",
        liveLabel: "Live",
        feedLabel: "Command feed",
        executiveLabel: "Executive dashboard",
        operationalViewTitle: "CIPMS Operational View",
        previewLabel: "Live Preview",
        alertPanelLabel: "Alert panel",
        updatedLabel: "Updated 5 min ago",
        taskPipelineLabel: "Task pipeline",
        todayLabel: "Today",
        metrics: [
          { label: "Active campaigns", value: "12", trend: "+3 this week" },
          { label: "Media alerts", value: "28", trend: "6 high priority" },
          { label: "Donation conversion", value: "18.4%", trend: "+2.1%" },
          { label: "Field coverage", value: "84%", trend: "9 districts active" },
        ],
        alerts: [
          { title: "National media trend", meta: "Last 2 hours", status: "High" },
          { title: "Opposition narrative spike", meta: "Digital monitoring", status: "Watch" },
          { title: "Press briefing window", meta: "Today, 6:00 PM", status: "Ready" },
        ],
        pipeline: [
          { title: "Speech draft approval", meta: "Leadership desk", status: "Pending" },
          { title: "Donation outreach campaign", meta: "Fundraising team", status: "Active" },
          { title: "Booth-level report consolidation", meta: "Ground ops", status: "In Progress" },
        ],
      },
      finalCta: {
        eyebrow: "Ready to launch",
        title: "Book a CIPMS demo for your political team and start unified campaign operations.",
        description:
          "If you want a Hindi-first, data-enabled, tightly coordinated political management platform, the next step is a live walkthrough.",
        action: "Book Demo",
      },
      labels: {
        coreServicesBadge: "Core Services",
        donationFlow: "Donation flow",
        mediaSignalFeed: "Media signal feed",
        realtimeLabel: "Real-time",
        newsDonationsBadge: "News + Donations",
        newsDonationsTitle: "Keep campaign response and fundraising visible in one high-priority section",
        newsDonationsDescription:
          "Track media movement while keeping donation systems visible and actionable for campaign teams.",
      },
    },
    footer: {
      eyebrow: "CIPMS",
      title: "A campaign system built for message discipline, rapid response, and multilingual growth.",
      description:
        "CIPMS helps political teams connect strategy, content, media response, and outreach within one coordinated structure. The site is Hindi-first for now, but the language system is ready for future expansion.",
      quickLinks: [
        { label: "Volunteer Network", href: "#campaign" },
        { label: "Press Briefings", href: "#news" },
        { label: "Contact HQ", href: "#contact" },
      ],
      columns: [
        {
          title: "Platform",
          links: [
            { label: "Overview", href: "/system-overview" },
            { label: "Core Services", href: "/core-services" },
            { label: "Content Tools", href: "#content-tools" },
          ],
        },
        {
          title: "Campaign",
          links: [
            { label: "News", href: "/news-media-management" },
            { label: "Campaign", href: "#campaign" },
            { label: "Case Studies", href: "#case-studies" },
          ],
        },
        {
          title: "Connect",
          links: [
            { label: "Contact", href: "#contact" },
            { label: "Volunteer", href: "#campaign" },
            { label: "Media Inquiries", href: "#news" },
          ],
        },
      ],
      featureCards: [
        {
          title: "Rapid response",
          description: "Respond quickly to media shifts and narrative changes.",
        },
        {
          title: "Field alignment",
          description: "Give campaign teams a clear and shared operating layer.",
        },
        {
          title: "Direct contact",
          description: "Connect directly for strategy, media, or partnership coordination.",
        },
      ],
      copyright:
        "© 2026 CIPMS. Political campaign website infrastructure for modern teams.",
      closingLine:
        "Built for rapid decisions, clear messaging, and coordinated campaign operations.",
    },
  },
};

export function getSiteContent(locale: Locale = defaultLocale) {
  return siteContent[locale] ?? siteContent[defaultLocale];
}
