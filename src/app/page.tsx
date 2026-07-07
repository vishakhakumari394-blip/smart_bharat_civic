"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Languages, 
  MessageSquare, 
  Search, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  PlusCircle, 
  Navigation, 
  RefreshCw, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  FileCheck,
  ShieldAlert,
  Clock
} from "lucide-react";

// Types
interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ServiceItem {
  id: string;
  name: { en: string; hi: string };
  agency: { en: string; hi: string };
  description: { en: string; hi: string };
  documents: { en: string; hi: string }[];
}

interface Complaint {
  id: string;
  type: string;
  description: string;
  location: string;
  date: string;
  status: "Pending" | "In Progress" | "Resolved";
}

// Translations dictionary
const translations = {
  en: {
    title: "Smart Bharat",
    subtitle: "AI-Powered Civic Companion",
    tagline: "Simplifying citizen-state interactions with Generative AI",
    tabChat: "AI Civic Companion",
    tabServices: "Find a Service",
    tabComplaints: "Report an Issue",
    chatWelcome: "Namaste! I am your AI Civic Companion. Ask me anything about Indian government services (e.g. Aadhaar, PAN, Voter ID, Passport), document checklists, or filing municipal complaints.",
    chatPlaceholder: "Ask about Aadhaar updates, passport requirements, RTI...",
    sendButton: "Ask AI",
    searching: "Searching...",
    searchServicesPlaceholder: "Search services (e.g., Aadhaar, Driving License)...",
    requiredDocs: "Documents Required:",
    completedDocs: "Ready",
    missingDocs: "Pending",
    checklistGuide: "Verify your documents before applying:",
    noServicesFound: "No matching services found.",
    reportIssueTitle: "File a New Civic Complaint",
    issueType: "Issue Type",
    issueTypePlaceholder: "Select the category of issue",
    description: "Detailed Description",
    descriptionPlaceholder: "Describe the issue in detail (minimum 10 characters)...",
    location: "Location / Address",
    locationPlaceholder: "Enter the street name, ward, or landmark...",
    submitIssue: "Submit Complaint",
    submitting: "Submitting...",
    complaintListTitle: "Registered Complaints",
    noComplaints: "No complaints filed yet. Use the form above to submit an issue.",
    complaintId: "Complaint ID",
    status: "Status",
    date: "Date Filed",
    simulateProgress: "Update Status",
    delete: "Delete",
    requiredFieldError: "This field is required.",
    minCharError: "Must be at least 10 characters.",
    toastSuccess: "Complaint submitted successfully!",
    toastError: "Please correct the errors in the form.",
    apiErrorTitle: "Configuration Action Required",
    suggestionTitle: "Frequently Asked Questions",
    suggest1: "How to update address on Aadhaar Card?",
    suggest2: "What is needed to apply for a PAN card?",
    suggest3: "How to file a Right to Information (RTI) application?",
  },
  hi: {
    title: "स्मार्ट भारत",
    subtitle: "एआई-संचालित नागरिक सहायक",
    tagline: "जनरेटिव एआई के माध्यम से नागरिक सेवाओं और शिकायतों का सरलीकरण",
    tabChat: "एआई नागरिक साथी",
    tabServices: "सेवाएं खोजें",
    tabComplaints: "शिकायत दर्ज करें",
    chatWelcome: "नमस्ते! मैं आपका एआई नागरिक सहायक हूँ। मुझसे भारतीय सरकारी सेवाओं (जैसे आधार, पैन, वोटर आईडी, पासपोर्ट), आवश्यक दस्तावेजों की सूची, या शिकायत दर्ज करने के बारे में कुछ भी पूछें।",
    chatPlaceholder: "आधार अपडेट, पासपोर्ट आवश्यकताओं, आरटीआई के बारे में पूछें...",
    sendButton: "एआई से पूछें",
    searching: "खोज रहा है...",
    searchServicesPlaceholder: "सेवाएं खोजें (जैसे आधार, ड्राइविंग लाइसेंस)...",
    requiredDocs: "आवश्यक दस्तावेज:",
    completedDocs: "तैयार",
    missingDocs: "लंबित",
    checklistGuide: "आवेदन करने से पहले अपने दस्तावेजों की पुष्टि करें:",
    noServicesFound: "कोई सेवा नहीं मिली।",
    reportIssueTitle: "नई नागरिक शिकायत दर्ज करें",
    issueType: "शिकायत का प्रकार",
    issueTypePlaceholder: "शिकायत की श्रेणी चुनें",
    description: "विस्तृत विवरण",
    descriptionPlaceholder: "समस्या का विस्तार से विवरण दें (कम से कम 10 अक्षर)...",
    location: "स्थान / पता",
    locationPlaceholder: "सड़क का नाम, वार्ड, या लैंडमार्क दर्ज करें...",
    submitIssue: "शिकायत दर्ज करें",
    submitting: "दर्ज की जा रही है...",
    complaintListTitle: "पंजीकृत शिकायतें",
    noComplaints: "अभी तक कोई शिकायत दर्ज नहीं की गई है। शिकायत दर्ज करने के लिए ऊपर दिए गए फॉर्म का उपयोग करें।",
    complaintId: "शिकायत आईडी",
    status: "स्थिति",
    date: "दर्ज करने की तिथि",
    simulateProgress: "स्थिति बदलें",
    delete: "हटाएं",
    requiredFieldError: "यह फ़ील्ड आवश्यक है।",
    minCharError: "कम से कम 10 अक्षर होने चाहिए।",
    toastSuccess: "शिकायत सफलतापूर्वक दर्ज की गई!",
    toastError: "कृपया फॉर्म में त्रुटियों को ठीक करें।",
    apiErrorTitle: "आवश्यक कॉन्फ़िगरेशन",
    suggestionTitle: "अक्सर पूछे जाने वाले प्रश्न",
    suggest1: "आधार कार्ड पर पता कैसे अपडेट करें?",
    suggest2: "पैन कार्ड आवेदन के लिए क्या आवश्यक है?",
    suggest3: "सूचना का अधिकार (RTI) आवेदन कैसे दाखिल करें?",
  }
};

// Hardcoded Services
const servicesData: ServiceItem[] = [
  {
    id: "aadhaar",
    name: { en: "Aadhaar Card (Enrollment & Update)", hi: "आधार कार्ड (नामांकन और अपडेट)" },
    agency: { en: "Unique Identification Authority of India (UIDAI)", hi: "भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)" },
    description: {
      en: "A 12-digit unique identity number issued to residents of India. Essential for government subsidies, bank accounts, and mobile connections.",
      hi: "भारत के निवासियों को जारी की जाने वाली 12 अंकों की विशिष्ट पहचान संख्या। सरकारी सब्सिडी, बैंक खातों और मोबाइल कनेक्शन के लिए आवश्यक है।"
    },
    documents: [
      { en: "Proof of Identity (POI) (e.g. Passport, PAN Card, Voter ID, or Driving License)", hi: "पहचान का प्रमाण (POI) (जैसे पासपोर्ट, पैन कार्ड, वोटर आईडी, या ड्राइविंग लाइसेंस)" },
      { en: "Proof of Address (POA) (e.g. Utility Bill, Bank Statement, or Rent Agreement)", hi: "पते का प्रमाण (POA) (जैसे बिजली/पानी का बिल, बैंक विवरण, या किराया समझौता)" },
      { en: "Proof of Date of Birth (DoB) (e.g. Birth Certificate or SSLC/10th Marksheet)", hi: "जन्म तिथि का प्रमाण (DoB) (जैसे जन्म प्रमाणपत्र या 10वीं की मार्कशीट)" }
    ]
  },
  {
    id: "pan",
    name: { en: "PAN Card (Permanent Account Number)", hi: "पैन कार्ड (स्थायी खाता संख्या)" },
    agency: { en: "Income Tax Department, Govt of India", hi: "आयकर विभाग, भारत सरकार" },
    description: {
      en: "A 10-character alphanumeric identifier issued to all judicial entities. Mandatory for financial transactions, tax filing, and bank account setups.",
      hi: "सभी न्यायिक संस्थाओं को जारी किया जाने वाला 10-अक्षरों का अल्फ़ान्यूमेरिक पहचानकर्ता। वित्तीय लेनदेन, टैक्स फाइलिंग और बैंक खाता खोलने के लिए अनिवार्य।"
    },
    documents: [
      { en: "Aadhaar Card (linked with active mobile number for e-KYC)", hi: "आधार कार्ड (ई-केवाईसी के लिए सक्रिय मोबाइल नंबर से जुड़ा हुआ)" },
      { en: "Recent passport-sized color photograph (for physical cards)", hi: "हाल ही का पासपोर्ट आकार का रंगीन फोटो (भौतिक कार्ड के लिए)" },
      { en: "Proof of Identity & Address (if not using Aadhaar e-KYC)", hi: "पहचान और पते का प्रमाण (यदि आधार ई-केवाईसी का उपयोग नहीं कर रहे हैं)" }
    ]
  },
  {
    id: "ration",
    name: { en: "Ration Card (NFSA Support)", hi: "राशन कार्ड (खाद्य सुरक्षा)" },
    agency: { en: "State Food & Civil Supplies Department", hi: "राज्य खाद्य और नागरिक आपूर्ति विभाग" },
    description: {
      en: "Official document issued by state governments to households, enabling them to purchase subsidized food grains under the National Food Security Act (NFSA).",
      hi: "राज्य सरकारों द्वारा परिवारों को जारी किया जाने वाला आधिकारिक दस्तावेज, जो राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) के तहत रियायती खाद्यान्न खरीदने में सक्षम बनाता है।"
    },
    documents: [
      { en: "Aadhaar Cards of all family members", hi: "परिवार के सभी सदस्यों के आधार कार्ड" },
      { en: "Income Certificate of the family", hi: "परिवार का आय प्रमाण पत्र" },
      { en: "Electricity/Water Bill or Rent Agreement as proof of residence", hi: "निवास के प्रमाण के रूप में बिजली/पानी का बिल या किराया समझौता" },
      { en: "Passport-sized photograph of the Head of Family (usually female)", hi: "परिवार के मुखिया (आमतौर पर महिला) की पासपोर्ट आकार की तस्वीर" }
    ]
  },
  {
    id: "passport",
    name: { en: "Indian Passport Application", hi: "भारतीय पासपोर्ट आवेदन" },
    agency: { en: "Ministry of External Affairs, Govt of India", hi: "विदेश मंत्रालय, भारत सरकार" },
    description: {
      en: "Travel document issued to citizens for international travel. Serves as a standard proof of Indian citizenship and identity.",
      hi: "अंतरराष्ट्रीय यात्रा के लिए नागरिकों को जारी किया जाने वाला यात्रा दस्तावेज। भारतीय नागरिकता और पहचान के एक मानक प्रमाण के रूप में कार्य करता है।"
    },
    documents: [
      { en: "Proof of Date of Birth (Birth Certificate, School Leaving Certificate, or PAN)", hi: "जन्म तिथि का प्रमाण (जन्म प्रमाण पत्र, स्कूल छोड़ने का प्रमाण पत्र, या पैन)" },
      { en: "Proof of Address (Aadhaar, utility bills, active bank passbook, or income tax assessment order)", hi: "पते का प्रमाण (आधार, बिजली/पानी का बिल, सक्रिय बैंक पासबुक, या आयकर निर्धारण आदेश)" },
      { en: "Non-ECR proof (e.g. Matriculation/10th Pass Certificate or higher)", hi: "गैर-ईसीआर प्रमाण (जैसे 10वीं पास प्रमाणपत्र या उससे उच्च)" }
    ]
  },
  {
    id: "voter",
    name: { en: "Voter ID (EPIC Card)", hi: "वोटर आईडी (मतदाता पहचान पत्र)" },
    agency: { en: "Election Commission of India (ECI)", hi: "भारत निर्वाचन आयोग (ECI)" },
    description: {
      en: "Identity card issued to citizens aged 18 or above, enabling voting in municipal, state, and national elections, and serving as general photo ID.",
      hi: "18 वर्ष या उससे अधिक आयु के नागरिकों को जारी किया जाने वाला पहचान पत्र, जो स्थानीय, राज्य और राष्ट्रीय चुनावों में मतदान करने में सक्षम बनाता है।"
    },
    documents: [
      { en: "Proof of Age (Birth Certificate, 10th Marksheet, Aadhaar Card, or Passport)", hi: "आयु का प्रमाण (जन्म प्रमाण पत्र, 10वीं की मार्कशीट, आधार कार्ड, या पासपोर्ट)" },
      { en: "Proof of Ordinary Residence (Aadhaar, utility bills, or bank statement)", hi: "सामान्य निवास का प्रमाण (आधार, बिजली/पानी के बिल, या बैंक विवरण)" },
      { en: "One recent passport-sized color photograph", hi: "एक हालिया पासपोर्ट आकार का रंगीन फोटो" }
    ]
  },
  {
    id: "rti",
    name: { en: "RTI Filing (Right to Information)", hi: "आरटीआई फाइलिंग (सूचना का अधिकार)" },
    agency: { en: "Central/State Public Information Officers (CPIOs)", hi: "केंद्रीय/राज्य लोक सूचना अधिकारी (CPIO)" },
    description: {
      en: "Enables citizens to request details regarding public works, budgets, and government decisions from any public authority, fostering accountability.",
      hi: "नागरिकों को किसी भी सार्वजनिक प्राधिकरण से सार्वजनिक कार्यों, बजट और सरकारी निर्णयों के बारे में जानकारी मांगने में सक्षम बनाता है, जिससे पारदर्शिता बढ़ती है।"
    },
    documents: [
      { en: "RTI application form or a plain sheet of paper detailing the queries", hi: "आरटीआई आवेदन पत्र या एक सादा कागज जिसमें प्रश्नों का विवरण हो" },
      { en: "Nominal fee payment receipt (₹10 postal order, demand draft, or online payment)", hi: "नाममात्र शुल्क भुगतान रसीद (₹10 पोस्टल ऑर्डर, डिमांड ड्राफ्ट, या ऑनलाइन भुगतान)" },
      { en: "BPL Certificate (if claiming fee exemption)", hi: "बीपीएल प्रमाणपत्र (यदि शुल्क छूट का दावा कर रहे हैं)" }
    ]
  },
  {
    id: "birth",
    name: { en: "Birth Certificate Registration", hi: "जन्म प्रमाणपत्र पंजीकरण" },
    agency: { en: "Municipal Corporation / Gram Panchayat / Registrar of Births", hi: "नगर निगम / ग्राम पंचायत / जन्म रजिस्ट्रार" },
    description: {
      en: "Official document recording the birth of a child. Vital for school admissions, citizenship verification, passport applications, and voter registration.",
      hi: "बच्चे के जन्म को दर्ज करने वाला आधिकारिक दस्तावेज। स्कूल प्रवेश, नागरिकता सत्यापन, पासपोर्ट आवेदन और मतदाता पंजीकरण के लिए अत्यंत महत्वपूर्ण।"
    },
    documents: [
      { en: "Hospital Discharge Summary or institutional birth record", hi: "अस्पताल से छुट्टी का विवरण या संस्थागत जन्म रिकॉर्ड" },
      { en: "Identity & Address proofs of both parents (Aadhaar, Voter ID)", hi: "दोनों माता-पिता की पहचान और पते का प्रमाण (आधार, वोटर आईडी)" },
      { en: "Marriage certificate of parents (optional)", hi: "माता-पिता का विवाह प्रमाणपत्र (वैकल्पिक)" },
      { en: "Declaration Form signed by the informant/parents", hi: "सूचना देने वाले/माता-पिता द्वारा हस्ताक्षरित घोषणा पत्र" }
    ]
  },
  {
    id: "license",
    name: { en: "Driving License (DL)", hi: "ड्राइविंग लाइसेंस (DL)" },
    agency: { en: "Regional Transport Office (RTO) / State Transport Authority", hi: "क्षेत्रीय परिवहन कार्यालय (RTO) / राज्य परिवहन प्राधिकरण" },
    description: {
      en: "Official permit allowing individuals to drive motor vehicles on public roads in India. Requires obtaining a Learner's License first.",
      hi: "भारत में सार्वजनिक सड़कों पर मोटर वाहन चलाने की अनुमति देने वाला आधिकारिक परमिट। इसके लिए पहले लर्नर लाइसेंस प्राप्त करना आवश्यक है।"
    },
    documents: [
      { en: "Valid Learner's License (at least 30 days old and within 6 months)", hi: "वैध लर्नर लाइसेंस (कम से कम 30 दिन पुराना और 6 महीने के भीतर)" },
      { en: "Proof of Age & Address (Aadhaar Card, Passport, or Birth Certificate)", hi: "आयु और पते का प्रमाण (आधार कार्ड, पासपोर्ट, या जन्म प्रमाणपत्र)" },
      { en: "Form 1 (Self-declaration of physical fitness) and/or Form 1A (Medical Certificate for certain cases)", hi: "प्रपत्र 1 (शारीरिक फिटनेस की स्व-घोषणा) और/या प्रपत्र 1ए (चिकित्सा प्रमाणपत्र)" },
      { en: "Application fees and slot booking details", hi: "आवेदन शुल्क और स्लॉट बुकिंग का विवरण" }
    ]
  }
];

// Issue categories for report issue form
const issueCategories = {
  en: [
    { value: "waste", label: "Waste Management / Garbage Collection" },
    { value: "potholes", label: "Potholes & Road Damage" },
    { value: "streetlights", label: "Streetlight Malfunction" },
    { value: "water", label: "Water Leakage & Contaminated Supply" },
    { value: "sanitation", label: "Public Sanitation & Sewerage Blockage" },
    { value: "electric", label: "Frequent Power Cuts / Exposed Wiring" },
    { value: "other", label: "Other Civic Concerns" }
  ],
  hi: [
    { value: "waste", label: "कचरा प्रबंधन / कचरा उठाना" },
    { value: "potholes", label: "गड्ढे और सड़क की क्षति" },
    { value: "streetlights", label: "स्ट्रीटलाइट खराब होना" },
    { value: "water", label: "पानी का रिसाव और दूषित आपूर्ति" },
    { value: "sanitation", label: "सार्वजनिक स्वच्छता और सीवरेज ब्लॉकेज" },
    { value: "electric", label: "बार-बार बिजली कटौती / खुले तार" },
    { value: "other", label: "अन्य नागरिक समस्याएं" }
  ]
};

// Simple Markdown Renderer for Bullet Lists, Numbered Lists, and Bold Text
const renderMarkdown = (text: string) => {
  if (!text) return null;

  const lines = text.split("\n");
  const result: React.ReactNode[] = [];
  let currentList: React.ReactNode[] = [];
  let listType: "ul" | "ol" | null = null;
  let listKey = 0;

  const parseInline = (lineText: string) => {
    // Regex matching **bold text**
    const parts = lineText.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-extrabold text-brand-saffron-100">{part}</strong>;
      }
      return part;
    });
  };

  const flushList = () => {
    if (currentList.length > 0) {
      const key = `list-${listKey++}`;
      if (listType === "ul") {
        result.push(
          <ul key={key} className="list-disc pl-5 my-1.5 space-y-1 text-slate-300">
            {currentList}
          </ul>
        );
      } else if (listType === "ol") {
        result.push(
          <ol key={key} className="list-decimal pl-5 my-1.5 space-y-1 text-slate-300">
            {currentList}
          </ol>
        );
      }
      currentList = [];
      listType = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    const bulletMatch = line.match(/^(\s*)[*\-•]\s+(.*)$/);
    const numberMatch = line.match(/^(\s*)\d+\.\s+(.*)$/);

    if (bulletMatch) {
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      currentList.push(
        <li key={`li-${i}`} className="text-xs sm:text-sm">
          {parseInline(bulletMatch[2])}
        </li>
      );
    } else if (numberMatch) {
      if (listType !== "ol") {
        flushList();
        listType = "ol";
      }
      currentList.push(
        <li key={`li-${i}`} className="text-xs sm:text-sm">
          {parseInline(numberMatch[2])}
        </li>
      );
    } else {
      flushList();
      if (trimmed === "") {
        result.push(<div key={`spacer-${i}`} className="h-2" />);
      } else {
        result.push(
          <p key={`p-${i}`} className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-1">
            {parseInline(line)}
          </p>
        );
      }
    }
  }
  flushList();

  return result;
};

export default function Home() {
  // App states
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [activeTab, setActiveTab] = useState<"chat" | "services" | "complaints">("chat");

  // Chat states
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<{ type: string; message: string } | null>(null);

  // Services states
  const [searchQuery, setSearchQuery] = useState("");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [expandedService, setExpandedService] = useState<string | null>("aadhaar");

  // Complaints states
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [formType, setFormType] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formLoc, setFormLoc] = useState("");
  const [formTouched, setFormTouched] = useState({ type: false, desc: false, loc: false });
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // References
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load complaints and doc checklists from localStorage on mount (hydration safe)
  useEffect(() => {
    const storedComplaints = localStorage.getItem("sb_complaints");
    if (storedComplaints) {
      try { setComplaints(JSON.parse(storedComplaints)); } catch (e) { console.error(e); }
    }

    const storedDocs = localStorage.getItem("sb_checked_docs");
    if (storedDocs) {
      try { setCheckedDocs(JSON.parse(storedDocs)); } catch (e) { console.error(e); }
    }
  }, []);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  // Handle toast timeout
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // UI Localized Strings Helper
  const t = translations[language];

  // Language toggle
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  // Chat: Send Message
  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim() || chatLoading) return;

    const newUserMessage: Message = { role: "user", content: textToSend };
    const updatedMessages = [...chatMessages, newUserMessage];

    setChatMessages(updatedMessages);
    if (!customText) setChatInput("");
    setChatLoading(true);
    setChatError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          language: language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error === "API_KEY_MISSING") {
          setChatError({ type: "CONFIG", message: data.message });
        } else {
          throw new Error(data.message || "Request failed");
        }
        return;
      }

      setChatMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err: unknown) {
      console.error("Chat client error:", err);
      setChatError({
        type: "GENERIC",
        message: language === "hi"
          ? "एआई सहायक से जुड़ने में विफल। कृपया अपना इंटरनेट या एपीआई कुंजी जांचें।"
          : "Failed to connect to the AI assistant. Please check your internet connection or API setup."
      });
    } finally {
      setChatLoading(false);
    }
  };

  // Services: Toggle document checkbox
  const toggleDocCheckbox = (serviceId: string, index: number) => {
    const key = `${serviceId}_${index}`;
    const newChecked = { ...checkedDocs, [key]: !checkedDocs[key] };
    setCheckedDocs(newChecked);
    localStorage.setItem("sb_checked_docs", JSON.stringify(newChecked));
  };

  // Services: Search filter
  const filteredServices = servicesData.filter((srv) => {
    const query = searchQuery.toLowerCase();
    return (
      srv.name.en.toLowerCase().includes(query) ||
      srv.name.hi.includes(query) ||
      srv.description.en.toLowerCase().includes(query) ||
      srv.description.hi.includes(query)
    );
  });

  // Complaints: Submit form
  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormTouched({ type: true, desc: true, loc: true });

    // Custom Validation
    if (!formType || formDesc.length < 10 || !formLoc.trim()) {
      setToast({ message: t.toastError, type: "error" });
      return;
    }

    const randomHex = Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase();
    const newId = `SB-CIVIC-2206-${randomHex}`;

    const newComplaint: Complaint = {
      id: newId,
      type: formType,
      description: formDesc,
      location: formLoc,
      date: new Date().toLocaleDateString(language === "hi" ? "hi-IN" : "en-US", {
        year: "numeric", month: "short", day: "numeric"
      }),
      status: "Pending"
    };

    const updatedComplaints = [newComplaint, ...complaints];
    setComplaints(updatedComplaints);
    localStorage.setItem("sb_complaints", JSON.stringify(updatedComplaints));

    // Reset Form
    setFormType("");
    setFormDesc("");
    setFormLoc("");
    setFormTouched({ type: false, desc: false, loc: false });
    setToast({ message: t.toastSuccess, type: "success" });
  };

  // Complaints: Cycle status (Transition Pending -> In Progress -> Resolved)
  const handleCycleStatus = (id: string) => {
    const updated = complaints.map((c) => {
      if (c.id === id) {
        let nextStatus: "Pending" | "In Progress" | "Resolved" = "Pending";
        if (c.status === "Pending") nextStatus = "In Progress";
        else if (c.status === "In Progress") nextStatus = "Resolved";
        return { ...c, status: nextStatus };
      }
      return c;
    });
    setComplaints(updated);
    localStorage.setItem("sb_complaints", JSON.stringify(updated));
  };

  // Complaints: Delete
  const handleDeleteComplaint = (id: string) => {
    const updated = complaints.filter((c) => c.id !== id);
    setComplaints(updated);
    localStorage.setItem("sb_complaints", JSON.stringify(updated));
  };

  // Validation Helpers
  const isTypeInvalid = formTouched.type && !formType;
  const isDescInvalid = formTouched.desc && formDesc.length < 10;
  const isLocInvalid = formTouched.loc && !formLoc.trim();

  return (
    <div className="min-h-screen bg-[#060818] text-slate-100 flex flex-col antialiased">
      {/* Header Banner */}
      <header className="border-b border-white/[0.06] bg-[#0b0d26]/80 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-saffron-500 via-white to-brand-green-500 flex items-center justify-center shadow-lg shadow-brand-saffron-500/10">
              <Sparkles className="h-5 w-5 text-brand-blue-800" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-brand-saffron-500 via-slate-100 to-brand-green-500 bg-clip-text text-transparent">
                  {t.title}
                </h1>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest bg-brand-blue-500/20 text-brand-blue-100 border border-brand-blue-500/30 px-1.5 py-0.5 rounded">
                  GenAI Beta
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status indicators */}
            <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-slate-400 bg-slate-900/40 border border-white/[0.05] px-3 py-1.5 rounded-lg">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>AI Gateway: Active</span>
              </div>
              <div className="h-3 w-px bg-white/10"></div>
              <span>DPI Connected</span>
            </div>

            {/* Language Selector */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-saffron-500/10 hover:bg-brand-saffron-500/20 text-brand-saffron-100 border border-brand-saffron-500/20 hover:border-brand-saffron-500/30 transition-all font-semibold text-sm"
              aria-label="Switch language"
            >
              <Languages className="h-4 w-4" />
              <span>{language === "en" ? "हिन्दी" : "English"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 flex flex-col gap-6">
        
        {/* Banner Intro */}
        <div className="rounded-2xl bg-gradient-to-r from-[#121636] to-[#0a0d24] border border-white/[0.05] p-5 sm:p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 bg-brand-saffron-500/5 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 h-40 w-40 bg-brand-green-500/5 blur-3xl rounded-full"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-saffron-500">
                Digital Public Infrastructure Companion
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-100 tracking-tight mt-1">
                {language === "en" ? "Empowering Citizens with Intelligent Assistance" : "नागरिकों को बुद्धिमान सहायता से सशक्त बनाना"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                {t.tagline}
              </p>
            </div>
            
            {/* Quick stats / overview of complaints */}
            <div className="flex gap-4 self-start sm:self-center">
              <div className="bg-slate-900/50 border border-white/[0.05] rounded-xl px-4 py-2 text-center min-w-[70px]">
                <div className="text-xs font-bold text-slate-400">
                  {language === "en" ? "Complaints" : "शिकायतें"}
                </div>
                <div className="text-lg font-black text-brand-saffron-500">{complaints.length}</div>
              </div>
              <div className="bg-slate-900/50 border border-white/[0.05] rounded-xl px-4 py-2 text-center min-w-[70px]">
                <div className="text-xs font-bold text-slate-400">
                  {language === "en" ? "Resolved" : "समाधान"}
                </div>
                <div className="text-lg font-black text-brand-green-500">
                  {complaints.filter(c => c.status === "Resolved").length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls (Mobile Friendly Nav) */}
        <div className="flex bg-[#0f1230] p-1 rounded-xl border border-white/[0.05]">
          <button
            onClick={() => setActiveTab("chat")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
              activeTab === "chat"
                ? "bg-brand-saffron-500 text-white shadow-lg shadow-brand-saffron-500/10"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
            }`}
          >
            <MessageSquare className="h-4.5 w-4.5" />
            <span>{t.tabChat}</span>
          </button>
          
          <button
            onClick={() => setActiveTab("services")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
              activeTab === "services"
                ? "bg-brand-saffron-500 text-white shadow-lg shadow-brand-saffron-500/10"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
            }`}
          >
            <Search className="h-4.5 w-4.5" />
            <span>{t.tabServices}</span>
          </button>
          
          <button
            onClick={() => setActiveTab("complaints")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all relative ${
              activeTab === "complaints"
                ? "bg-brand-saffron-500 text-white shadow-lg shadow-brand-saffron-500/10"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
            }`}
          >
            <AlertCircle className="h-4.5 w-4.5" />
            <span>{t.tabComplaints}</span>
            {complaints.length > 0 && activeTab !== "complaints" && (
              <span className="absolute top-2 right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-saffron-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-saffron-500"></span>
              </span>
            )}
          </button>
        </div>

        {/* Dynamic Panels */}
        <div className="flex-1 min-h-[450px] flex flex-col">
          
          {/* TAB 1: AI CHAT COMPANION */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col bg-[#0b0e27] border border-white/[0.05] rounded-2xl overflow-hidden shadow-xl">
              {/* API Configuration Alert Warning */}
              {chatError?.type === "CONFIG" && (
                <div className="bg-amber-950/80 border-b border-amber-500/30 p-4 text-sm text-amber-200 flex items-start gap-3">
                  <ShieldAlert className="h-5 w-5 text-brand-saffron-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-extrabold text-brand-saffron-100 mb-1">{t.apiErrorTitle}</h4>
                    <p className="text-xs text-amber-300/90 leading-relaxed mb-2">{chatError.message}</p>
                    <code className="block bg-slate-950/90 text-slate-300 p-2 rounded text-xs select-all border border-white/5 font-mono">
                      GEMINI_API_KEY=your_key_here
                    </code>
                  </div>
                </div>
              )}

              {/* Message Feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[500px] min-h-[300px]">
                {/* AI Welcome Message */}
                <div className="flex items-start gap-3 max-w-[85%]">
                  <div className="h-8 w-8 rounded-lg bg-brand-saffron-500/20 text-brand-saffron-500 flex items-center justify-center shrink-0 border border-brand-saffron-500/30">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                  <div className="bg-[#141838] border border-white/[0.05] text-slate-100 rounded-2xl rounded-tl-none p-3.5 text-sm shadow-md leading-relaxed">
                    {t.chatWelcome}
                  </div>
                </div>

                {/* Conversational Feed */}
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 max-w-[85%] ${
                      msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${
                        msg.role === "user"
                          ? "bg-brand-green-500/20 text-brand-green-500 border-brand-green-500/30"
                          : "bg-brand-saffron-500/20 text-brand-saffron-500 border-brand-saffron-500/30"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <Navigation className="h-4 w-4 rotate-45" />
                      ) : (
                        <Sparkles className="h-4.5 w-4.5" />
                      )}
                    </div>
                    <div
                      className={`text-sm rounded-2xl p-3.5 shadow-md leading-relaxed ${
                        msg.role === "user"
                          ? "bg-brand-green-600/90 text-white rounded-tr-none font-medium whitespace-pre-wrap"
                          : "bg-[#141838] border border-white/[0.05] text-slate-100 rounded-tl-none markdown space-y-1.5"
                      }`}
                    >
                      {msg.role === "user" ? msg.content : renderMarkdown(msg.content)}
                    </div>
                  </div>
                ))}

                {/* Thinking loader */}
                {chatLoading && (
                  <div className="flex items-start gap-3 max-w-[85%]">
                    <div className="h-8 w-8 rounded-lg bg-brand-saffron-500/20 text-brand-saffron-500 flex items-center justify-center shrink-0 border border-brand-saffron-500/30">
                      <Sparkles className="h-4.5 w-4.5" />
                    </div>
                    <div className="bg-[#141838] border border-white/[0.05] text-slate-400 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5 shadow-md">
                      <span className="h-2 w-2 rounded-full bg-brand-saffron-500 dot-1"></span>
                      <span className="h-2 w-2 rounded-full bg-slate-400 dot-2"></span>
                      <span className="h-2 w-2 rounded-full bg-brand-green-500 dot-3"></span>
                    </div>
                  </div>
                )}

                {/* Generic Chat Error Banner */}
                {chatError && chatError.type !== "CONFIG" && (
                  <div className="bg-rose-950/40 border border-rose-500/20 text-rose-300 rounded-xl p-3 text-xs flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-rose-400 shrink-0" />
                    <span>{chatError.message}</span>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Suggestions Panel */}
              {chatMessages.length === 0 && (
                <div className="border-t border-white/[0.04] bg-[#080a1e] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1">
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{t.suggestionTitle}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleSendMessage(t.suggest1)}
                      className="text-xs text-left bg-slate-900 hover:bg-slate-800 border border-white/[0.05] px-3.5 py-2 rounded-lg text-slate-300 hover:text-slate-100 transition-colors"
                    >
                      {t.suggest1}
                    </button>
                    <button
                      onClick={() => handleSendMessage(t.suggest2)}
                      className="text-xs text-left bg-slate-900 hover:bg-slate-800 border border-white/[0.05] px-3.5 py-2 rounded-lg text-slate-300 hover:text-slate-100 transition-colors"
                    >
                      {t.suggest2}
                    </button>
                    <button
                      onClick={() => handleSendMessage(t.suggest3)}
                      className="text-xs text-left bg-slate-900 hover:bg-slate-800 border border-white/[0.05] px-3.5 py-2 rounded-lg text-slate-300 hover:text-slate-100 transition-colors"
                    >
                      {t.suggest3}
                    </button>
                  </div>
                </div>
              )}

              {/* Chat Input Area */}
              <div className="border-t border-white/[0.05] p-3 bg-[#0d0f28] flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder={t.chatPlaceholder}
                  className="flex-1 bg-slate-950/80 border border-white/[0.08] focus:border-brand-saffron-500/50 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all"
                  disabled={chatLoading}
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={chatLoading || !chatInput.trim()}
                  className="px-5 rounded-xl bg-brand-saffron-500 hover:bg-brand-saffron-600 disabled:bg-slate-800 text-white font-bold text-sm transition-all shadow-md shadow-brand-saffron-500/10 flex items-center justify-center gap-1.5"
                >
                  <Navigation className="h-4 w-4 rotate-45" />
                  <span className="hidden sm:inline">{t.sendButton}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: FIND A SERVICE PANEL */}
          {activeTab === "services" && (
            <div className="flex-1 flex flex-col gap-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchServicesPlaceholder}
                  className="w-full bg-[#0b0e27] border border-white/[0.05] focus:border-brand-saffron-500/50 rounded-2xl pl-10.5 pr-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all shadow-lg"
                />
              </div>

              {/* Services List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredServices.length > 0 ? (
                  filteredServices.map((service) => {
                    const isExpanded = expandedService === service.id;
                    return (
                      <div
                        key={service.id}
                        className={`rounded-2xl border transition-all overflow-hidden ${
                          isExpanded
                            ? "bg-[#0f1230] border-brand-saffron-500/30 shadow-xl"
                            : "bg-[#0b0e27]/90 border-white/[0.04] hover:border-white/[0.1] hover:bg-[#0f1230]/40"
                        }`}
                      >
                        {/* Header trigger */}
                        <button
                          onClick={() => setExpandedService(isExpanded ? null : service.id)}
                          className="w-full text-left p-4.5 flex items-start justify-between gap-3 focus:outline-none"
                        >
                          <div className="flex-1">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                              {service.agency[language]}
                            </span>
                            <h3 className="font-extrabold text-sm sm:text-base text-slate-200 mt-1.5">
                              {service.name[language]}
                            </h3>
                          </div>
                          <div className="mt-1 h-6 w-6 rounded-md bg-white/[0.04] flex items-center justify-center text-slate-400 shrink-0">
                            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </div>
                        </button>

                        {/* Expandable Body */}
                        {isExpanded && (
                          <div className="px-4.5 pb-4.5 pt-1 border-t border-white/[0.04] bg-[#0c0f2b]/50 space-y-4">
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {service.description[language]}
                            </p>

                            {/* Document Checklist */}
                            <div>
                              <h4 className="text-xs font-black uppercase tracking-wider text-brand-saffron-500 mb-2 flex items-center gap-1">
                                <FileCheck className="h-3.5 w-3.5" />
                                <span>{t.checklistGuide}</span>
                              </h4>
                              <ul className="space-y-2 bg-[#080a1e]/80 p-3 rounded-xl border border-white/5">
                                {service.documents.map((doc, idx) => {
                                  const isChecked = !!checkedDocs[`${service.id}_${idx}`];
                                  return (
                                    <li
                                      key={idx}
                                      onClick={() => toggleDocCheckbox(service.id, idx)}
                                      className="flex items-start gap-2.5 cursor-pointer select-none py-1 group"
                                    >
                                      <div
                                        className={`h-4.5 w-4.5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-all ${
                                          isChecked
                                            ? "bg-brand-green-500 border-brand-green-500 text-white"
                                            : "border-white/20 group-hover:border-white/40"
                                        }`}
                                      >
                                        {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                                      </div>
                                      <span
                                        className={`text-xs leading-normal transition-all ${
                                          isChecked
                                            ? "text-slate-400 line-through"
                                            : "text-slate-200"
                                        }`}
                                      >
                                        {doc[language]}
                                      </span>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="col-span-full bg-[#0b0e27] border border-white/[0.05] rounded-2xl p-8 text-center text-slate-500 text-sm flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="h-8 w-8 text-slate-600" />
                    <span>{t.noServicesFound}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: REPORT AN ISSUE FORM */}
          {activeTab === "complaints" && (
            <div className="flex-1 flex flex-col gap-6">
              
              {/* Form Block */}
              <div className="bg-[#0b0e27] border border-white/[0.05] rounded-2xl p-5 sm:p-6 shadow-xl">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-200 mb-4 flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-brand-saffron-500" />
                  <span>{t.reportIssueTitle}</span>
                </h3>

                <form onSubmit={handleComplaintSubmit} className="space-y-4" noValidate>
                  {/* Category Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="issue-type" className="text-xs font-bold text-slate-400">
                      {t.issueType} <span className="text-brand-saffron-500">*</span>
                    </label>
                    <select
                      id="issue-type"
                      value={formType}
                      onChange={(e) => setFormType(e.target.value)}
                      onBlur={() => setFormTouched((prev) => ({ ...prev, type: true }))}
                      required
                      className={`bg-slate-950/80 border rounded-xl px-3.5 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all ${
                        isTypeInvalid ? "border-rose-500" : "border-white/[0.08] focus:border-brand-saffron-500/50"
                      }`}
                    >
                      <option value="" disabled>{t.issueTypePlaceholder}</option>
                      {issueCategories[language].map((cat) => (
                        <option key={cat.value} value={cat.label} className="bg-[#0b0e27]">
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    {isTypeInvalid && (
                      <span className="text-[10px] text-rose-400 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="h-3 w-3" />
                        <span>{t.requiredFieldError}</span>
                      </span>
                    )}
                  </div>

                  {/* Description Textarea */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="description" className="text-xs font-bold text-slate-400 flex justify-between">
                      <span>{t.description} <span className="text-brand-saffron-500">*</span></span>
                      <span className={`text-[10px] ${formDesc.length < 10 ? "text-slate-500" : "text-brand-green-500"}`}>
                        {formDesc.length} / 10 min
                      </span>
                    </label>
                    <textarea
                      id="description"
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      onBlur={() => setFormTouched((prev) => ({ ...prev, desc: true }))}
                      required
                      minLength={10}
                      rows={3}
                      placeholder={t.descriptionPlaceholder}
                      className={`bg-slate-950/80 border rounded-xl px-3.5 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all ${
                        isDescInvalid ? "border-rose-500" : "border-white/[0.08] focus:border-brand-saffron-500/50"
                      }`}
                    ></textarea>
                    {isDescInvalid && (
                      <span className="text-[10px] text-rose-400 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="h-3 w-3" />
                        <span>{formDesc.length === 0 ? t.requiredFieldError : t.minCharError}</span>
                      </span>
                    )}
                  </div>

                  {/* Location Address */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="location" className="text-xs font-bold text-slate-400">
                      {t.location} <span className="text-brand-saffron-500">*</span>
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={formLoc}
                      onChange={(e) => setFormLoc(e.target.value)}
                      onBlur={() => setFormTouched((prev) => ({ ...prev, loc: true }))}
                      required
                      placeholder={t.locationPlaceholder}
                      className={`bg-slate-950/80 border rounded-xl px-3.5 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all ${
                        isLocInvalid ? "border-rose-500" : "border-white/[0.08] focus:border-brand-saffron-500/50"
                      }`}
                    />
                    {isLocInvalid && (
                      <span className="text-[10px] text-rose-400 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="h-3 w-3" />
                        <span>{t.requiredFieldError}</span>
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-brand-green-500 hover:bg-brand-green-600 text-white font-bold text-sm transition-all shadow-md shadow-brand-green-500/10 flex items-center justify-center gap-1.5 mt-2"
                  >
                    <PlusCircle className="h-4.5 w-4.5" />
                    <span>{t.submitIssue}</span>
                  </button>
                </form>
              </div>

              {/* Complaints List Panel */}
              <div className="bg-[#0b0e27] border border-white/[0.05] rounded-2xl p-5 sm:p-6 shadow-xl flex-1">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-200 mb-4 flex items-center gap-2 border-b border-white/[0.04] pb-3">
                  <FileText className="h-5 w-5 text-brand-green-500" />
                  <span>{t.complaintListTitle}</span>
                  {complaints.length > 0 && (
                    <span className="ml-auto text-xs bg-slate-900 px-2 py-0.5 rounded-md text-slate-400 border border-white/5">
                      {complaints.length} Total
                    </span>
                  )}
                </h3>

                <div className="space-y-4">
                  {complaints.length > 0 ? (
                    complaints.map((c) => (
                      <div
                        key={c.id}
                        className="bg-slate-900/40 border border-white/[0.04] rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden"
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-saffron-500 to-brand-green-500"></div>
                        
                        {/* Complaint Card Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 tracking-wider">
                              {t.complaintId}: <strong className="text-slate-300">{c.id}</strong>
                            </span>
                            <h4 className="font-extrabold text-sm text-slate-200 mt-0.5">
                              {c.type}
                            </h4>
                          </div>

                          {/* Status Badge */}
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                                c.status === "Pending"
                                  ? "bg-brand-saffron-500/10 border-brand-saffron-500/20 text-brand-saffron-500"
                                  : c.status === "In Progress"
                                  ? "bg-brand-blue-500/15 border-brand-blue-500/30 text-indigo-400"
                                  : "bg-emerald-500/10 border-emerald-500/20 text-brand-green-500"
                              }`}
                            >
                              {c.status === "Pending" && (language === "hi" ? "लंबित" : "Pending")}
                              {c.status === "In Progress" && (language === "hi" ? "प्रगति पर" : "In Progress")}
                              {c.status === "Resolved" && (language === "hi" ? "समाधान" : "Resolved")}
                            </span>

                            {/* Cycle Status Button */}
                            <button
                              onClick={() => handleCycleStatus(c.id)}
                              title={t.simulateProgress}
                              className="p-1 rounded bg-slate-950 border border-white/5 text-slate-400 hover:text-slate-200 transition-colors shadow-inner"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                            </button>
                            
                            {/* Delete Button */}
                            <button
                              onClick={() => handleDeleteComplaint(c.id)}
                              title={t.delete}
                              className="p-1 rounded bg-slate-950 border border-white/5 text-rose-400 hover:text-rose-300 transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Description & Location */}
                        <div className="space-y-1.5 text-xs text-slate-300">
                          <p className="leading-relaxed bg-slate-950/20 p-2.5 rounded-lg border border-white/[0.02]">
                            {c.description}
                          </p>
                          <div className="flex items-center gap-1.5 text-slate-400 px-1 pt-0.5">
                            <Navigation className="h-3.5 w-3.5 rotate-45 shrink-0 text-brand-green-500" />
                            <span>{c.location}</span>
                          </div>
                        </div>

                        {/* Date filed */}
                        <div className="text-[10px] text-slate-500 text-right italic flex items-center justify-end gap-1 px-1">
                          <Clock className="h-3 w-3" />
                          <span>{t.date}: {c.date}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-slate-500 text-sm flex flex-col items-center justify-center gap-2">
                      <AlertCircle className="h-8 w-8 text-slate-700" />
                      <p>{t.noComplaints}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Global Toast Notifications */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[999] animate-fadeIn">
          <div
            className={`flex items-center gap-2.5 px-4.5 py-3.5 rounded-xl shadow-2xl border text-sm font-semibold ${
              toast.type === "success"
                ? "bg-emerald-950 border-emerald-500/30 text-emerald-200"
                : "bg-rose-950 border-rose-500/30 text-rose-200"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/[0.04] bg-[#07091d] py-4 mt-8 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 {language === "hi" ? "स्मार्ट भारत नागरिक पोर्टल" : "Smart Bharat Civic Portal"}.</span>
          <span className="font-semibold text-slate-400 flex items-center gap-1">
            {language === "hi" ? "आत्मनिर्भर भारत" : "Atmanirbhar Bharat"}
            <span className="h-2 w-2 rounded-full bg-brand-saffron-500"></span>
            <span className="h-2 w-2 rounded-full bg-white"></span>
            <span className="h-2 w-2 rounded-full bg-brand-green-500"></span>
          </span>
        </div>
      </footer>
    </div>
  );
}
