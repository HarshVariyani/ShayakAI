(() => {
  let currentLang = "en";
  let currentJingleLang = "hi";

  const i18n = {
    en: {
      privacyMode: "Zero-Storage Privacy Mode Active • No Aadhaar, OTP, or Bank Passwords Collected",
      officialDomains: "Redirects strictly to verified .gov.in portals",
      brandSub: "Citizen Public Service Helper",
      navHelper: "3-Step Helper",
      navChat: "Voice & Chat",
      navSafety: "Safety & Testing",
      navIdeaSheet: "1-Page Idea Sheet",
      heroBadge: "Gemini for Bharat • Governance AI Solution",
      heroTitle: "Public Services & Scholarships Made Simple in Your Own Language",
      heroLead:
        "Sahayak AI helps citizens discover eligible government schemes like National Scholarship Portal (NSP), Ayushman Bharat, and RTE in simple everyday words—without agents, middlemen, or sharing sensitive IDs.",
      heroCtaPrimary: "Start 3-Step Scheme Finder",
      statStorage: "Personal ID Storage",
      statSteps: "Ask, Match & Guide",
      statOfficial: "Verified Official Redirects",
      howWorksTitle: "How Sahayak AI Works in 3 Steps",
      step1ShortTitle: "Ask & Check (Basic Profile)",
      step1ShortDesc: "Speak or type class/course, family income bracket, state, and category in Hindi, English, or regional languages.",
      step2ShortTitle: "Instant Scheme Match",
      step2ShortDesc: "Filters official portals like scholarships.gov.in to show eligible schemes and a clear document checklist.",
      step3ShortTitle: "Error-Free Guided Filing",
      step3ShortDesc: "Explains OTR, FaceAuth, and NPCI bank seeding step-by-step before safely redirecting to the .gov.in portal.",
      helperTitle: "Try Sahayak AI — 3-Step Citizen Helper",
      helperSubtitle: "Check your eligibility safely without entering your Aadhaar number, OTP, or bank password.",
      tab1: "Ask & Check",
      tab2: "Match & Checklist",
      tab3: "Guided Filing",
      safetyStrip1: "Privacy Shield: Only enter general profile ranges. Never type Aadhaar numbers, passwords, or OTPs.",
      clearBtn: "Clear Session (Auto-Delete)",
      quickPresets: "Quick Citizen Profiles:",
      presetCollege: "College Student (NSP)",
      presetGirl: "Girl Child / Technical",
      presetSchool: "School / RTE Admission",
      presetFamily: "Family Health & Ration",
      labelVoice: "Describe what help you need (Optional Voice / Text)",
      micText: "Speak",
      labelNeed: "Service Area",
      labelEdu: "Education / Applicant Stage",
      labelIncome: "Annual Family Income Range",
      labelCategory: "Category / Special Eligibility",
      labelState: "State / UT",
      sessionZero: "Zero-storage session: Data stays only in your browser tab.",
      findBtn: "Match Eligible Schemes →",
      editProfileBtn: "← Edit Profile",
      mismatchTipFooter: "Tip: Check off every document above and verify exact spelling & DOB match across Aadhaar & certificates.",
      proceedStep3Btn: "Proceed to Step 3: Guided Filing →",
      step3Safety: "Error-Free Filing Guide: Complete these 4 official stages and avoid the 2 biggest rejection traps.",
      backSchemesBtn: "← Back to Schemes",
      stage1Tag: "Stage 1 • Register",
      stage1Title: "Generate OTR Reference",
      stage1Desc: "Visit scholarships.gov.in, verify mobile via OTP, and submit Aadhaar details to receive a temporary OTR reference number.",
      stage2Tag: "Stage 2 • Verify",
      stage2Title: "Mobile Face Authentication",
      stage2Desc: "Install both NSP OTR and UIDAI AadhaarFaceRD Android apps, scan face in bright light to get your 14-digit OTR ID.",
      stage3Tag: "Stage 3 • Apply",
      stage3Title: "Apply & DigiLocker Upload",
      stage3Desc: "Log in with your 14-digit OTR ID (apply for 1 merit + welfare schemes in AY 2026–27) and fetch certificates via DigiLocker.",
      stage4Tag: "Stage 4 • Track",
      stage4Title: "NPCI Seeding & L1/L2 Check",
      stage4Desc: "Confirm active Aadhaar-bank NPCI seeding (not just KYC), ask your college Nodal Officer (INO) for L1 approval, and track PFMS.",
      hurdle1Title: "⚠️ Hurdle 1 Guard: Technical Auth & NPCI Failures",
      hurdle1Desc: "Students often confuse standard bank KYC with active Aadhaar-bank seeding on the NPCI mapper, causing DBT payment bounces. Always ask your bank for 'NPCI Aadhaar Seeding' and complete FaceAuth in bright lighting.",
      hurdle2Title: "⚠️ Hurdle 2 Guard: Document Mismatches & L1 Delays",
      hurdle2Desc: "Even minor spelling or date-of-birth differences across Aadhaar, mark sheets, and income/caste certificates trigger DigiLocker rejections. Also notify your college Nodal Officer immediately after submitting online.",
      openNspOfficial: "Open Official scholarships.gov.in ↗",
      endSessionBtn: "End & Wipe Session Data",
      chatTitle: "Ask Sahayak AI in Simple Language",
      chatSub: "Get instant plain-language answers on NSP scholarships, NPCI bank seeding, FaceAuth apps, and Ayushman Bharat.",
      chatWelcome: "Namaste! I am Sahayak AI. Ask me about scholarships, FaceAuth, NPCI bank seeding, Ayushman Bharat, or required documents—no Aadhaar or OTP needed.",
      qNpci: "What is NPCI seeding?",
      qFace: "Which apps for FaceAuth?",
      qMismatch: "Name mismatch fix?",
      qAyushman: "Ayushman Bharat help",
      sendBtn: "Ask",
      jingleTitle: "30-Second Citizen Awareness Jingle",
      jingleSub: "Designed to help students and families skip middlemen and apply directly on official portals.",
      listenJingle: "Listen Aloud",
      stopJingle: "Stop Audio",
      jingleNote: "Tip: Share this audio message at college helpdesks and village community centers so students never pay touts or agents.",
      govTitle: "Built for Trust: Safety, Pilot Testing & Risk Control",
      govSub: "Every citizen-facing AI helper must protect privacy, prove accuracy in the field, and manage policy changes.",
      pillar1Title: "1. Keeping Personal Data Safe",
      p1a: "No Sensitive IDs: Never asks for Aadhaar numbers, bank passwords, or OTPs.",
      p1b: "Zero-Storage Sessions: Anonymises inputs and auto-deletes chat history when the session ends.",
      p1c: "Official Links Only: Redirects strictly to verified .gov.in portals to stop phishing and agent fraud.",
      pillar2Title: "2. How We Test It",
      p2a: "50-Applicant Pilot: Test with 50 first-time school and college applicants across urban and rural helpdesks.",
      p2b: "Core Metrics: Measure eligibility accuracy, plain-language comprehension, and form completion time.",
      p2c: "Hurdle Check: Track reduction in FaceAuth, NPCI seeding, and DigiLocker mismatch rejections.",
      pillar3Title: "3. Key Risk & Mitigation",
      p3a: "Primary Risk: The AI could suggest outdated eligibility rules or deadlines if official portal updates are not synced regularly.",
      p3b: "Mitigation: Display last-synced dates, pull rules from official circulars, and always link directly to the live .gov.in notice.",
      sheetSectionTitle: "One-Page Idea Sheet (Gemini for Bharat — Question 5)",
      sheetSectionSub: "Clean summary sheet ready for review, printing, or taking your submission screenshot."
    },
    hi: {
      privacyMode: "ज़ीरो-स्टोरेज प्राइवेसी मोड सक्रिय • आधार नंबर, OTP या बैंक पासवर्ड नहीं मांगा जाता",
      officialDomains: "केवल सत्यापित .gov.in पोर्टल पर सुरक्षित रीडायरेक्ट",
      brandSub: "नागरिक जनसेवा सहायक",
      navHelper: "3-चरणीय मदद",
      navChat: "वॉइस और चैट",
      navSafety: "सुरक्षा और परीक्षण",
      navIdeaSheet: "1-पेज आइडिया शीट",
      heroBadge: "जेमिनी फॉर भारत • गवर्नेंस AI समाधान",
      heroTitle: "सरकारी सेवाएँ और छात्रवृत्तियाँ अब आपकी अपनी सरल भाषा में",
      heroLead:
        "सहायक AI नागरिकों को नेशनल स्कॉलरशिप पोर्टल (NSP), आयुष्मान भारत और RTE जैसी योजनाओं की पात्रता आसान भाषा में समझाता है—बिना किसी एजेंट, दलाल या संवेदनशील जानकारी साझा किए।",
      heroCtaPrimary: "3-चरणीय योजना खोज शुरू करें",
      statStorage: "पर्सनल ID स्टोरेज",
      statSteps: "पूछें, मिलाएं और भरें",
      statOfficial: "आधिकारिक पोर्टल लिंक",
      howWorksTitle: "सहायक AI 3 चरणों में कैसे काम करता है",
      step1ShortTitle: "1. पूछें और जांचें (सामान्य जानकारी)",
      step1ShortDesc: "अपनी कक्षा/कोर्स, पारिवारिक आय, राज्य और वर्ग हिंदी, अंग्रेज़ी या क्षेत्रीय भाषा में बोलें या लिखें।",
      step2ShortTitle: "2. तुरंत योजना मिलान",
      step2ShortDesc: "scholarships.gov.in जैसे आधिकारिक पोर्टल से पात्र योजनाएं और ज़रूरी दस्तावेज़ों की सूची दिखाता है।",
      step3ShortTitle: "3. बिना गलती फॉर्म मार्गदर्शन",
      step3ShortDesc: "OTR, FaceAuth और NPCI बैंक सीडिंग आसान शब्दों में समझाकर सुरक्षित .gov.in पोर्टल पर भेजता है।",
      helperTitle: "सहायक AI आज़माएं — 3-चरणीय नागरिक मदद",
      helperSubtitle: "बिना आधार नंबर, OTP या बैंक पासवर्ड डाले अपनी पात्रता सुरक्षित रूप से जांचें।",
      tab1: "पूछें और जांचें",
      tab2: "योजना और दस्तावेज़",
      tab3: "आवेदन मार्गदर्शन",
      safetyStrip1: "प्राइवेसी सुरक्षा: केवल सामान्य जानकारी भरें। आधार नंबर, पासवर्ड या OTP कभी न लिखें।",
      clearBtn: "सेशन साफ़ करें (ऑटो-डिलीट)",
      quickPresets: "त्वरित प्रोफ़ाइल चुनें:",
      presetCollege: "कॉलेज छात्र (NSP)",
      presetGirl: "बालिका / तकनीकी शिक्षा",
      presetSchool: "स्कूल / RTE प्रवेश",
      presetFamily: "परिवार स्वास्थ्य व राशन",
      labelVoice: "बताएं आपको किस मदद की ज़रूरत है (वॉइस / टेक्स्ट)",
      micText: "बोलें",
      labelNeed: "सेवा क्षेत्र",
      labelEdu: "शिक्षा / आवेदक स्तर",
      labelIncome: "वार्षिक पारिवारिक आय",
      labelCategory: "वर्ग / विशेष पात्रता",
      labelState: "राज्य / केंद्र शासित प्रदेश",
      sessionZero: "ज़ीरो-स्टोरेज सेशन: डेटा केवल आपके ब्राउज़र टैब में रहता है।",
      findBtn: "पात्र योजनाएं खोजें →",
      editProfileBtn: "← प्रोफ़ाइल बदलें",
      mismatchTipFooter: "सुझाव: सभी दस्तावेज़ चेक करें और आधार व मार्कशीट में नाम-जन्मतिथि की स्पेलिंग एक जैसी रखें।",
      proceedStep3Btn: "चरण 3 पर जाएं: आवेदन मार्गदर्शन →",
      step3Safety: "बिना गलती आवेदन गाइड: ये 4 आधिकारिक चरण पूरे करें और 2 बड़ी गलतियों से बचें।",
      backSchemesBtn: "← योजनाओं पर वापस",
      stage1Tag: "चरण 1 • पंजीकरण",
      stage1Title: "OTR रेफरेंस नंबर बनाएं",
      stage1Desc: "scholarships.gov.in पर जाएं, मोबाइल OTP से सत्यापन करें और अस्थायी OTR रेफरेंस नंबर प्राप्त करें।",
      stage2Tag: "चरण 2 • सत्यापन",
      stage2Title: "मोबाइल फेस ऑथेंटिकेशन",
      stage2Desc: "एंड्रॉइड फोन में NSP OTR और UIDAI AadhaarFaceRD दोनों ऐप डाउनलोड करें, रोशनी में फेस स्कैन कर 14-अंकों का OTR ID पाएं।",
      stage3Tag: "चरण 3 • आवेदन",
      stage3Title: "फॉर्म भरें और DigiLocker अपलोड",
      stage3Desc: "14-अंकों के OTR ID से लॉगिन करें (AY 2026–27 में 1 मेरिट + कल्याणकारी योजनाएं चुनें) और DigiLocker से प्रमाणपत्र जोड़ें।",
      stage4Tag: "चरण 4 • ट्रैकिंग",
      stage4Title: "NPCI सीडिंग और L1/L2 जांच",
      stage4Desc: "सुनिश्चित करें कि बैंक खाता NPCI मैपर पर आधार से सीडेड हो, कॉलेज नोडल अधिकारी (INO) से L1 सत्यापन कराएं और PFMS ट्रैक करें।",
      hurdle1Title: "⚠️ बाधा 1 सुरक्षा: फेस ऑथ और NPCI सीडिंग विफलता",
      hurdle1Desc: "छात्र अक्सर सामान्य बैंक KYC को NPCI आधार-बैंक सीडिंग समझ लेते हैं, जिससे छात्रवृत्ति का पैसा अटक जाता है। बैंक से 'NPCI Aadhaar Seeding' जरूर कराएं।",
      hurdle2Title: "⚠️ बाधा 2 सुरक्षा: दस्तावेज़ में नाम अंतर और कॉलेज देरी",
      hurdle2Desc: "आधार, मार्कशीट और आय/जाति प्रमाणपत्र में छोटी स्पेलिंग या जन्मतिथि की गलती से DigiLocker फॉर्म अस्वीकार हो सकता है। फॉर्म भरने के बाद कॉलेज नोडल अधिकारी को तुरंत सूचित करें।",
      openNspOfficial: "आधिकारिक scholarships.gov.in खोलें ↗",
      endSessionBtn: "सेशन समाप्त कर डेटा मिटाएं",
      chatTitle: "सहायक AI से आसान भाषा में पूछें",
      chatSub: "NSP छात्रवृत्ति, NPCI बैंक सीडिंग, FaceAuth ऐप और आयुष्मान भारत के बारे में तुरंत सरल जवाब पाएं।",
      chatWelcome: "नमस्ते! मैं सहायक AI हूँ। मुझसे छात्रवृत्ति, FaceAuth, NPCI बैंक सीडिंग, आयुष्मान भारत या दस्तावेज़ों के बारे में पूछें—आधार या OTP की जरूरत नहीं है।",
      qNpci: "NPCI सीडिंग क्या है?",
      qFace: "FaceAuth के लिए कौन से ऐप?",
      qMismatch: "नाम की गलती कैसे सुधारें?",
      qAyushman: "आयुष्मान भारत मदद",
      sendBtn: "पूछें",
      jingleTitle: "30-सेकंड नागरिक जागरूकता जिंगल",
      jingleSub: "छात्रों और परिवारों को दलालों से बचाकर सीधे आधिकारिक पोर्टल पर आवेदन के लिए प्रेरित करने वाला संदेश।",
      listenJingle: "सुनें (ऑडियो)",
      stopJingle: "रोकें",
      jingleNote: "सुझाव: इस ऑडियो संदेश को कॉलेज हेल्पडेस्क और ग्राम केंद्रों पर सुनाएं ताकि कोई छात्र एजेंट के चक्कर में न फंसे।",
      govTitle: "भरोसे के लिए निर्मित: डेटा सुरक्षा, पायलट परीक्षण और जोखिम नियंत्रण",
      govSub: "हर जनसेवा AI सहायक को गोपनीयता की रक्षा करनी चाहिए और जमीनी स्तर पर सटीक साबित होना चाहिए।",
      pillar1Title: "1. व्यक्तिगत डेटा की सुरक्षा",
      p1a: "कोई संवेदनशील ID नहीं: आधार नंबर, बैंक पासवर्ड या OTP कभी नहीं मांगता।",
      p1b: "ज़ीरो-स्टोरेज सेशन: इनपुट को गुमनाम रखता है और सेशन खत्म होते ही चैट इतिहास मिटा देता है।",
      p1c: "केवल आधिकारिक लिंक: धोखाधड़ी रोकने के लिए सिर्फ सत्यापित .gov.in पोर्टल पर भेजता है।",
      pillar2Title: "2. हम इसका परीक्षण कैसे करेंगे",
      p2a: "50 आवेदकों का पायलट: शहरी व ग्रामीण कॉलेज हेल्पडेस्क पर 50 पहली बार आवेदन करने वाले छात्रों के साथ परीक्षण।",
      p2b: "मुख्य मापदंड: पात्रता की सटीकता, सरल भाषा की समझ और फॉर्म भरने में लगने वाला समय।",
      p2c: "बाधा जांच: FaceAuth, NPCI सीडिंग और DigiLocker अस्वीकृति में कमी को मापना।",
      pillar3Title: "3. मुख्य जोखिम और समाधान",
      p3a: "मुख्य जोखिम: यदि आधिकारिक पोर्टल के नियम या अंतिम तिथियां समय पर अपडेट न हों, तो AI पुरानी जानकारी दे सकता है।",
      p3b: "समाधान: अंतिम सिंक तिथि दिखाना, सरकारी परिपत्रों से नियम लेना और हमेशा लाइव .gov.in नोटिस से जोड़ना।",
      sheetSectionTitle: "वन-पेज आइडिया शीट (जेमिनी फॉर भारत — प्रश्न 5)",
      sheetSectionSub: "सबमिशन स्क्रीनशॉट लेने या प्रिंट करने के लिए तैयार स्वच्छ सारांश।"
    }
  };

  const schemesCatalog = [
    {
      id: "nsp",
      categories: ["education", "all"],
      eduStages: ["college", "technical", "school_high"],
      maxIncome: ["low", "mid", "upper_mid"],
      social: ["general_ews", "sc_st", "obc", "minority", "girl"],
      tagEn: "Education • Central & State",
      tagHi: "शिक्षा • केंद्र व राज्य",
      titleEn: "National Scholarship Portal (NSP) Schemes",
      titleHi: "नेशनल स्कॉलरशिप पोर्टल (NSP) योजनाएं",
      descEn: "Pre-Matric, Post-Matric, Merit-cum-Means, and Top Class scholarships for school & college students. In AY 2026–27, apply for 1 merit + welfare-based schemes simultaneously.",
      descHi: "स्कूल और कॉलेज के छात्रों (SC/ST/OBC, अल्पसंख्यक, मेरिट-कम-मीन्स, EWS) के लिए छात्रवृत्ति। सीधे बैंक खाते (DBT) में सहायता।",
      docsEn: [
        "14-digit OTR ID (via NSP OTR + AadhaarFaceRD apps)",
        "Valid Income & Caste/Category Certificate (in DigiLocker)",
        "Previous Year Mark Sheets & Fee Receipt",
        "NPCI Aadhaar-seeded Bank Account (not just KYC)"
      ],
      docsHi: [
        "14-अंकों का OTR ID (NSP OTR + AadhaarFaceRD ऐप से)",
        "वैध आय और जाति/श्रेणी प्रमाणपत्र (DigiLocker में)",
        "पिछली परीक्षा की मार्कशीट और फीस रसीद",
        "NPCI आधार-सीडेड बैंक खाता (केवल KYC काफी नहीं)"
      ],
      portalUrl: "https://scholarships.gov.in/",
      portalLabel: "scholarships.gov.in"
    },
    {
      id: "pragati",
      categories: ["education", "all"],
      eduStages: ["college", "technical", "school_elem", "school_high"],
      maxIncome: ["low", "mid", "upper_mid"],
      social: ["girl", "general_ews", "sc_st", "obc", "minority"],
      tagEn: "Girl Child & Technical",
      tagHi: "बालिका शिक्षा एवं तकनीकी",
      titleEn: "Pragati Scholarship, CBSE Udaan & Sukanya Samriddhi",
      titleHi: "प्रगति छात्रवृत्ति, CBSE उड़ान और सुकन्या समृद्धि योजना",
      descEn: "Targeted financial aid for girl students in technical/degree courses (Pragati via NSP) and long-term education savings (Sukanya Samriddhi Yojana).",
      descHi: "तकनीकी/इंजीनियरिंग पढ़ाई करने वाली छात्राओं के लिए प्रगति छात्रवृत्ति और बालिकाओं के भविष्य के लिए सुकन्या समृद्धि बचत योजना।",
      docsEn: [
        "Admission / Bonafide Certificate from technical institute",
        "Family Income Certificate (under scheme ceiling)",
        "10th / 12th Mark Sheets & Birth Certificate"
      ],
      docsHi: [
        "तकनीकी संस्थान से प्रवेश / बोनाफाइड प्रमाणपत्र",
        "पारिवारिक आय प्रमाणपत्र",
        "10वीं / 12वीं की मार्कशीट और जन्म प्रमाणपत्र"
      ],
      portalUrl: "https://scholarships.gov.in/",
      portalLabel: "scholarships.gov.in"
    },
    {
      id: "vidyalakshmi",
      categories: ["education", "all"],
      eduStages: ["college", "technical"],
      maxIncome: ["low", "mid", "upper_mid", "high"],
      social: ["general_ews", "sc_st", "obc", "minority", "girl"],
      tagEn: "Higher Education Aid",
      tagHi: "उच्च शिक्षा सहायता",
      titleEn: "PM-USHA & Vidya Lakshmi Education Loan Subsidy",
      titleHi: "PM-USHA एवं विद्या लक्ष्मी शिक्षा ऋण ब्याज सब्सिडी",
      descEn: "Higher education financial aid, fellowships, and interest subsidies on education loans through a single official portal.",
      descHi: "कॉलेज छात्रों के लिए उच्च शिक्षा सहायता, फेलोशिप और शिक्षा ऋण पर ब्याज सब्सिडी।",
      docsEn: [
        "College Admission Letter & Fee Structure",
        "Income Certificate (for interest subsidy)",
        "Academic Mark Sheets & ID Proof"
      ],
      docsHi: [
        "कॉलेज प्रवेश पत्र और शुल्क विवरण",
        "आय प्रमाणपत्र (ब्याज सब्सिडी के लिए)",
        "शैक्षणिक मार्कशीट और पहचान पत्र"
      ],
      portalUrl: "https://www.vidyalakshmi.co.in/",
      portalLabel: "vidyalakshmi.co.in"
    },
    {
      id: "rte",
      categories: ["education", "all"],
      eduStages: ["school_elem"],
      maxIncome: ["low", "mid"],
      social: ["general_ews", "sc_st", "obc", "minority", "girl"],
      tagEn: "School Admission",
      tagHi: "स्कूल प्रवेश (25% कोटा)",
      titleEn: "Right to Education (RTE) 25% Quota & PM POSHAN",
      titleHi: "शिक्षा का अधिकार (RTE) 25% कोटा और PM पोषण",
      descEn: "Free elementary schooling in private unaided schools for children from disadvantaged and economically weaker sections, plus Mid-Day Meal & free textbooks in govt/aided schools.",
      descHi: "आर्थिक रूप से कमजोर और वंचित वर्ग के बच्चों के लिए निजी स्कूलों में 25% मुफ्त सीटें, और सरकारी स्कूलों में मध्याह्न भोजन व मुफ्त किताबें।",
      docsEn: [
        "Child Birth Certificate",
        "Parent Income / EWS / Caste Certificate",
        "Address Proof (for neighbourhood school)"
      ],
      docsHi: [
        "बच्चे का जन्म प्रमाणपत्र",
        "अभिभावक का आय / EWS / जाति प्रमाणपत्र",
        "निवास प्रमाणपत्र"
      ],
      portalUrl: "https://dsel.education.gov.in/rte",
      portalLabel: "education.gov.in"
    },
    {
      id: "pmjay",
      categories: ["health", "all"],
      eduStages: ["family", "college", "school_high", "school_elem", "technical"],
      maxIncome: ["low", "mid"],
      social: ["general_ews", "sc_st", "obc", "minority", "girl"],
      tagEn: "Healthcare Insurance",
      tagHi: "स्वास्थ्य बीमा सुरक्षा",
      titleEn: "Ayushman Bharat (PM-JAY) Health Cover",
      titleHi: "आयुष्मान भारत (PM-JAY) स्वास्थ्य बीमा",
      descEn: "Cashless hospital treatment cover up to ₹5 Lakh per family per year at empanelled public and private hospitals. Check eligibility and hospital list online before visiting.",
      descHi: "पात्र परिवारों को सूचीबद्ध सरकारी और निजी अस्पतालों में प्रति वर्ष ₹5 लाख तक का मुफ्त कैशलेस इलाज।",
      docsEn: [
        "Ration Card / Family ID for eKYC check",
        "Verify empanelled hospital on official PM-JAY portal",
        "Complete Ayushman Card verification at hospital Ayushman Mitra desk"
      ],
      docsHi: [
        "राशन कार्ड / परिवार ID (पात्रता जांच हेतु)",
        "आधिकारिक PM-JAY पोर्टल पर अस्पताल सूची जांचें",
        "अस्पताल के आयुष्मान मित्र डेस्क पर कार्ड सत्यापन"
      ],
      portalUrl: "https://beneficiary.nha.gov.in/",
      portalLabel: "beneficiary.nha.gov.in"
    },
    {
      id: "welfare",
      categories: ["welfare", "all"],
      eduStages: ["family", "college", "school_high", "school_elem", "technical"],
      maxIncome: ["low", "mid"],
      social: ["general_ews", "sc_st", "obc", "minority", "girl"],
      tagEn: "Food, LPG & Housing",
      tagHi: "राशन, गैस और आवास",
      titleEn: "PDS Ration Card, Ujjwala LPG & PM Awas Yojana (PMAY)",
      titleHi: "PDS राशन कार्ड, उज्ज्वला गैस सब्सिडी और PM आवास योजना",
      descEn: "Subsidised food grains under PDS, clean cooking LPG support under Ujjwala Yojana, old-age/widow pensions, and housing support under PMAY.",
      descHi: "राशन कार्ड पर सस्ता अनाज, उज्ज्वला योजना के तहत LPG सब्सिडी, वृद्धावस्था/विधवा पेंशन और PM आवास सहायता।",
      docsEn: [
        "Family Ration Card / Income Certificate",
        "Bank Passbook linked for DBT subsidy",
        "Local Residence / Domicile Proof"
      ],
      docsHi: [
        "पारिवारिक राशन कार्ड / आय प्रमाणपत्र",
        "DBT सब्सिडी के लिए लिंक बैंक पासबुक",
        "स्थानीय निवास प्रमाणपत्र"
      ],
      portalUrl: "https://nfsa.gov.in/",
      portalLabel: "nfsa.gov.in"
    }
  ];

  const jingles = {
    hi: `पढ़ने का है मन, पर पैसों की है कमी? अब किसी की गलत बातों या एजेंट के चक्कर में मत आना कभी! <strong>नेशनल स्कॉलरशिप पोर्टल</strong> से मिलेगी पढ़ाई और किताबों की पूरी फीस, हर ज़रूरतमंद और मेहनती छात्र के लिए सरकार की है ये खास स्कीम! स्कूल हो या कॉलेज, हर वर्ग और परिवार के बच्चों को मिलता है सहारा, बिना किसी कटौती के सीधे बैंक खाते में आता है पैसा सारा! सही जानकारी के लिए आज ही <strong>scholarships.gov.in</strong> पर जाएं, या अपने स्कूल-कॉलेज के हेल्पडेस्क से फ्री मदद पाएं!`,
    en: `Big dreams to study, tight on fees? Skip the middlemen, apply with ease! The <strong>National Scholarship Portal</strong> pays your way, for school and college students every day! Whether merit, minority, or EWS pride, financial support is right on your side! Don’t guess—just log on to <strong>scholarships.gov.in</strong> today, or visit your college helpdesk right away!`
  };

  // Sensitive ID Guard: detects 12-digit Aadhaar-like sequences or 6-digit OTP mentions
  function containsSensitiveData(text) {
    if (!text) return false;
    const aadhaarLike = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
    const otpLike = /\b(otp|pin|password)\s*[:=-]?\s*\d{4,6}\b/i;
    return aadhaarLike.test(text) || otpLike.test(text);
  }

  function sanitizeIfSensitive(inputEl) {
    if (containsSensitiveData(inputEl.value)) {
      inputEl.value = "";
      alert(
        currentLang === "hi"
          ? "सुरक्षा चेतावनी: कृपया कभी भी आधार नंबर, OTP या बैंक पासवर्ड न लिखें। आपका इनपुट सुरक्षित रूप से साफ़ कर दिया गया है।"
          : "Privacy Shield Alert: Never enter Aadhaar numbers, OTPs, or bank passwords. Your input was automatically cleared for your safety."
      );
      return true;
    }
    return false;
  }

  // Apply language
  function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll(".lang-switch .lang-btn[data-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    renderMatchedSchemes();
  }

  // Stepper navigation
  function goToStep(stepNumber) {
    document.querySelectorAll(".stepper-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.step === String(stepNumber));
    });
    document.querySelectorAll(".step-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `step-${stepNumber}`);
    });
  }

  // Render Step 2 Matched Schemes
  function renderMatchedSchemes() {
    const need = document.getElementById("needCategory").value;
    const edu = document.getElementById("eduLevel").value;
    const income = document.getElementById("incomeBracket").value;
    const social = document.getElementById("socialCategory").value;
    const state = document.getElementById("stateSelect").value;

    const queryEl = document.getElementById("voiceQuery");
    sanitizeIfSensitive(queryEl);
    const qText = queryEl.value.toLowerCase();

    let matches = schemesCatalog.filter((s) => {
      const catOk = need === "all" || s.categories.includes(need);
      const eduOk = s.eduStages.includes(edu);
      const incOk = s.maxIncome.includes(income);
      const socOk = s.social.includes(social);
      if (s.id === "pragati" && social !== "girl" && edu !== "technical") {
        return false;
      }
      return catOk && eduOk && incOk && socOk;
    });

    // Keyword boost from natural query
    if (qText.includes("ayushman") || qText.includes("hospital") || qText.includes("health")) {
      matches = schemesCatalog.filter((s) => s.id === "pmjay" || matches.includes(s));
    } else if (qText.includes("ration") || qText.includes("ujjwala") || qText.includes("awas")) {
      matches = schemesCatalog.filter((s) => s.id === "welfare" || matches.includes(s));
    }

    if (matches.length === 0) {
      matches = [schemesCatalog[0], schemesCatalog[4]];
    }

    const summaryEl = document.getElementById("matchSummaryText");
    summaryEl.textContent =
      currentLang === "hi"
        ? `${state} के लिए आपकी प्रोफ़ाइल के अनुसार ${matches.length} सत्यापित योजनाएं मिलीं:`
        : `Found ${matches.length} verified official scheme matches for ${state}:`;

    const container = document.getElementById("matchedSchemesContainer");
    container.innerHTML = matches
      .map((s) => {
        const title = currentLang === "hi" ? s.titleHi : s.titleEn;
        const tag = currentLang === "hi" ? s.tagHi : s.tagEn;
        const desc = currentLang === "hi" ? s.descHi : s.descEn;
        const docs = currentLang === "hi" ? s.docsHi : s.docsEn;
        const docHeading = currentLang === "hi" ? "आवश्यक दस्तावेज़ चेकलिस्ट:" : "Required Document Checklist:";
        const linkLabel = currentLang === "hi" ? `आधिकारिक पोर्टल: ${s.portalLabel} ↗` : `Official Portal: ${s.portalLabel} ↗`;

        return `
          <article class="scheme-card">
            <div class="scheme-top">
              <h4>${title}</h4>
              <span class="scheme-tag">${tag}</span>
            </div>
            <p>${desc}</p>
            <div class="checklist">
              <div class="checklist-title">${docHeading}</div>
              ${docs
                .map(
                  (d) => `
                  <label class="check-item">
                    <input type="checkbox" />
                    <span>${d}</span>
                  </label>
                `
                )
                .join("")}
            </div>
            <a class="portal-link" href="${s.portalUrl}" target="_blank" rel="noopener noreferrer">${linkLabel}</a>
          </article>
        `;
      })
      .join("");
  }

  // Presets
  const presets = {
    college: {
      needCategory: "education",
      eduLevel: "college",
      incomeBracket: "mid",
      socialCategory: "obc",
      voiceQuery: "College student looking for NSP scholarship and DigiLocker checklist"
    },
    girl: {
      needCategory: "education",
      eduLevel: "technical",
      incomeBracket: "mid",
      socialCategory: "girl",
      voiceQuery: "Girl student in technical course looking for Pragati scholarship"
    },
    school: {
      needCategory: "education",
      eduLevel: "school_elem",
      incomeBracket: "low",
      socialCategory: "general_ews",
      voiceQuery: "Looking for RTE 25% quota free school admission"
    },
    family: {
      needCategory: "all",
      eduLevel: "family",
      incomeBracket: "low",
      socialCategory: "general_ews",
      voiceQuery: "Family needs Ayushman Bharat health card and ration support"
    }
  };

  document.querySelectorAll(".preset-chip[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = presets[btn.dataset.preset];
      if (!p) return;
      document.getElementById("needCategory").value = p.needCategory;
      document.getElementById("eduLevel").value = p.eduLevel;
      document.getElementById("incomeBracket").value = p.incomeBracket;
      document.getElementById("socialCategory").value = p.socialCategory;
      document.getElementById("voiceQuery").value = p.voiceQuery;
      goToStep(1);
    });
  });

  // Stepper & navigation events
  document.querySelectorAll(".stepper-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.step === "2") renderMatchedSchemes();
      goToStep(tab.dataset.step);
    });
  });

  document.getElementById("findSchemesBtn").addEventListener("click", () => {
    renderMatchedSchemes();
    goToStep(2);
  });

  document.getElementById("backToStep1Btn").addEventListener("click", () => goToStep(1));
  document.getElementById("goToStep3Btn").addEventListener("click", () => goToStep(3));
  document.getElementById("backToStep2Btn").addEventListener("click", () => goToStep(2));

  function clearSession() {
    document.getElementById("profileForm").reset();
    document.getElementById("matchedSchemesContainer").innerHTML = "";
    const chatWin = document.getElementById("chatWindow");
    chatWin.innerHTML = `<div class="msg bot">${i18n[currentLang].chatWelcome}</div>`;
    goToStep(1);
    document.getElementById("sessionStatusText").textContent =
      currentLang === "hi"
        ? "सेशन साफ़ हो गया! कोई भी व्यक्तिगत डेटा सेव नहीं किया गया।"
        : "Session cleared! Zero personal data retained.";
  }

  document.getElementById("clearSessionBtn").addEventListener("click", clearSession);
  document.getElementById("resetEndBtn").addEventListener("click", clearSession);

  // Voice Speech-to-Text (browser Web Speech API if available)
  document.getElementById("micBtn").addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert(
        currentLang === "hi"
          ? "इस ब्राउज़र में लाइव माइक समर्थित नहीं है—कृपया बॉक्स में टाइप करें।"
          : "Live microphone speech recognition is not supported in this browser—please type in the box."
      );
      return;
    }
    const rec = new SpeechRec();
    rec.lang = currentLang === "hi" ? "hi-IN" : "en-IN";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      const input = document.getElementById("voiceQuery");
      input.value = transcript;
      sanitizeIfSensitive(input);
    };
    rec.start();
  });

  // Conversational Mini-Bot
  function getBotReply(text) {
    const t = text.toLowerCase();
    if (t.includes("npci") || t.includes("bank") || t.includes("dbt") || t.includes("seed")) {
      return currentLang === "hi"
        ? "NPCI सीडिंग सामान्य बैंक KYC से अलग है। स्कॉलरशिप का पैसा (DBT) पाने के लिए अपनी बैंक शाखा में जाकर 'NPCI Aadhaar Seeding / Mapper' चालू करने का फॉर्म दें।"
        : "Standard bank KYC is NOT enough for NSP scholarships. Visit your bank branch and specifically ask for 'NPCI Aadhaar-Bank Seeding on the NPCI Mapper' so DBT payments do not bounce.";
    }
    if (t.includes("face") || t.includes("app") || t.includes("otr")) {
      return currentLang === "hi"
        ? "14-अंकों का OTR ID पाने के लिए Android फोन में 'NSP OTR' और 'UIDAI AadhaarFaceRD' दोनों ऐप इंस्टॉल करें और अच्छी रोशनी में फेस स्कैन पूरा करें।"
        : "To get your permanent 14-digit OTR ID, install BOTH the 'NSP OTR' app and the 'UIDAI AadhaarFaceRD' app on an Android phone, then complete the face scan in bright light.";
    }
    if (t.includes("mismatch") || t.includes("spelling") || t.includes("name") || t.includes("dob") || t.includes("digilocker")) {
      return currentLang === "hi"
        ? "आधार, मार्कशीट और आय/जाति प्रमाणपत्र में नाम की स्पेलिंग और जन्मतिथि बिल्कुल एक जैसी होनी चाहिए, वरना DigiLocker सत्यापन फेल हो सकता है। आवेदन के पहले इन्हें सुधार लें और जमा करने के बाद कॉलेज नोडल अधिकारी (INO) को बताएं।"
        : "Minor spelling or Date-of-Birth differences across Aadhaar, mark sheets, and income/caste certificates cause automatic DigiLocker rejections. Match them identically before applying, and notify your college Nodal Officer (INO) for L1 approval.";
    }
    if (t.includes("ayushman") || t.includes("pmjay") || t.includes("hospital")) {
      return currentLang === "hi"
        ? "आयुष्मान भारत (PM-JAY) पात्रता और नजदीकी सूचीबद्ध अस्पताल की जानकारी आधिकारिक पोर्टल beneficiary.nha.gov.in पर जांचें। किसी एजेंट को पैसे न दें।"
        : "Check Ayushman Bharat (PM-JAY) eligibility and empanelled hospitals strictly on beneficiary.nha.gov.in or at a hospital's Ayushman Mitra desk—never pay middlemen.";
    }
    return currentLang === "hi"
      ? "आप ऊपर दिए गए 3-चरणीय हेल्पर से अपनी पात्रता जांच सकते हैं। मुख्य नियम: पहले scholarships.gov.in पर OTR बनाएं, फिर FaceAuth करें, DigiLocker से दस्तावेज़ जोड़ें और NPCI बैंक सीडिंग पक्की करें।"
      : "You can use the 3-step helper above to match schemes! Remember the 4 key NSP stages: (1) Generate OTR on scholarships.gov.in, (2) FaceAuth via NSP OTR + AadhaarFaceRD apps, (3) Upload via DigiLocker, (4) Confirm NPCI bank seeding & college L1 approval.";
  }

  function addChatMessage(text, who) {
    const win = document.getElementById("chatWindow");
    const div = document.createElement("div");
    div.className = `msg ${who}`;
    div.textContent = text;
    win.appendChild(div);
    win.scrollTop = win.scrollHeight;
  }

  function handleChatSend(customText) {
    const input = document.getElementById("chatInput");
    if (!customText && sanitizeIfSensitive(input)) return;
    const msg = (customText || input.value).trim();
    if (!msg) return;
    addChatMessage(msg, "user");
    if (!customText) input.value = "";
    setTimeout(() => addChatMessage(getBotReply(msg), "bot"), 180);
  }

  document.getElementById("chatSendBtn").addEventListener("click", () => handleChatSend());
  document.getElementById("chatInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleChatSend();
    }
  });

  document.querySelectorAll(".chat-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleChatSend(btn.textContent);
    });
  });

  // Jingle switcher & speech synthesis
  function renderJingle() {
    document.getElementById("jingleText").innerHTML = jingles[currentJingleLang];
    document.querySelectorAll(".jingle-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.jlang === currentJingleLang);
    });
  }

  document.querySelectorAll(".jingle-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentJingleLang = tab.dataset.jlang;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      renderJingle();
    });
  });

  document.getElementById("playJingleBtn").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const plain = document.getElementById("jingleText").textContent;
    const utter = new SpeechSynthesisUtterance(plain);
    utter.lang = currentJingleLang === "hi" ? "hi-IN" : "en-IN";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  });

  document.getElementById("stopJingleBtn").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  // Copy 148-word answer
  document.getElementById("copyAnswerBtn").addEventListener("click", async () => {
    const rawText = document.getElementById("answer150Text").innerText.trim();
    try {
      await navigator.clipboard.writeText(rawText);
      const btn = document.getElementById("copyAnswerBtn");
      const old = btn.textContent;
      btn.textContent = "✓ Copied!";
      setTimeout(() => (btn.textContent = old), 1800);
    } catch {
      alert("Select and copy the text box manually.");
    }
  });

  // Language toggle buttons
  document.querySelectorAll(".lang-switch .lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // Initialize
  renderJingle();
  renderMatchedSchemes();
})();
