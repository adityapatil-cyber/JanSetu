import { LanguageCode } from '../types/jansetu';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  bcp47: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', bcp47: 'en-IN' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', bcp47: 'hi-IN' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', bcp47: 'mr-IN' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', bcp47: 'bn-IN' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', bcp47: 'ta-IN' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', bcp47: 'te-IN' },
];

export interface UILabels {
  navOverview: string;
  navFinder: string;
  navDirectory: string;
  navCompliances: string;
  navStates: string;
  navBookmarks: string;
  navSync: string;
  navAdvisorCta: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  myStateLabel: string;
  languageLabel: string;
  voiceModeLabel: string;
  voiceFree: string;
  voiceHD: string;
  listenBtn: string;
  stopBtn: string;
  bookmarkSave: string;
  bookmarkSaved: string;
  viewGuide: string;
  officialSource: string;
  kpiTotalRecords: string;
  kpiStatesCovered: string;
  kpiCompliances: string;
  kpiSavedPlans: string;
  chartSectorTitle: string;
  chartSplitTitle: string;
  directoryTitle: string;
  directorySubtitle: string;
  searchPlaceholder: string;
  filterAll: string;
  filterCentral: string;
  filterState: string;
  filterPolicies: string;
  filterCompliances: string;
  statesTitle: string;
  statesSubtitle: string;
  bookmarksTitle: string;
  bookmarksSubtitle: string;
  bookmarksEmpty: string;
  syncTitle: string;
  syncSubtitle: string;
  syncRunBtn: string;
  advisorTitle: string;
  advisorSubtitle: string;
  advisorPlaceholder: string;
  advisorSend: string;
  eligibilityTitle: string;
  checklistTitle: string;
  documentsTitle: string;
  backToDirectory: string;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UILabels> = {
  en: {
    navOverview: 'Home',
    navFinder: 'Finder',
    navDirectory: 'Directory',
    navCompliances: 'Compliances',
    navStates: '36 States',
    navBookmarks: 'Wallet',
    navSync: 'Live Sync',
    navAdvisorCta: 'Ask AI Advisor',
    heroEyebrow: 'Central + All 28 States & 8 Union Territories · Official .gov.in Index',
    heroTitle: 'Every Official Indian Scheme, Policy & Compliance in One Place.',
    heroSubtitle:
      'Navigate verified Central ministries and your home state benefits, check eligibility step by step, listen in 6 Indian languages, and consult an official-source AI advisor.',
    heroPrimaryCta: 'Browse Schemes & Compliances',
    heroSecondaryCta: 'Ask JanSetu AI',
    myStateLabel: 'My State / UT',
    languageLabel: 'Language',
    voiceModeLabel: 'Voice Engine',
    voiceFree: 'Browser Speech (Free)',
    voiceHD: 'HD Neural Voice',
    listenBtn: 'Listen',
    stopBtn: 'Stop Audio',
    bookmarkSave: 'Save Bookmark',
    bookmarkSaved: 'Bookmarked',
    viewGuide: 'Open Guide',
    officialSource: 'Official Portal',
    kpiTotalRecords: 'Verified Records',
    kpiStatesCovered: 'States & UTs Indexed',
    kpiCompliances: 'Statutory Compliances',
    kpiSavedPlans: 'Saved Action Plans',
    chartSectorTitle: 'Schemes & Compliances by Sector',
    chartSplitTitle: 'Coverage Distribution Across India',
    directoryTitle: 'Schemes, Policies & Compliances Directory',
    directorySubtitle: 'Filter across Central Ministries, State/UT programs, National Policies, and statutory filings.',
    searchPlaceholder: 'Search PM-KISAN, GST, scholarship, solar, health, or state name...',
    filterAll: 'All Records',
    filterCentral: 'Central Schemes',
    filterState: 'State Schemes',
    filterPolicies: 'Policies',
    filterCompliances: 'Compliances',
    statesTitle: 'All 28 States & 8 Union Territories Explorer',
    statesSubtitle: 'Select your State or Union Territory of belonging to unlock official regional portals, helplines, and state-specific programs.',
    bookmarksTitle: 'Saved Schemes & Next-Step Tracker',
    bookmarksSubtitle: 'Resume your bookmarked schemes, track document readiness, and export your personal checklist.',
    bookmarksEmpty: 'You have not bookmarked any schemes or compliances yet. Explore the Directory or your State page to build your personal action plan.',
    syncTitle: 'Live Official Portal Sync & Freshness Monitor',
    syncSubtitle: 'Verify live HTTP availability and freshness across official Central and State .gov.in citizen portals.',
    syncRunBtn: 'Run Live Sync Check',
    advisorTitle: 'JanSetu AI Civic Advisor',
    advisorSubtitle: 'Grounded exclusively in official Indian government portals (.gov.in, .nic.in, india.gov.in, myscheme.gov.in, rbi.org.in).',
    advisorPlaceholder: 'Ask about eligibility, documents, GST/ITR deadlines, or schemes in your state...',
    advisorSend: 'Ask Advisor',
    eligibilityTitle: 'Interactive Eligibility Check',
    checklistTitle: 'Action & Document Checklist',
    documentsTitle: 'Required Official Documents',
    backToDirectory: 'Back to Directory',
  },
  hi: {
    navOverview: 'होम',
    navFinder: 'योजना खोज',
    navDirectory: 'निर्देशिका',
    navCompliances: 'कर व नियम',
    navStates: '36 राज्य',
    navBookmarks: 'बटुआ',
    navSync: 'लाइव सिंक',
    navAdvisorCta: 'AI सलाहकार',
    heroEyebrow: 'केंद्र + सभी 28 राज्य और 8 केंद्र शासित प्रदेश · आधिकारिक .gov.in डेटा',
    heroTitle: 'भारत की सभी आधिकारिक सरकारी योजनाएं, नीतियां और अनुपालन एक मंच पर।',
    heroSubtitle:
      'केंद्रीय मंत्रालयों और अपने राज्य की योजनाओं को खोजें, पात्रता जांचें, 6 भारतीय भाषाओं में सुनें और आधिकारिक स्रोतों पर आधारित AI सलाहकार से मार्गदर्शन प्राप्त करें।',
    heroPrimaryCta: 'योजनाएं और नियम देखें',
    heroSecondaryCta: 'जनसेतु AI से पूछें',
    myStateLabel: 'मेरा राज्य / UT',
    languageLabel: 'भाषा चुनें',
    voiceModeLabel: 'आवाज़ विकल्प',
    voiceFree: 'ब्राउज़र वाणी (निःशुल्क)',
    voiceHD: 'HD न्यूरल आवाज़',
    listenBtn: 'सुनें',
    stopBtn: 'रोकें',
    bookmarkSave: 'सहेजें',
    bookmarkSaved: 'सहेजा गया',
    viewGuide: 'पूरी जानकारी',
    officialSource: 'आधिकारिक पोर्टल',
    kpiTotalRecords: 'सत्यापित अभिलेख',
    kpiStatesCovered: 'राज्य और UT शामिल',
    kpiCompliances: 'वैधानिक अनुपालन',
    kpiSavedPlans: 'सहेजी गई कार्ययोजनाएं',
    chartSectorTitle: 'क्षेत्र के अनुसार योजनाएं और अनुपालन',
    chartSplitTitle: 'केंद्र और राज्य कवरेज वितरण',
    directoryTitle: 'योजना, नीति और अनुपालन निर्देशिका',
    directorySubtitle: 'केंद्रीय मंत्रालयों, राज्य योजनाओं, राष्ट्रीय नीतियों और कर/कानूनी अनुपालन के अनुसार फ़िल्टर करें।',
    searchPlaceholder: 'पीएम-किसान, जीएसटी, छात्रवृत्ति, सोलर या राज्य खोजें...',
    filterAll: 'सभी अभिलेख',
    filterCentral: 'केंद्रीय योजनाएं',
    filterState: 'राज्य योजनाएं',
    filterPolicies: 'राष्ट्रीय नीतियां',
    filterCompliances: 'अनुपालन एवं कर',
    statesTitle: 'सभी 28 राज्य और 8 केंद्र शासित प्रदेश',
    statesSubtitle: 'आधिकारिक पोर्टल, हेल्पलाइन और राज्य-विशिष्ट लाभ देखने के लिए अपना राज्य चुनें।',
    bookmarksTitle: 'सहेजी गई योजनाएं और अगले कदम',
    bookmarksSubtitle: 'अपनी सहेजी गई योजनाओं की चेकलिस्ट और दस्तावेज़ तैयारी की स्थिति देखें।',
    bookmarksEmpty: 'आपने अभी तक कोई योजना सहेजी नहीं है। अपनी कार्ययोजना बनाने के लिए निर्देशिका देखें।',
    syncTitle: 'आधिकारिक पोर्टल लाइव सिंक मॉनिटर',
    syncSubtitle: 'केंद्र और राज्य के .gov.in पोर्टल्स की लाइव उपलब्धता और अद्यतन स्थिति जांचें।',
    syncRunBtn: 'लाइव सिंक जांच चलाएं',
    advisorTitle: 'जनसेतु AI नागरिक सलाहकार',
    advisorSubtitle: 'केवल आधिकारिक भारतीय सरकारी पोर्टल्स (.gov.in, .nic.in, myscheme.gov.in) पर आधारित उत्तर।',
    advisorPlaceholder: 'पात्रता, दस्तावेज़, GST/ITR तिथि या अपने राज्य की योजनाओं के बारे में पूछें...',
    advisorSend: 'प्रश्न पूछें',
    eligibilityTitle: 'पात्रता जांच (Eligibility Check)',
    checklistTitle: 'आवेदन चरण और चेकलिस्ट',
    documentsTitle: 'आवश्यक आधिकारिक दस्तावेज़',
    backToDirectory: 'निर्देशिका पर वापस जाएं',
  },
  mr: {
    navOverview: 'होम',
    navFinder: 'योजना शोध',
    navDirectory: 'यादी',
    navCompliances: 'कर व नियम',
    navStates: '३६ राज्ये',
    navBookmarks: 'बटुआ',
    navSync: 'लाइव्ह सिंक',
    navAdvisorCta: 'AI सल्लागार',
    heroEyebrow: 'केंद्र + सर्व २८ राज्ये आणि ८ केंद्रशासित प्रदेश · अधिकृत .gov.in माहिती',
    heroTitle: 'भारतातील सर्व अधिकृत सरकारी योजना, धोरणे आणि नियम एकाच ठिकाणी.',
    heroSubtitle:
      'केंद्रीय व आपल्या राज्याच्या योजना शोधा, पात्रता तपासा, ६ भारतीय भाषांमध्ये ऐका आणि अधिकृत सरकारी स्रोतांवर आधारित AI सल्लागाराची मदत घ्या.',
    heroPrimaryCta: 'योजना आणि नियम पहा',
    heroSecondaryCta: 'जनसेतू AI ला विचारा',
    myStateLabel: 'माझे राज्य / UT',
    languageLabel: 'भाषा',
    voiceModeLabel: 'आवाज प्रणाली',
    voiceFree: 'ब्राउझर आवाज (मोफत)',
    voiceHD: 'HD न्यूरल आवाज',
    listenBtn: 'ऐका',
    stopBtn: 'थांबवा',
    bookmarkSave: 'जतन करा',
    bookmarkSaved: 'जतन केले',
    viewGuide: 'संपूर्ण माहिती',
    officialSource: 'अधिकृत पोर्टल',
    kpiTotalRecords: 'पडताळलेले नोंदी',
    kpiStatesCovered: 'राज्ये व केंद्रशासित प्रदेश',
    kpiCompliances: 'वैधानिक नियम',
    kpiSavedPlans: 'जतन केलेल्या योजना',
    chartSectorTitle: 'क्षेत्रानुसार योजना आणि नियम',
    chartSplitTitle: 'भारतभरातील योजना वितरण',
    directoryTitle: 'योजना, धोरणे आणि अनुपालन सूची',
    directorySubtitle: 'केंद्रीय योजना, राज्य योजना, राष्ट्रीय धोरणे आणि कर नियम यानुसार शोधा.',
    searchPlaceholder: 'पीएम-किसान, लाडकी बहीण, GST, शिष्यवृत्ती शोधा...',
    filterAll: 'सर्व नोंदी',
    filterCentral: 'केंद्रीय योजना',
    filterState: 'राज्य योजना',
    filterPolicies: 'धोरणे',
    filterCompliances: 'अनुपालन व कर',
    statesTitle: 'सर्व २८ राज्ये आणि ८ केंद्रशासित प्रदेश',
    statesSubtitle: 'अधिकृत पोर्टल, हेल्पलाइन आणि राज्य योजना पाहण्यासाठी आपले राज्य निवडा.',
    bookmarksTitle: 'जतन केलेल्या योजना व पुढील पायऱ्या',
    bookmarksSubtitle: 'जतन केलेल्या योजनांची प्रगती आणि कागदपत्रांची यादी पहा.',
    bookmarksEmpty: 'तुम्ही अद्याप कोणतीही योजना जतन केलेली नाही.',
    syncTitle: 'अधिकृत पोर्टल लाइव्ह सिंक स्थिती',
    syncSubtitle: 'केंद्र आणि राज्यांच्या .gov.in पोर्टल्सची थेट स्थिती तपासा.',
    syncRunBtn: 'लाइव्ह सिंक तपासा',
    advisorTitle: 'जनसेतू AI नागरिक सल्लागार',
    advisorSubtitle: 'केवळ अधिकृत भारतीय सरकारी पोर्टल्सवर (.gov.in, .nic.in) आधारित उत्तरे.',
    advisorPlaceholder: 'पात्रता, कागदपत्रे किंवा आपल्या राज्यातील योजनांबद्दल विचारा...',
    advisorSend: 'विचारा',
    eligibilityTitle: 'पात्रता तपासणी',
    checklistTitle: 'अर्ज पायऱ्या आणि चेकलिस्ट',
    documentsTitle: 'आवश्यक कागदपत्रे',
    backToDirectory: 'सूचीकडे परत जा',
  },
  bn: {
    navOverview: 'হোম',
    navFinder: 'প্রকল্প খুঁজুন',
    navDirectory: 'তালিকা',
    navCompliances: 'কর ও নিয়ম',
    navStates: '৩৬ রাজ্য',
    navBookmarks: 'ওয়ালেট',
    navSync: 'লাইভ সিঙ্ক',
    navAdvisorCta: 'AI উপদেষ্টা',
    heroEyebrow: 'কেন্দ্র + ২৮টি রাজ্য ও ৮টি কেন্দ্রশাসিত অঞ্চল · সরকারি .gov.in তথ্য',
    heroTitle: 'ভারতের সকল সরকারি প্রকল্প, নীতি ও আইনি নিয়মাবলী এক জায়গায়।',
    heroSubtitle:
      'কেন্দ্রীয় ও আপনার রাজ্যের প্রকল্প খুঁজুন, যোগ্যতা যাচাই করুন, ৬টি ভারতীয় ভাষায় শুনুন এবং সরকারি উৎস-ভিত্তিক AI উপদেষ্টার সহায়তা নিন।',
    heroPrimaryCta: 'প্রকল্প ও নিয়ম দেখুন',
    heroSecondaryCta: 'জনসেতু AI-কে জিজ্ঞাসা করুন',
    myStateLabel: 'আমার রাজ্য / UT',
    languageLabel: 'ভাষা',
    voiceModeLabel: 'ভয়েস ইঞ্জিন',
    voiceFree: 'ব্রাউজার ভয়েস (বিনামূল্যে)',
    voiceHD: 'HD নিউরাল ভয়েস',
    listenBtn: 'শুনুন',
    stopBtn: 'থামান',
    bookmarkSave: 'সংরক্ষণ করুন',
    bookmarkSaved: 'সংরক্ষিত',
    viewGuide: 'বিস্তারিত দেখুন',
    officialSource: 'সরকারি পোর্টাল',
    kpiTotalRecords: 'যাচাইকৃত তথ্য',
    kpiStatesCovered: 'রাজ্য ও কেন্দ্রশাসিত অঞ্চল',
    kpiCompliances: 'আইনি ও কর নিয়ম',
    kpiSavedPlans: 'সংরক্ষিত পরিকল্পনা',
    chartSectorTitle: 'খাত অনুযায়ী প্রকল্প ও নিয়মাবলী',
    chartSplitTitle: 'সমগ্র ভারতে প্রকল্পের বণ্টন',
    directoryTitle: 'প্রকল্প, নীতি ও কমপ্লায়েন্স তালিকা',
    directorySubtitle: 'কেন্দ্রীয় প্রকল্প, রাজ্য প্রকল্প, জাতীয় নীতি এবং কর কমপ্লায়েন্স অনুসন্ধান করুন।',
    searchPlaceholder: 'লক্ষ্মীর ভাণ্ডার, পিএম-কিসান, GST বা রাজ্য খুঁজুন...',
    filterAll: 'সকল তথ্য',
    filterCentral: 'কেন্দ্রীয় প্রকল্প',
    filterState: 'রাজ্য প্রকল্প',
    filterPolicies: 'জাতীয় নীতি',
    filterCompliances: 'কর ও নিয়মাবলী',
    statesTitle: 'সকল ২৮টি রাজ্য ও ৮টি কেন্দ্রশাসিত অঞ্চল',
    statesSubtitle: 'সরকারি পোর্টাল, হেল্পলাইন এবং রাজ্যের প্রকল্প দেখতে আপনার রাজ্য নির্বাচন করুন।',
    bookmarksTitle: 'সংরক্ষিত প্রকল্প ও পরবর্তী ধাপ',
    bookmarksSubtitle: 'আপনার সংরক্ষিত প্রকল্পের নথি ও ধাপের অগ্রগতি দেখুন।',
    bookmarksEmpty: 'আপনি এখনো কোনো প্রকল্প সংরক্ষণ করেননি।',
    syncTitle: 'সরকারি পোর্টাল লাইভ সিঙ্ক মনিটর',
    syncSubtitle: 'কেন্দ্র ও রাজ্যের .gov.in পোর্টালের বর্তমান অবস্থা যাচাই করুন।',
    syncRunBtn: 'লাইভ সিঙ্ক পরীক্ষা করুন',
    advisorTitle: 'জনসেতু AI নাগরিক উপদেষ্টা',
    advisorSubtitle: 'শুধুমাত্র ভারত সরকারের অফিসিয়াল পোর্টাল (.gov.in, .nic.in) থেকে প্রাপ্ত তথ্য।',
    advisorPlaceholder: 'যোগ্যতা, নথিপত্র বা আপনার রাজ্যের প্রকল্প সম্পর্কে প্রশ্ন করুন...',
    advisorSend: 'জিজ্ঞাসা করুন',
    eligibilityTitle: 'যোগ্যতা যাচাই',
    checklistTitle: 'আবেদনের ধাপ ও চেকলিস্ট',
    documentsTitle: 'প্রয়োজনীয় নথিপত্র',
    backToDirectory: 'তালিকায় ফিরে যান',
  },
  ta: {
    navOverview: 'முகப்பு',
    navFinder: 'தேடுவான்',
    navDirectory: 'திட்டங்கள்',
    navCompliances: 'வரி & விதிகள்',
    navStates: '36 மாநிலங்கள்',
    navBookmarks: 'சேமிப்பு',
    navSync: 'நேரலை',
    navAdvisorCta: 'AI ஆலோசகர்',
    heroEyebrow: 'மத்திய அரசு + 28 மாநிலங்கள் & 8 யூனியன் பிரதேசங்கள் · .gov.in தரவு',
    heroTitle: 'இந்தியாவின் அனைத்து அரசுத் திட்டங்கள், கொள்கைகள் மற்றும் விதிமுறைகள் ஒரே இடத்தில்.',
    heroSubtitle:
      'மத்திய மற்றும் உங்கள் மாநிலத் திட்டங்களைத் தேடுங்கள், தகுதியைச் சரிபாருங்கள், 6 இந்திய மொழிகளில் கேளுங்கள், அரசு ஆதார AI ஆலோசகரிடம் வழிகாட்டுதல் பெறுங்கள்.',
    heroPrimaryCta: 'திட்டங்களைப் பார்க்க',
    heroSecondaryCta: 'ஜனசேது AI-யிடம் கேளுங்கள்',
    myStateLabel: 'என் மாநிலம் / UT',
    languageLabel: 'மொழி',
    voiceModeLabel: 'குரல் அமைப்பு',
    voiceFree: 'உலாவி குரல் (இலவசம்)',
    voiceHD: 'HD நியூரல் குரல்',
    listenBtn: 'கேளுங்கள்',
    stopBtn: 'நிறுத்து',
    bookmarkSave: 'சேமிக்கவும்',
    bookmarkSaved: 'சேமிக்கப்பட்டது',
    viewGuide: 'முழு விவரம்',
    officialSource: 'அதிகாரப்பூர்வ தளம்',
    kpiTotalRecords: 'சரிபார்க்கப்பட்ட பதிவுகள்',
    kpiStatesCovered: 'மாநிலங்கள் & UTகள்',
    kpiCompliances: 'சட்ட விதிமுறைகள்',
    kpiSavedPlans: 'சேமித்த திட்டங்கள்',
    chartSectorTitle: 'துறை வாரியான திட்டங்கள்',
    chartSplitTitle: 'இந்தியா முழுவதும் திட்டப் பரவல்',
    directoryTitle: 'திட்டங்கள், கொள்கைகள் & விதிமுறைகள்',
    directorySubtitle: 'மத்திய, மாநிலத் திட்டங்கள் மற்றும் வரி விதிமுறைகளை வடிகட்டிப் பார்க்கவும்.',
    searchPlaceholder: 'திட்டம், உதவித்தொகை, GST அல்லது மாநிலத்தைத் தேடுங்கள்...',
    filterAll: 'அனைத்தும்',
    filterCentral: 'மத்திய திட்டங்கள்',
    filterState: 'மாநிலத் திட்டங்கள்',
    filterPolicies: 'கொள்கைகள்',
    filterCompliances: 'விதிமுறைகள்',
    statesTitle: '28 மாநிலங்கள் & 8 யூனியன் பிரதேசங்கள்',
    statesSubtitle: 'அதிகாரப்பூர்வ இணையதளம் மற்றும் மாநிலத் திட்டங்களைப் பார்க்க உங்கள் மாநிலத்தைத் தேர்ந்தெடுக்கவும்.',
    bookmarksTitle: 'சேமித்த திட்டங்கள் & அடுத்த படிகள்',
    bookmarksSubtitle: 'உங்கள் திட்டங்களின் விண்ணப்பப் படிகள் மற்றும் ஆவணங்களைக் கண்காணிக்கவும்.',
    bookmarksEmpty: 'நீங்கள் இன்னும் எந்தத் திட்டத்தையும் சேமிக்கவில்லை.',
    syncTitle: 'அரசு இணையதள நேரலை கண்காணிப்பு',
    syncSubtitle: 'மத்திய மற்றும் மாநில .gov.in இணையதளங்களின் நேரலை நிலையைச் சரிபார்க்கவும்.',
    syncRunBtn: 'நேரலை சோதனை இயக்கு',
    advisorTitle: 'ஜனசேது AI குடிமக்கள் ஆலோசகர்',
    advisorSubtitle: 'இந்திய அரசின் அதிகாரப்பூர்வ தளங்களில் (.gov.in, .nic.in) இருந்து மட்டுமே தகவல்கள்.',
    advisorPlaceholder: 'தகுதி, ஆவணங்கள் அல்லது உங்கள் மாநிலத் திட்டங்கள் குறித்து கேளுங்கள்...',
    advisorSend: 'கேளுங்கள்',
    eligibilityTitle: 'தகுதிச் சரிபார்ப்பு',
    checklistTitle: 'செயல்முறை சரிபார்ப்புப் பட்டியல்',
    documentsTitle: 'தேவையான ஆவணங்கள்',
    backToDirectory: 'பட்டியலுக்குத் திரும்புக',
  },
  te: {
    navOverview: 'హోమ్',
    navFinder: 'శోధన',
    navDirectory: 'జాబితా',
    navCompliances: 'పన్ను & నిబంధనలు',
    navStates: '36 రాష్ట్రాలు',
    navBookmarks: 'వాలెట్',
    navSync: 'లైవ్ సింక్',
    navAdvisorCta: 'AI సలహాదారు',
    heroEyebrow: 'కేంద్ర + 28 రాష్ట్రాలు & 8 కేంద్రపాలిత ప్రాంతాలు · .gov.in సమాచారం',
    heroTitle: 'భారతదేశపు అధికారిక ప్రభుత్వ పథకాలు, విధానాలు & నిబంధనలు ఒకే వేదికపై.',
    heroSubtitle:
      'కేంద్ర మరియు మీ రాష్ట్ర పథకాలను వెతకండి, అర్హతను తనిఖీ చేయండి, 6 భారతీయ భాషల్లో వినండి మరియు అధికారిక ప్రభుత్వ ఆధారిత AI సలహాదారుని అడగండి.',
    heroPrimaryCta: 'పథకాలు చూడండి',
    heroSecondaryCta: 'జనసేతు AI ని అడగండి',
    myStateLabel: 'నా రాష్ట్రం / UT',
    languageLabel: 'భాష',
    voiceModeLabel: 'వాయిస్ ఇంజిన్',
    voiceFree: 'బ్రౌజర్ వాయిస్ (ఉచితం)',
    voiceHD: 'HD న్యూరల్ వాయిస్',
    listenBtn: 'వినండి',
    stopBtn: 'ఆపండి',
    bookmarkSave: 'సేవ్ చేయండి',
    bookmarkSaved: 'సేవ్ అయింది',
    viewGuide: 'పూర్తి వివరాలు',
    officialSource: 'అధికారిక పోర్టల్',
    kpiTotalRecords: 'ధృవీకరించిన రికార్డులు',
    kpiStatesCovered: 'రాష్ట్రాలు & UTలు',
    kpiCompliances: 'చట్టబద్ధ నిబంధనలు',
    kpiSavedPlans: 'సేవ్ చేసిన ప్రణాళికలు',
    chartSectorTitle: 'రంగాల వారీగా పథకాలు & నిబంధనలు',
    chartSplitTitle: 'భారతదేశవ్యాప్తంగా పథకాల విభజన',
    directoryTitle: 'పథకాలు, విధానాలు & నిబంధనల జాబితా',
    directorySubtitle: 'కేంద్ర, రాష్ట్ర పథకాలు, జాతీయ విధానాలు మరియు పన్ను నిబంధనలను ఫిల్టర్ చేయండి.',
    searchPlaceholder: 'పీఎం-కిసాన్, GST, స్కాలర్‌షిప్ లేదా రాష్ట్రం పేరు వెతకండి...',
    filterAll: 'అన్నీ',
    filterCentral: 'కేంద్ర పథకాలు',
    filterState: 'రాష్ట్ర పథకాలు',
    filterPolicies: 'విధానాలు',
    filterCompliances: 'నిబంధనలు',
    statesTitle: '28 రాష్ట్రాలు & 8 కేంద్రపాలిత ప్రాంతాలు',
    statesSubtitle: 'అధికారిక పోర్టల్ మరియు రాష్ట్ర పథకాలను చూడటానికి మీ రాష్ట్రాన్ని ఎంచుకోండి.',
    bookmarksTitle: 'సేవ్ చేసిన పథకాలు & తదుపరి దశలు',
    bookmarksSubtitle: 'మీరు సేవ్ చేసిన పథకాల దరఖాస్తు దశలను మరియు పత్రాలను ట్రాక్ చేయండి.',
    bookmarksEmpty: 'మీరు ఇంకా ఏ పథకాన్ని సేవ్ చేయలేదు.',
    syncTitle: 'అధికారిక పోర్టల్ లైవ్ సింక్ మానిటర్',
    syncSubtitle: 'కేంద్ర మరియు రాష్ట్ర .gov.in పోర్టళ్ల ప్రత్యక్ష స్థితిని తనిఖీ చేయండి.',
    syncRunBtn: 'లైవ్ సింక్ తనిఖీ చేయండి',
    advisorTitle: 'జనసేతు AI పౌర సలహాదారు',
    advisorSubtitle: 'భారత ప్రభుత్వ అధికారిక పోర్టల్స్ (.gov.in, .nic.in) ఆధారంగా మాత్రమే సమాధానాలు.',
    advisorPlaceholder: 'అర్హత, పత్రాలు, GST/ITR గడువు లేదా మీ రాష్ట్ర పథకాల గురించి అడగండి...',
    advisorSend: 'అడగండి',
    eligibilityTitle: 'అర్హత తనిఖీ',
    checklistTitle: 'దరఖాస్తు దశలు & చెక్‌లిస్ట్',
    documentsTitle: 'అవసరమైన అధికారిక పత్రాలు',
    backToDirectory: 'జాబితాకు తిరిగి వెళ్ళండి',
  },
};

export function getBcp47ForLanguage(code: LanguageCode): string {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code)?.bcp47 ?? 'en-IN';
}
