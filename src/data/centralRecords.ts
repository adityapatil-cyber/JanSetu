import { CivicRecord } from '../types/jansetu';

export const CENTRAL_RECORDS: CivicRecord[] = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN Samman Nidhi',
    hindiTitle: 'पीएम-किसान सम्मान निधि',
    kind: 'central-scheme',
    sector: 'Agriculture',
    jurisdiction: 'Central',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Direct income support of ₹6,000 per year in three equal four-monthly instalments of ₹2,000 transferred directly into Aadhaar-seeded bank accounts of eligible landholding farmer families across India.',
    benefitOrMandate: '₹6,000 / year Direct Benefit Transfer',
    deadlineOrCadence: '3 Instalments Annually · e-KYC Mandatory',
    officialPortalName: 'pmkisan.gov.in',
    officialUrl: 'https://pmkisan.gov.in',
    lastVerified: '2026-11-28',
    beneficiaryGroups: ['Farmers', 'Rural Households'],
    eligibilitySummary: [
      'Landholding farmer family with cultivable land recorded in state land records.',
      'Valid Aadhaar linked with active bank account (NPCI mapper enabled).',
      'Excludes institutional landholders, constitutional post holders, and income-tax payers.',
    ],
    eligibilityQuiz: [
      {
        id: 'land',
        question: 'Does your family hold cultivable agricultural land in official state land records?',
        options: [
          { label: 'Yes, recorded cultivable land', value: 'yes', qualifies: true },
          { label: 'No agricultural landholding', value: 'no', qualifies: false, note: 'PM-KISAN requires cultivable land ownership in revenue records.' },
        ],
      },
      {
        id: 'tax',
        question: 'Did any family member pay Income Tax in the last assessment year?',
        options: [
          { label: 'No, not an income-tax payer', value: 'no-tax', qualifies: true },
          { label: 'Yes, paid Income Tax', value: 'yes-tax', qualifies: false, note: 'Income-tax paying households are excluded from PM-KISAN.' },
        ],
      },
      {
        id: 'ekyc',
        question: 'Is your Aadhaar seeded with your bank account for DBT?',
        options: [
          { label: 'Yes, Aadhaar + Bank linked', value: 'linked', qualifies: true },
          { label: 'Not yet linked', value: 'pending', qualifies: true, note: 'Eligible once you complete e-KYC and Aadhaar bank seeding.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Verify Land Record (Bhulekh / RoR)', detail: 'Confirm your Khata/Khasra land mutation matches your Aadhaar name.', documentRequired: 'Land Ownership RoR / Khatauni' },
      { id: 's2', title: 'Complete PM-KISAN e-KYC', detail: 'Use OTP e-KYC on pmkisan.gov.in or biometric e-KYC at nearest CSC.', documentRequired: 'Aadhaar Card & Mobile' },
      { id: 's3', title: 'Enable NPCI Aadhaar Seeding', detail: 'Ensure your bank account is mapped for Direct Benefit Transfer (DBT).', documentRequired: 'Bank Passbook' },
      { id: 's4', title: 'Track Instalment Status', detail: 'Check Beneficiary Status on pmkisan.gov.in using registration number.' },
    ],
    requiredDocuments: ['Aadhaar Card', 'Landholding Papers (RoR / Khatauni)', 'Aadhaar-seeded Bank Passbook'],
  },
  {
    id: 'ayushman-pmjay',
    title: 'Ayushman Bharat PM-JAY & Vaya Vandana',
    hindiTitle: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना',
    kind: 'central-scheme',
    sector: 'Healthcare',
    jurisdiction: 'Central',
    ministry: 'Ministry of Health & Family Welfare (NHA)',
    summary:
      'Cashless secondary and tertiary hospitalization cover up to ₹5 lakh per family per year across empanelled public and private hospitals, plus dedicated ₹5 lakh top-up cover for all senior citizens aged 70 and above.',
    benefitOrMandate: '₹5,00,000 / year Cashless Hospitalization',
    deadlineOrCadence: 'Open Year-Round · Instant Ayushman Card',
    officialPortalName: 'beneficiary.nha.gov.in',
    officialUrl: 'https://beneficiary.nha.gov.in',
    lastVerified: '2026-11-30',
    beneficiaryGroups: ['Senior Citizens (70+)', 'Low-Income Families', 'ASHA / Workers'],
    eligibilitySummary: [
      'SECC-2011 deprived rural/urban families or active NFSA ration card holders in participating states.',
      'All Indian citizens aged 70 years and above regardless of income under Vaya Vandana Card.',
      'Covers 1,949+ medical & surgical packages including pre-existing conditions from day one.',
    ],
    eligibilityQuiz: [
      {
        id: 'age70',
        question: 'Is the beneficiary aged 70 years or above?',
        options: [
          { label: 'Yes, 70+ years old', value: '70plus', qualifies: true },
          { label: 'Under 70 years old', value: 'under70', qualifies: true, note: 'Must qualify under SECC-2011, NFSA Ration Card, or State Health Scheme.' },
        ],
      },
      {
        id: 'secc',
        question: 'If under 70, does your household appear in SECC-2011 or hold an eligible NFSA/State ration card?',
        options: [
          { label: 'Yes / Aged 70+ already', value: 'yes', qualifies: true },
          { label: 'No eligible ration/SECC record', value: 'no', qualifies: false, note: 'Under-70 households without SECC/NFSA linkage may check state-specific universal health schemes.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Check Beneficiary Eligibility', detail: 'Visit beneficiary.nha.gov.in and verify via mobile OTP or Aadhaar.', documentRequired: 'Aadhaar Card' },
      { id: 's2', title: 'Generate Ayushman Card e-KYC', detail: 'Complete photo capture and Aadhaar OTP/biometric verification.' },
      { id: 's3', title: 'Locate Empanelled Hospital', detail: 'Search nearest empanelled hospital on hospitals.pmjay.gov.in before admission.' },
    ],
    requiredDocuments: ['Aadhaar Card', 'Ration Card / NFSA Family ID', 'Registered Mobile Number'],
  },
  {
    id: 'pm-surya-ghar',
    title: 'PM Surya Ghar: Muft Bijli Yojana',
    hindiTitle: 'पीएम सूर्य घर: मुफ्त बिजली योजना',
    kind: 'central-scheme',
    sector: 'Housing & Urban',
    jurisdiction: 'Central',
    ministry: 'Ministry of New & Renewable Energy',
    summary:
      'Central financial subsidy of up to ₹78,000 for residential rooftop solar installations (1 kW to 3 kW+), enabling households to generate up to 300 units of free electricity monthly and sell surplus power to DISCOMs.',
    benefitOrMandate: 'Up to ₹78,000 Direct Subsidy',
    deadlineOrCadence: 'Active National Portal · Net-Metering Sync',
    officialPortalName: 'pmsuryaghar.gov.in',
    officialUrl: 'https://pmsuryaghar.gov.in',
    lastVerified: '2026-11-29',
    beneficiaryGroups: ['Homeowners', 'Urban & Rural Households'],
    eligibilitySummary: [
      'Indian citizen owning a residential house with a valid domestic electricity connection.',
      'Subsidy structure: ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW or higher.',
      'Installation must be completed through an empanelled vendor registered with your local DISCOM.',
    ],
    eligibilityQuiz: [
      {
        id: 'roof',
        question: 'Do you own a residential house with usable roof space and a domestic electricity meter?',
        options: [
          { label: 'Yes, residential owner with meter', value: 'yes', qualifies: true },
          { label: 'No roof access or commercial meter only', value: 'no', qualifies: false, note: 'Domestic residential electricity connection is required.' },
        ],
      },
      {
        id: 'prior',
        question: 'Have you previously availed a central rooftop solar subsidy on this electricity meter?',
        options: [
          { label: 'No prior solar subsidy', value: 'no-prior', qualifies: true },
          { label: 'Yes, already claimed', value: 'claimed', qualifies: false, note: 'Subsidy is permitted once per residential consumer number.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Register Consumer Number', detail: 'Select your State & Electricity Distribution Company on pmsuryaghar.gov.in.', documentRequired: 'Latest Electricity Bill' },
      { id: 's2', title: 'Obtain DISCOM Technical Feasibility', detail: 'Submit rooftop application and await online DISCOM feasibility clearance.' },
      { id: 's3', title: 'Install via Empanelled Vendor & Net Meter', detail: 'Upload plant commissioning report and bank details for DBT subsidy.' },
    ],
    requiredDocuments: ['Electricity Consumer Bill', 'Aadhaar Card', 'Bank Account Details', 'Property Ownership Proof'],
  },
  {
    id: 'mudra-yojana',
    title: 'Pradhan Mantri MUDRA Yojana (PMMY)',
    hindiTitle: 'प्रधानमंत्री मुद्रा योजना',
    kind: 'central-scheme',
    sector: 'MSME & Business',
    jurisdiction: 'Central',
    ministry: 'Ministry of Finance (DFS)',
    summary:
      'Collateral-free institutional credit up to ₹20 lakh (including Shishu up to ₹50k, Kishore up to ₹5L, Tarun up to ₹10L, and Tarun Plus up to ₹20L for repeat borrowers) for micro and small non-farm enterprises.',
    benefitOrMandate: 'Up to ₹20,00,000 Collateral-Free Credit',
    deadlineOrCadence: 'Continuous · JanSamarth Unified Portal',
    officialPortalName: 'jansamarth.in',
    officialUrl: 'https://www.jansamarth.in',
    lastVerified: '2026-11-27',
    beneficiaryGroups: ['Micro Entrepreneurs', 'Artisans', 'Shopkeepers'],
    eligibilitySummary: [
      'Non-corporate, non-farm income-generating micro enterprise (manufacturing, trading, services, or allied agri).',
      'Clean repayment history with no default to any bank or NBFC.',
      'Tarun Plus (₹10L–₹20L) applies to borrowers who successfully repaid previous Tarun loans.',
    ],
    eligibilityQuiz: [
      {
        id: 'enterprise',
        question: 'Is your credit requirement for a non-farm business, shop, service, or small manufacturing unit?',
        options: [
          { label: 'Yes, micro/small business activity', value: 'yes', qualifies: true },
          { label: 'Personal consumption loan only', value: 'personal', qualifies: false, note: 'MUDRA funds strictly income-generating business activities.' },
        ],
      },
      {
        id: 'credit',
        question: 'Do you have any unresolved loan default with banks or MFIs?',
        options: [
          { label: 'No defaults (clean record)', value: 'clean', qualifies: true },
          { label: 'Active loan default', value: 'default', qualifies: false, note: 'Existing defaults disqualify new MUDRA sanctions.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Register Udyam Assist / Udyam Portal', detail: 'Obtain free Udyam Registration Number for MSME recognition.', documentRequired: 'Aadhaar & PAN' },
      { id: 's2', title: 'Apply via JanSamarth Portal', detail: 'Compare interest offers from PSU and private banks under Business Activity Loan.' },
      { id: 's3', title: 'Submit Project & KYC Documents', detail: 'Complete branch verification and sign collateral-free loan agreement.' },
    ],
    requiredDocuments: ['PAN & Aadhaar Card', 'Udyam Registration Certificate', 'Business Plan / Equipment Quotation', '6-Month Bank Statement'],
  },
  {
    id: 'pm-vishwakarma',
    title: 'PM Vishwakarma Scheme',
    hindiTitle: 'पीएम विश्वकर्मा योजना',
    kind: 'central-scheme',
    sector: 'MSME & Business',
    jurisdiction: 'Central',
    ministry: 'Ministry of Micro, Small & Medium Enterprises',
    summary:
      'End-to-end support for 18 traditional artisan trades (carpenters, goldsmiths, potters, tailors, masons, cobblers, etc.) offering official ID card, ₹15,000 toolkit e-voucher, skill stipend, and 5% concessional loans up to ₹3 lakh.',
    benefitOrMandate: '₹15,000 Toolkit + ₹3 Lakh @ 5% Credit',
    deadlineOrCadence: 'Open Year-Round · Gram Panchayat / ULB Verification',
    officialPortalName: 'pmvishwakarma.gov.in',
    officialUrl: 'https://pmvishwakarma.gov.in',
    lastVerified: '2026-11-26',
    beneficiaryGroups: ['Traditional Artisans', 'Self-Employed Craftspeople'],
    eligibilitySummary: [
      'Artisan or craftsperson aged 18+ working with hands and tools in one of 18 notified trades.',
      'Not availed PMEGP, PM SVANidhi, or MUDRA loans in the past 5 years.',
      'Not in government service; limited to one member per family.',
    ],
    eligibilityQuiz: [
      {
        id: 'trade',
        question: 'Do you practice one of the 18 traditional artisan trades (e.g., carpentry, tailoring, pottery, masonry, blacksmithing)?',
        options: [
          { label: 'Yes, notified artisan trade', value: 'yes', qualifies: true },
          { label: 'No, other occupation', value: 'no', qualifies: false, note: 'Limited to the 18 notified Vishwakarma trades.' },
        ],
      },
      {
        id: 'age18',
        question: 'Are you 18 years or older and not a government employee?',
        options: [
          { label: 'Yes, 18+ self-employed artisan', value: 'yes', qualifies: true },
          { label: 'Under 18 or government employee', value: 'no', qualifies: false, note: 'Government employees and their family members are excluded.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Biometric Registration at CSC', detail: 'Apply at nearest Common Service Centre with Aadhaar & Ration Card.' },
      { id: 's2', title: '3-Stage Local Verification', detail: 'Gram Panchayat / ULB, District Committee, and State Screening approval.' },
      { id: 's3', title: 'Complete 5-Day Skill Training', detail: 'Receive ₹500/day stipend and ₹15,000 toolkit e-voucher post training.' },
    ],
    requiredDocuments: ['Aadhaar Card', 'Ration Card', 'Bank Account Passbook', 'Skill Trade Declaration'],
  },
  {
    id: 'nsp-scholarships',
    title: 'National Scholarship Portal (NSP) One-Time Registration',
    hindiTitle: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP OTR)',
    kind: 'central-scheme',
    sector: 'Education',
    jurisdiction: 'Central',
    ministry: 'Ministry of Electronics & IT / Education',
    summary:
      'Unified gateway for Central, UGC, AICTE, and State pre-matric, post-matric, and merit-cum-means scholarships with lifetime One-Time Registration (OTR) ID and Aadhaar face-authentication.',
    benefitOrMandate: '₹12,000 – ₹82,000 / year Tuition & Stipend',
    deadlineOrCadence: 'Annual Cycle · Oct–Dec Fresh & Renewal',
    officialPortalName: 'scholarships.gov.in',
    officialUrl: 'https://scholarships.gov.in',
    lastVerified: '2026-11-29',
    beneficiaryGroups: ['School Students', 'College & Technical Students'],
    eligibilitySummary: [
      'Permanent OTR (14-digit) number mandatory via Aadhaar face authentication.',
      'Income ceiling typically ₹2.5 lakh – ₹8 lakh depending on Central/UGC/AICTE scheme.',
      'Minimum 50%–60% in prior qualifying examination and active AISHE/UDISE+ institution enrollment.',
    ],
    eligibilityQuiz: [
      {
        id: 'enrolled',
        question: 'Are you currently enrolled in a recognized school (UDISE+) or college (AISHE)?',
        options: [
          { label: 'Yes, enrolled in recognized institution', value: 'yes', qualifies: true },
          { label: 'Not currently enrolled', value: 'no', qualifies: false, note: 'Active enrollment verified by institution nodal officer is mandatory.' },
        ],
      },
      {
        id: 'otr',
        question: 'Have you generated your lifetime NSP One-Time Registration (OTR) ID?',
        options: [
          { label: 'Yes / Ready to generate OTR', value: 'ready', qualifies: true },
          { label: 'No Aadhaar / guardian Aadhaar available', value: 'no-id', qualifies: false, note: 'Aadhaar or EID is needed for NSP OTR generation.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Generate 14-digit OTR ID', detail: 'Download NSP OTR app and complete Aadhaar face-authentication.', documentRequired: 'Aadhaar Card' },
      { id: 's2', title: 'Submit Scheme Application', detail: 'Log into scholarships.gov.in with OTR and upload bonafide/income certificates.' },
      { id: 's3', title: 'Institute & District Nodal Verification', detail: 'Confirm your school/college Nodal Officer verifies your form before deadline.' },
    ],
    requiredDocuments: ['NSP OTR ID & Aadhaar', 'Previous Marksheet', 'Family Income Certificate', 'Institute Bonafide Certificate'],
  },
  {
    id: 'sukanya-samriddhi',
    title: 'Sukanya Samriddhi Yojana (SSY)',
    hindiTitle: 'सुकन्या समृद्धि योजना',
    kind: 'central-scheme',
    sector: 'Women & Child',
    jurisdiction: 'Central',
    ministry: 'Ministry of Finance',
    summary:
      'Government-backed small savings scheme for the girl child offering sovereign-guaranteed 8.2% p.a. tax-free interest (EEE status) and Section 80C deduction up to ₹1.5 lakh for higher education and marriage.',
    benefitOrMandate: '8.2% Tax-Free Compound Interest (EEE)',
    deadlineOrCadence: 'Minimum ₹250 Deposit per Financial Year',
    officialPortalName: 'indiapost.gov.in',
    officialUrl: 'https://www.indiapost.gov.in',
    lastVerified: '2026-11-25',
    beneficiaryGroups: ['Parents of Girl Child (<10 yrs)'],
    eligibilitySummary: [
      'Account can be opened by parents/legal guardian for a girl child below 10 years of age.',
      'Maximum two accounts per family (three in case of twin/triplet girls).',
      'Annual deposit between ₹250 and ₹1,50,000 per financial year.',
    ],
    eligibilityQuiz: [
      {
        id: 'girl-age',
        question: 'Is the girl child currently below 10 years of age?',
        options: [
          { label: 'Yes, under 10 years old', value: 'under10', qualifies: true },
          { label: '10 years or older', value: 'over10', qualifies: false, note: 'New SSY accounts must be opened before the girl child turns 10.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Prepare Child Birth Certificate & Guardian KYC', detail: 'Collect birth certificate of the girl child and parent PAN/Aadhaar.' },
      { id: 's2', title: 'Open Account at Post Office or Authorised Bank', detail: 'Deposit initial ₹250–₹1,50,000 via Form SSY-1.' },
      { id: 's3', title: 'Maintain Annual Deposit', detail: 'Deposit at least ₹250 before 31 March each financial year to avoid default.' },
    ],
    requiredDocuments: ['Girl Child Birth Certificate', 'Parent/Guardian Aadhaar & PAN', 'Passport Photographs'],
  },
  {
    id: 'pmay-urban-2',
    title: 'Pradhan Mantri Awas Yojana – Urban 2.0',
    hindiTitle: 'प्रधानमंत्री आवास योजना (शहरी 2.0)',
    kind: 'central-scheme',
    sector: 'Housing & Urban',
    jurisdiction: 'Central',
    ministry: 'Ministry of Housing & Urban Affairs',
    summary:
      'Housing financial assistance and Interest Subsidy Scheme (ISS) for urban EWS, LIG, and MIG families who do not own a pucca house anywhere in India, delivered through BLC, AHP, ARH, and ISS verticals.',
    benefitOrMandate: 'Up to ₹1.80L – ₹2.50L Central Assistance',
    deadlineOrCadence: 'Phase 2.0 Active · Unified Web Portal',
    officialPortalName: 'pmaymis.gov.in',
    officialUrl: 'https://pmaymis.gov.in',
    lastVerified: '2026-11-28',
    beneficiaryGroups: ['Urban EWS/LIG/MIG Families'],
    eligibilitySummary: [
      'Family (husband, wife, unmarried children) must not own a pucca house anywhere in India.',
      'Annual household income: EWS up to ₹3L, LIG ₹3L–₹6L, MIG ₹6L–₹9L (for ISS).',
      'Must not have availed any Central/State housing scheme benefit in the past 20 years.',
    ],
    eligibilityQuiz: [
      {
        id: 'pucca',
        question: 'Does any member of your household already own a pucca house in India?',
        options: [
          { label: 'No pucca house owned', value: 'no-house', qualifies: true },
          { label: 'Yes, already own a pucca house', value: 'owns', qualifies: false, note: 'PMAY-U 2.0 is restricted to families without a pucca home.' },
        ],
      },
      {
        id: 'income-urban',
        question: 'Is your annual household income ₹9 lakh or below?',
        options: [
          { label: 'Yes, ₹9 lakh or below', value: 'eligible-inc', qualifies: true },
          { label: 'Above ₹9 lakh', value: 'above', qualifies: false, note: 'Income cap for PMAY-U 2.0 ISS/BLC is ₹9 lakh p.a.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Complete Online Eligibility Check on PMAY-U 2.0', detail: 'Use pmay-urban.gov.in Unified Portal with Aadhaar authentication.' },
      { id: 's2', title: 'Select Vertical (BLC / AHP / ISS)', detail: 'Choose Beneficiary-Led Construction or Home Loan Interest Subsidy.' },
      { id: 's3', title: 'ULB Inspection & Geo-Tagging', detail: 'Complete Urban Local Body verification for tranche release.' },
    ],
    requiredDocuments: ['Aadhaar of All Family Members', 'Income Certificate', 'Land Document (for BLC) or Loan Sanction Letter (for ISS)'],
  },
  {
    id: 'apy-pension',
    title: 'Atal Pension Yojana (APY)',
    hindiTitle: 'अटल पेंशन योजना',
    kind: 'central-scheme',
    sector: 'Social Security',
    jurisdiction: 'Central',
    ministry: 'Ministry of Finance (PFRDA)',
    summary:
      'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganised sector workers, with full spouse continuation and nominee corpus return.',
    benefitOrMandate: '₹1,000 – ₹5,000 / month Guaranteed Pension',
    deadlineOrCadence: 'Auto-Debit Monthly / Quarterly / Half-Yearly',
    officialPortalName: 'npscra.nsdl.co.in',
    officialUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    lastVerified: '2026-11-24',
    beneficiaryGroups: ['Unorganised Workers', 'Adults 18–40 yrs'],
    eligibilitySummary: [
      'Indian citizen aged between 18 and 40 years with a savings bank or post office account.',
      'Must NOT be an Income Tax payer at the time of joining (effective Oct 2022 rule).',
    ],
    eligibilityQuiz: [
      {
        id: 'age1840',
        question: 'Are you between 18 and 40 years old and NOT an income tax payer?',
        options: [
          { label: 'Yes, aged 18–40 & non-taxpayer', value: 'yes', qualifies: true },
          { label: 'Over 40 or Income Tax payer', value: 'no', qualifies: false, note: 'Entry age is 18–40 and income-tax payers are ineligible to open new APY accounts.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Visit Savings Bank Branch or NetBanking', detail: 'Request APY enrollment linked to your savings account.' },
      { id: 's2', title: 'Choose Pension Slab & Nominee', detail: 'Select ₹1,000 to ₹5,000 monthly pension and register spouse/nominee.' },
    ],
    requiredDocuments: ['Savings Bank Account', 'Aadhaar Card', 'Mobile Number'],
  },
  // NATIONAL POLICIES
  {
    id: 'nep-2020',
    title: 'National Education Policy (NEP) & APAAR One Nation One Student ID',
    hindiTitle: 'राष्ट्रीय शिक्षा नीति (NEP) एवं अपार आईडी',
    kind: 'policy',
    sector: 'Education',
    jurisdiction: 'Central',
    ministry: 'Ministry of Education',
    summary:
      'Comprehensive national framework introducing 5+3+3+4 schooling, Academic Bank of Credits (ABC), multiple entry/exit in higher education, and APAAR digital academic locker for lifelong credit portability.',
    benefitOrMandate: 'ABC Credit Transfer & APAAR Digital Locker',
    deadlineOrCadence: 'Active National Rollout Across Schools & HEIs',
    officialPortalName: 'abc.gov.in',
    officialUrl: 'https://www.abc.gov.in',
    lastVerified: '2026-11-29',
    beneficiaryGroups: ['Students', 'Schools & Universities'],
    eligibilitySummary: [
      'Applies to all recognized schools, colleges, and autonomous skill institutions across India.',
      'Students generate APAAR ID via DigiLocker with parental consent (for minors).',
    ],
    eligibilityQuiz: [
      {
        id: 'student-abc',
        question: 'Are you studying in a school or university participating in DigiLocker / ABC?',
        options: [
          { label: 'Yes, student in India', value: 'yes', qualifies: true },
          { label: 'Not a student', value: 'no', qualifies: false, note: 'APAAR & ABC are tailored for active school and higher-ed learners.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Sign In to DigiLocker', detail: 'Create or verify DigiLocker using Aadhaar-linked mobile number.' },
      { id: 's2', title: 'Generate APAAR / ABC ID', detail: 'Select your institution and issue your 12-digit Academic Bank of Credits ID.' },
    ],
    requiredDocuments: ['Aadhaar Card', 'School/College Enrollment ID', 'DigiLocker Account'],
  },
  {
    id: 'dpdp-act-policy',
    title: 'Digital Personal Data Protection (DPDP) Act Compliance Framework',
    hindiTitle: 'डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम नीति',
    kind: 'policy',
    sector: 'Taxation & Legal',
    jurisdiction: 'Central',
    ministry: 'Ministry of Electronics & Information Technology (MeitY)',
    summary:
      'India’s statutory data governance framework establishing citizen rights over personal digital data—requiring explicit consent notices, purpose limitation, breach reporting, and grievance redressal by Data Fiduciaries.',
    benefitOrMandate: 'Citizen Consent Rights & Fiduciary Duties',
    deadlineOrCadence: 'Statutory Framework · MeitY Rules',
    officialPortalName: 'meity.gov.in',
    officialUrl: 'https://www.meity.gov.in',
    lastVerified: '2026-11-20',
    beneficiaryGroups: ['Citizens', 'Startups & Digital Businesses'],
    eligibilitySummary: [
      'Protects every Data Principal (resident) whose personal data is processed digitally in India.',
      'Applies to all digital platforms, MSMEs, apps, and enterprises collecting Indian user data.',
    ],
    eligibilityQuiz: [
      {
        id: 'role-dpdp',
        question: 'Are you checking your citizen data rights or business compliance obligations?',
        options: [
          { label: 'Digital business / platform collecting data', value: 'fiduciary', qualifies: true },
          { label: 'Citizen exercising consent/erasure rights', value: 'citizen', qualifies: true },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Audit Personal Data Collection Forms', detail: 'Provide clear itemised consent notices in English or 22 Schedule VIII languages.' },
      { id: 's2', title: 'Designate Grievance Contact', detail: 'Publish Data Protection Officer / grievance redressal contact visibly.' },
    ],
    requiredDocuments: ['Privacy & Consent Notice', 'Data Breach Response SOP'],
  },
  // STATUTORY COMPLIANCES
  {
    id: 'gst-return-compliance',
    title: 'GST Registration & GSTR-1 / GSTR-3B Monthly/QRMP Filing',
    hindiTitle: 'जीएसटी पंजीकरण एवं रिटर्न अनुपालन',
    kind: 'compliance',
    sector: 'Taxation & Legal',
    jurisdiction: 'Central',
    ministry: 'Central Board of Indirect Taxes & Customs (CBIC)',
    summary:
      'Mandatory Goods and Services Tax registration (turnover > ₹40L goods / ₹20L services, lower in special category states) and periodic return filing with e-Invoicing and Input Tax Credit reconciliation.',
    benefitOrMandate: 'Statutory Tax Compliance · Avoid ₹50/day Late Fee',
    deadlineOrCadence: 'GSTR-1: 11th | GSTR-3B: 20th Monthly (or QRMP)',
    officialPortalName: 'gst.gov.in',
    officialUrl: 'https://www.gst.gov.in',
    lastVerified: '2026-12-01',
    beneficiaryGroups: ['MSMEs', 'Traders', 'Service Providers'],
    eligibilitySummary: [
      'Mandatory if aggregate annual turnover exceeds ₹40L (goods) or ₹20L (services), or ₹10L/₹20L in notified states.',
      'Mandatory regardless of turnover for interstate supplies and e-commerce sellers.',
    ],
    eligibilityQuiz: [
      {
        id: 'turnover',
        question: 'Does your business cross the GST threshold (₹20L services / ₹40L goods) or sell interstate/online?',
        options: [
          { label: 'Yes, threshold crossed or interstate', value: 'yes', qualifies: true },
          { label: 'Below threshold & local only', value: 'voluntary', qualifies: false, note: 'GST registration is optional below threshold for local intra-state trade.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'File GSTR-1 Outward Supplies', detail: 'Report all B2B & B2C invoices by the 11th of the following month (or 13th under QRMP).' },
      { id: 's2', title: 'Reconcile GSTR-2B Input Tax Credit', detail: 'Match vendor invoices against auto-drafted GSTR-2B before payment.' },
      { id: 's3', title: 'Submit GSTR-3B & Pay Net Liability', detail: 'Offset ITC and pay balance GST via PMT-06 challan by the 20th (or 22nd/24th QRMP).' },
    ],
    requiredDocuments: ['PAN & Aadhaar of Proprietor/Directors', 'Business Address Electricity Bill / Rent Agreement', 'Bank Account Cancelled Cheque'],
  },
  {
    id: 'itr-efiling-compliance',
    title: 'Income Tax Return (ITR) Filing & PAN-Aadhaar Linking',
    hindiTitle: 'आयकर रिटर्न (ITR) एवं पैन-आधार लिंकिंग',
    kind: 'compliance',
    sector: 'Taxation & Legal',
    jurisdiction: 'Central',
    ministry: 'Income Tax Department (CBDT)',
    summary:
      'Annual income tax return filing (ITR-1 to ITR-4) reconciled with Form 26AS and Annual Information Statement (AIS), plus mandatory PAN-Aadhaar linking to prevent PAN inoperation and higher TDS.',
    benefitOrMandate: 'Avoid ₹5,000 Late Fee (Sec 234F) & 20% TDS',
    deadlineOrCadence: '31 July (Non-Audit) · 31 Oct (Audit) Annually',
    officialPortalName: 'incometax.gov.in',
    officialUrl: 'https://www.incometax.gov.in',
    lastVerified: '2026-12-01',
    beneficiaryGroups: ['Salaried Individuals', 'Freelancers', 'Businesses'],
    eligibilitySummary: [
      'Mandatory when gross total income exceeds basic exemption limit (₹3L under New Regime, or higher thresholds).',
      'Required even below threshold for high-value bank deposits, foreign assets, or claiming TDS refunds.',
    ],
    eligibilityQuiz: [
      {
        id: 'pan-link',
        question: 'Is your PAN linked with Aadhaar and is annual gross income above basic exemption or has TDS deducted?',
        options: [
          { label: 'Yes, filing or refund due', value: 'yes', qualifies: true },
          { label: 'No taxable income and zero TDS', value: 'exempt', qualifies: false, note: 'Filing is optional unless specified high-value financial criteria apply.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Verify PAN-Aadhaar Link Status', detail: 'Check "Link Aadhaar Status" on incometax.gov.in Quick Links.' },
      { id: 's2', title: 'Download AIS & Form 26AS', detail: 'Cross-check salary, interest, and dividend entries before filing.' },
      { id: 's3', title: 'File & e-Verify ITR within 30 Days', detail: 'Complete Aadhaar OTP e-verification; unverified ITRs are treated as invalid.' },
    ],
    requiredDocuments: ['PAN & Aadhaar Card', 'Form 16 / Salary Slips', 'AIS & TIS Statement', 'Bank Interest Certificates'],
  },
  {
    id: 'udyam-msme-compliance',
    title: 'Udyam Registration & MSME Samadhaan Delayed Payment Protection',
    hindiTitle: 'उद्यम पंजीकरण एवं MSME भुगतान सुरक्षा',
    kind: 'compliance',
    sector: 'MSME & Business',
    jurisdiction: 'Central',
    ministry: 'Ministry of Micro, Small & Medium Enterprises',
    summary:
      'Free, paperless government registration for Micro, Small, and Medium Enterprises providing 45-day buyer payment protection under Section 15/43B(h), collateral-free CGTMSE guarantees, and public procurement preference.',
    benefitOrMandate: '100% Free Registration · 45-Day Payment Mandate',
    deadlineOrCadence: 'Lifetime Validity · Auto-Updated via PAN/GST',
    officialPortalName: 'udyamregistration.gov.in',
    officialUrl: 'https://udyamregistration.gov.in',
    lastVerified: '2026-11-30',
    beneficiaryGroups: ['Startups', 'Small Manufacturers', 'Service MSMEs'],
    eligibilitySummary: [
      'Micro: Investment ≤ ₹1 Cr & Turnover ≤ ₹5 Cr; Small: ≤ ₹10 Cr / ₹50 Cr; Medium: ≤ ₹50 Cr / ₹250 Cr.',
      'Requires Aadhaar of proprietor/managing partner and valid PAN.',
    ],
    eligibilityQuiz: [
      {
        id: 'msme-size',
        question: 'Is your enterprise annual turnover ₹250 crore or less with valid PAN & Aadhaar?',
        options: [
          { label: 'Yes, within MSME limits', value: 'yes', qualifies: true },
          { label: 'Turnover exceeds ₹250 crore', value: 'large', qualifies: false, note: 'Enterprises above ₹250 Cr turnover fall outside MSME classification.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Apply Only on Official .gov.in Portal', detail: 'Verify OTP via Aadhaar on udyamregistration.gov.in (completely free; avoid third-party fee sites).' },
      { id: 's2', title: 'Enter NIC Activity Code & Bank Details', detail: 'Select 5-digit NIC code matching your goods/services.' },
      { id: 's3', title: 'Print Udyam Number on All Invoices', detail: 'Enables buyers to comply with 45-day MSME payment rules under Income Tax Sec 43B(h).' },
    ],
    requiredDocuments: ['Aadhaar Card', 'PAN Card', 'GSTIN (if applicable)', 'Business Bank Account'],
  },
  {
    id: 'epfo-esic-compliance',
    title: 'EPFO Provident Fund & ESIC Labour Welfare Compliance',
    hindiTitle: 'ईपीएफओ (PF) एवं ईएसआईसी श्रम अनुपालन',
    kind: 'compliance',
    sector: 'Social Security',
    jurisdiction: 'Central',
    ministry: 'Ministry of Labour & Employment',
    summary:
      'Statutory social security filing requiring EPF enrollment for establishments with 20+ employees and ESIC medical/cash benefit coverage for 10+ employee establishments (wage ceiling ₹21,000/month).',
    benefitOrMandate: 'Mandatory 15th Monthly ECR Filing',
    deadlineOrCadence: '15th of Every Month · UAN Aadhaar Seeding',
    officialPortalName: 'epfindia.gov.in',
    officialUrl: 'https://www.epfindia.gov.in',
    lastVerified: '2026-11-28',
    beneficiaryGroups: ['Employers (10+/20+ staff)', 'Salaried Workers'],
    eligibilitySummary: [
      'EPF mandatory at 20+ employees (12% employer + 12% employee contribution on basic wages up to ₹15,000).',
      'ESIC mandatory at 10+ employees for staff earning up to ₹21,000/month.',
    ],
    eligibilityQuiz: [
      {
        id: 'headcount',
        question: 'Does your establishment employ 10 or more (ESIC) or 20 or more (EPF) workers?',
        options: [
          { label: 'Yes, 10+ or 20+ employees', value: 'yes', qualifies: true },
          { label: 'Under 10 employees', value: 'voluntary', qualifies: false, note: 'Optional voluntary coverage available below statutory thresholds.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Register via Shram Suvidha Portal', detail: 'Obtain unified LIN, EPF establishment code, and ESIC code.' },
      { id: 's2', title: 'Link Employee UAN with Aadhaar', detail: 'Mandatory for ECR challan generation and online PF claims.' },
      { id: 's3', title: 'File Monthly ECR by 15th', detail: 'Pay EPF & ESIC dues on or before 15th of next month to avoid damages under Sec 14B.' },
    ],
    requiredDocuments: ['PAN & Incorporation Certificate', 'Employee UAN / Aadhaar List', 'Cancelled Cheque', 'Digital Signature (DSC)'],
  },
  {
    id: 'fssai-food-compliance',
    title: 'FSSAI Food Business Registration & Annual Return (Form D-1)',
    hindiTitle: 'एफएसएसएआई (FSSAI) खाद्य लाइसेंस एवं अनुपालन',
    kind: 'compliance',
    sector: 'MSME & Business',
    jurisdiction: 'Central',
    ministry: 'Food Safety and Standards Authority of India (MoHFW)',
    summary:
      'Mandatory food safety registration (Basic for turnover < ₹12L, State License ₹12L–₹20 Cr, Central License > ₹20 Cr) via FoSCoS portal for all restaurants, cloud kitchens, tiffin services, and food manufacturers.',
    benefitOrMandate: 'Mandatory 14-Digit FSSAI Number on Packaging/Menus',
    deadlineOrCadence: 'Renewal 30 Days Prior · Annual Return by 31 May',
    officialPortalName: 'foscos.fssai.gov.in',
    officialUrl: 'https://foscos.fssai.gov.in',
    lastVerified: '2026-11-26',
    beneficiaryGroups: ['Food Businesses', 'Cloud Kitchens', 'Retailers'],
    eligibilitySummary: [
      'Every Food Business Operator (FBO) in India must hold Basic Registration or State/Central License.',
      'Manufacturers and importers must file Annual Return Form D-1 online by 31 May each year.',
    ],
    eligibilityQuiz: [
      {
        id: 'food-biz',
        question: 'Do you prepare, pack, store, sell, or deliver food or beverages commercially?',
        options: [
          { label: 'Yes, commercial food business', value: 'yes', qualifies: true },
          { label: 'No food-related activity', value: 'no', qualifies: false, note: 'FSSAI applies exclusively to Food Business Operators.' },
        ],
      },
    ],
    actionSteps: [
      { id: 's1', title: 'Determine Registration vs State License Tier', detail: 'Use ₹12 lakh annual turnover threshold on foscos.fssai.gov.in.' },
      { id: 's2', title: 'Upload Hygiene & Premises Proof', detail: 'Submit photo ID, premises utility bill, and Form B declaration.' },
      { id: 's3', title: 'Display 14-Digit License Prominently', detail: 'Print FSSAI number on receipts, invoices, and packaging.' },
    ],
    requiredDocuments: ['Proprietor Photo & ID Proof', 'Premises Rent/Ownership Proof', 'Food Category List (KoB)'],
  },
];
