import { defaultLocale, type Locale } from "@/data/i18n";

export type ActionFormType =
  | "book_demo"
  | "contact"
  | "custom_setup"
  | "suggestion_complaint";

type ActionFormContent = {
  triggerLabel: string;
  badge: string;
  title: string;
  description: string;
  submitLabel: string;
  successTitle: string;
  successDescription: string;
  resetLabel: string;
  selectPlaceholder: string;
  fields: {
    fullName: string;
    mobile: string;
    email: string;
    role: string;
    organization: string;
    state: string;
    constituency: string;
    interest: string;
    requestType: string;
    category: string;
    preferredTime: string;
    message: string;
  };
  placeholders: {
    fullName: string;
    mobile: string;
    email: string;
    organization: string;
    state: string;
    constituency: string;
    message: string;
  };
  options: {
    roles: string[];
    interests: string[];
    requestTypes: string[];
    categories: string[];
    preferredTimes: string[];
  };
};

const actionForms: Record<Locale, Record<ActionFormType, ActionFormContent>> = {
  hi: {
    book_demo: {
      triggerLabel: "डेमो बुक करें",
      badge: "डेमो अनुरोध",
      title: "CIPMS डेमो बुक करें",
      description:
        "अपनी राजनीतिक टीम, पार्टी या संगठन के लिए डेमो अनुरोध भेजें। हमारी टीम आपकी ज़रूरत के अनुसार आपसे संपर्क करेगी।",
      submitLabel: "अनुरोध भेजें",
      successTitle: "डेमो अनुरोध सफलतापूर्वक दर्ज हो गया",
      successDescription:
        "आपकी जानकारी लोकल स्टोरेज में सहेज दी गई है। हम बाद में इसे बैकएंड से भी जोड़ सकते हैं।",
      resetLabel: "नया फ़ॉर्म भरें",
      selectPlaceholder: "चुनें",
      fields: {
        fullName: "पूरा नाम",
        mobile: "मोबाइल नंबर",
        email: "ईमेल",
        role: "भूमिका",
        organization: "पार्टी / संगठन / जनप्रतिनिधि का नाम",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        interest: "रुचि का क्षेत्र",
        requestType: "अनुरोध का प्रकार",
        category: "श्रेणी",
        preferredTime: "संपर्क का पसंदीदा समय",
        message: "संदेश",
      },
      placeholders: {
        fullName: "अपना नाम लिखें",
        mobile: "10 अंकों का मोबाइल नंबर",
        email: "example@email.com",
        organization: "उदाहरण: जिला इकाई / जनप्रतिनिधि कार्यालय",
        state: "उदाहरण: उत्तर प्रदेश",
        constituency: "उदाहरण: वाराणसी",
        message: "अपनी आवश्यकता या प्राथमिकताएँ लिखें",
      },
      options: {
        roles: ["राजनेता", "राजनीतिक पार्टी", "अभियान टीम", "सलाहकार"],
        interests: [
          "पूरा CIPMS प्लेटफ़ॉर्म",
          "कस्टम वेबसाइट + पोर्टल",
          "गो लाइव कम्युनिकेशन",
          "दान प्रबंधन",
          "मीडिया मॉनिटरिंग",
        ],
        requestTypes: ["सुझाव", "शिकायत"],
        categories: ["सामान्य", "तकनीकी", "जनसंपर्क", "सेवा अनुरोध"],
        preferredTimes: ["सुबह 10 बजे - 1 बजे", "दोपहर 2 बजे - 5 बजे", "शाम 6 बजे - 8 बजे"],
      },
    },
    contact: {
      triggerLabel: "संपर्क करें",
      badge: "सामान्य संपर्क",
      title: "हमसे संपर्क करें",
      description:
        "यदि आप CIPMS, सेवा संरचना, साझेदारी या किसी विशेष आवश्यकता पर बात करना चाहते हैं, तो यह फ़ॉर्म भरें।",
      submitLabel: "संपर्क संदेश भेजें",
      successTitle: "आपका संदेश सुरक्षित हो गया",
      successDescription:
        "यह संदेश अभी लोकल स्टोरेज में सहेजा गया है और फ़ॉर्म रीसेट कर दिया गया है।",
      resetLabel: "एक और संदेश भेजें",
      selectPlaceholder: "चुनें",
      fields: {
        fullName: "पूरा नाम",
        mobile: "मोबाइल नंबर",
        email: "ईमेल",
        role: "भूमिका",
        organization: "संगठन / कार्यालय",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        interest: "रुचि का क्षेत्र",
        requestType: "अनुरोध का प्रकार",
        category: "श्रेणी",
        preferredTime: "संपर्क का पसंदीदा समय",
        message: "संदेश",
      },
      placeholders: {
        fullName: "अपना नाम लिखें",
        mobile: "मोबाइल नंबर",
        email: "example@email.com",
        organization: "संगठन / कार्यालय का नाम",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        message: "अपना संदेश लिखें",
      },
      options: {
        roles: ["राजनेता", "राजनीतिक पार्टी", "अभियान टीम", "मीडिया", "अन्य"],
        interests: ["डेमो", "कस्टम वेबसाइट", "पोर्टल", "साझेदारी", "सामान्य जानकारी"],
        requestTypes: ["सुझाव", "शिकायत"],
        categories: ["सामान्य", "मीडिया", "साझेदारी", "तकनीकी"],
        preferredTimes: ["सुबह", "दोपहर", "शाम"],
      },
    },
    custom_setup: {
      triggerLabel: "कस्टम सेटअप अनुरोध",
      badge: "वेबसाइट और पोर्टल सेटअप",
      title: "कस्टम वेबसाइट और पोर्टल के लिए अनुरोध भेजें",
      description:
        "हमारे क्लाइंट के लिए वेबसाइट, पोर्टल, भाषा, ब्रांडिंग और संचालन आवश्यकताओं के अनुसार सेटअप तैयार किया जा सकता है।",
      submitLabel: "सेटअप अनुरोध भेजें",
      successTitle: "कस्टम सेटअप अनुरोध सुरक्षित हो गया",
      successDescription:
        "अनुरोध लोकल स्टोरेज में सहेज दिया गया है। बाद में इसे CRM या बैकएंड से जोड़ा जा सकता है।",
      resetLabel: "एक और अनुरोध भेजें",
      selectPlaceholder: "चुनें",
      fields: {
        fullName: "पूरा नाम",
        mobile: "मोबाइल नंबर",
        email: "ईमेल",
        role: "भूमिका",
        organization: "जनप्रतिनिधि / पार्टी / संगठन का नाम",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        interest: "आवश्यक सेटअप",
        requestType: "अनुरोध का प्रकार",
        category: "श्रेणी",
        preferredTime: "संपर्क का पसंदीदा समय",
        message: "विवरण",
      },
      placeholders: {
        fullName: "अपना नाम लिखें",
        mobile: "मोबाइल नंबर",
        email: "example@email.com",
        organization: "जनप्रतिनिधि / पार्टी / संगठन",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        message: "वेबसाइट, पोर्टल, भाषा या ब्रांडिंग की आवश्यकता लिखें",
      },
      options: {
        roles: ["राजनेता", "राजनीतिक पार्टी", "अभियान टीम", "सलाहकार"],
        interests: ["वेबसाइट", "पोर्टल", "वेबसाइट + पोर्टल", "बहुभाषी सेटअप", "पूर्ण कस्टम सेटअप"],
        requestTypes: ["सुझाव", "शिकायत"],
        categories: ["ब्रांडिंग", "तकनीकी", "कंटेंट", "ऑपरेशंस"],
        preferredTimes: ["सुबह", "दोपहर", "शाम"],
      },
    },
    suggestion_complaint: {
      triggerLabel: "सुझाव / शिकायत",
      badge: "जन प्रतिक्रिया",
      title: "सुझाव या शिकायत दर्ज करें",
      description:
        "जनता, टीम, कार्यकर्ता या उपयोगकर्ता सुझाव और शिकायत यहाँ दर्ज कर सकते हैं।",
      submitLabel: "जमा करें",
      successTitle: "आपका फ़ॉर्म सुरक्षित हो गया",
      successDescription:
        "सुझाव या शिकायत अभी लोकल स्टोरेज में सहेजी गई है और फ़ॉर्म रीसेट हो गया है।",
      resetLabel: "नया फ़ॉर्म भरें",
      selectPlaceholder: "चुनें",
      fields: {
        fullName: "पूरा नाम",
        mobile: "मोबाइल नंबर",
        email: "ईमेल",
        role: "भूमिका",
        organization: "संगठन / क्षेत्र",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        interest: "रुचि का क्षेत्र",
        requestType: "प्रकार",
        category: "श्रेणी",
        preferredTime: "संपर्क का समय",
        message: "विवरण",
      },
      placeholders: {
        fullName: "अपना नाम लिखें",
        mobile: "मोबाइल नंबर",
        email: "example@email.com",
        organization: "संगठन / क्षेत्र",
        state: "राज्य",
        constituency: "निर्वाचन क्षेत्र",
        message: "अपना सुझाव या शिकायत विस्तार से लिखें",
      },
      options: {
        roles: ["नागरिक", "कार्यकर्ता", "राजनीतिक टीम", "अन्य"],
        interests: ["जनसंपर्क", "सेवा", "डिजिटल प्लेटफ़ॉर्म", "संगठन", "अन्य"],
        requestTypes: ["सुझाव", "शिकायत"],
        categories: ["सामान्य", "तकनीकी", "जनसेवा", "प्रशासनिक"],
        preferredTimes: ["सुबह", "दोपहर", "शाम"],
      },
    },
  },
  en: {
    book_demo: {
      triggerLabel: "Book Demo",
      badge: "Demo Request",
      title: "Book a CIPMS Demo",
      description:
        "Send a demo request for your political team, party, or leadership office. Our team can follow up based on your requirements.",
      submitLabel: "Submit Request",
      successTitle: "Demo request saved successfully",
      successDescription:
        "Your details have been saved in local storage for now. We can connect this to a backend later.",
      resetLabel: "Submit Another Request",
      selectPlaceholder: "Select",
      fields: {
        fullName: "Full name",
        mobile: "Mobile number",
        email: "Email",
        role: "Role",
        organization: "Party / organization / leader name",
        state: "State",
        constituency: "Constituency",
        interest: "Area of interest",
        requestType: "Request type",
        category: "Category",
        preferredTime: "Preferred callback time",
        message: "Message",
      },
      placeholders: {
        fullName: "Enter your name",
        mobile: "10-digit mobile number",
        email: "example@email.com",
        organization: "For example: district office / campaign unit",
        state: "For example: Uttar Pradesh",
        constituency: "For example: Varanasi",
        message: "Share your requirements and priorities",
      },
      options: {
        roles: ["Politician", "Political Party", "Campaign Team", "Consultant"],
        interests: [
          "Full CIPMS platform",
          "Custom website + portal",
          "Go Live communication",
          "Donation management",
          "Media monitoring",
        ],
        requestTypes: ["Suggestion", "Complaint"],
        categories: ["General", "Technical", "Communications", "Service request"],
        preferredTimes: ["10 AM - 1 PM", "2 PM - 5 PM", "6 PM - 8 PM"],
      },
    },
    contact: {
      triggerLabel: "Contact Us",
      badge: "General Contact",
      title: "Contact the CIPMS Team",
      description:
        "Use this form for service questions, partnerships, project discussions, or general inquiries.",
      submitLabel: "Send Message",
      successTitle: "Your message has been saved",
      successDescription:
        "This message is currently stored in local storage and the form has been reset.",
      resetLabel: "Send Another Message",
      selectPlaceholder: "Select",
      fields: {
        fullName: "Full name",
        mobile: "Mobile number",
        email: "Email",
        role: "Role",
        organization: "Organization / office",
        state: "State",
        constituency: "Constituency",
        interest: "Area of interest",
        requestType: "Request type",
        category: "Category",
        preferredTime: "Preferred callback time",
        message: "Message",
      },
      placeholders: {
        fullName: "Enter your name",
        mobile: "Mobile number",
        email: "example@email.com",
        organization: "Organization or office name",
        state: "State",
        constituency: "Constituency",
        message: "Write your message",
      },
      options: {
        roles: ["Politician", "Political Party", "Campaign Team", "Media", "Other"],
        interests: ["Demo", "Custom website", "Portal", "Partnership", "General inquiry"],
        requestTypes: ["Suggestion", "Complaint"],
        categories: ["General", "Media", "Partnership", "Technical"],
        preferredTimes: ["Morning", "Afternoon", "Evening"],
      },
    },
    custom_setup: {
      triggerLabel: "Request Custom Setup",
      badge: "Website and Portal Setup",
      title: "Request a Custom Website and Portal Setup",
      description:
        "We can shape the website, portal, language setup, branding, and operating structure around the needs of our client.",
      submitLabel: "Send Setup Request",
      successTitle: "Custom setup request saved successfully",
      successDescription:
        "The request has been saved in local storage and can be connected to CRM or backend systems later.",
      resetLabel: "Submit Another Request",
      selectPlaceholder: "Select",
      fields: {
        fullName: "Full name",
        mobile: "Mobile number",
        email: "Email",
        role: "Role",
        organization: "Leader / party / organization name",
        state: "State",
        constituency: "Constituency",
        interest: "Required setup",
        requestType: "Request type",
        category: "Category",
        preferredTime: "Preferred callback time",
        message: "Details",
      },
      placeholders: {
        fullName: "Enter your name",
        mobile: "Mobile number",
        email: "example@email.com",
        organization: "Leader / party / organization",
        state: "State",
        constituency: "Constituency",
        message: "Describe your website, portal, language, or branding needs",
      },
      options: {
        roles: ["Politician", "Political Party", "Campaign Team", "Consultant"],
        interests: ["Website", "Portal", "Website + Portal", "Multilingual setup", "Full custom setup"],
        requestTypes: ["Suggestion", "Complaint"],
        categories: ["Branding", "Technical", "Content", "Operations"],
        preferredTimes: ["Morning", "Afternoon", "Evening"],
      },
    },
    suggestion_complaint: {
      triggerLabel: "Suggestion / Complaint",
      badge: "Public Feedback",
      title: "Submit a Suggestion or Complaint",
      description:
        "Citizens, workers, team members, or users can use this form to submit suggestions and complaints.",
      submitLabel: "Submit",
      successTitle: "Your form has been saved",
      successDescription:
        "The suggestion or complaint has been stored in local storage and the form has been reset.",
      resetLabel: "Submit Another Form",
      selectPlaceholder: "Select",
      fields: {
        fullName: "Full name",
        mobile: "Mobile number",
        email: "Email",
        role: "Role",
        organization: "Organization / area",
        state: "State",
        constituency: "Constituency",
        interest: "Area of concern",
        requestType: "Type",
        category: "Category",
        preferredTime: "Preferred callback time",
        message: "Details",
      },
      placeholders: {
        fullName: "Enter your name",
        mobile: "Mobile number",
        email: "example@email.com",
        organization: "Organization / area",
        state: "State",
        constituency: "Constituency",
        message: "Describe your suggestion or complaint",
      },
      options: {
        roles: ["Citizen", "Worker", "Political Team", "Other"],
        interests: ["Public outreach", "Service", "Digital platform", "Organization", "Other"],
        requestTypes: ["Suggestion", "Complaint"],
        categories: ["General", "Technical", "Public service", "Administrative"],
        preferredTimes: ["Morning", "Afternoon", "Evening"],
      },
    },
  },
};

export function getActionFormContent(
  locale: Locale = defaultLocale,
  type: ActionFormType,
) {
  return actionForms[locale]?.[type] ?? actionForms[defaultLocale][type];
}
