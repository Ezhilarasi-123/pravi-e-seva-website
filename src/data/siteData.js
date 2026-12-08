/**
 * Pravi E-Seva Center — Editable Website & Course Content
 * ---------------------------------------------------------
 * Edit course titles, fees, descriptions, highlights, syllabus items,
 * or FAQs directly in this file. All UI sections update automatically.
 */

export const BUSINESS_INFO = {
  name: 'Pravi E-Seva Center',
  tagline: 'Learn. Apply. Earn.',
  subTagline: 'Be Skilled. Be Independent.',
  location: 'Sivagiri, Tamil Nadu, India',
  phoneDisplay: '+91 9566465967',
  phoneHref: 'tel:+919566465967',
  whatsappNumber: '919566465967',
  whatsappBaseUrl: 'https://wa.me/919566465967',
  email: 'pravi2026@gmail.com',
  emailHref: 'mailto:pravi2026@gmail.com',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Sivagiri,+Tamil+Nadu,+India',
  trainingModes: ['Online', 'Offline (Sivagiri)'],
  certificateIncluded: true,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Syllabus', href: '#syllabus' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_HIGHLIGHTS = [
  {
    id: 'modes',
    label: 'Training Mode',
    value: 'Online & Offline',
    sublabel: 'Flexible learning from Sivagiri or anywhere',
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    id: 'syllabus-count',
    label: 'Syllabus Coverage',
    value: '10 Service Categories',
    sublabel: 'Structured citizen service workflows',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    id: 'certificate',
    label: 'Completion',
    value: 'Certificate Included',
    sublabel: 'Provided after course completion',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'fee-start',
    label: 'Course Fee Starts At',
    value: '₹2,500',
    sublabel: 'Basic & Advanced options available',
    gradient: 'from-amber-500 to-orange-500',
  },
];

/**
 * Editable Course Catalogue
 * Update fees, summaries, focusPoints, or idealFor arrays as needed.
 */
export const COURSES = [
  {
    id: 'basic',
    slug: 'basic',
    badge: 'Foundation Level',
    title: 'Basic E-Sevai Course',
    fee: '₹2,500',
    feeNumeric: 2500,
    subtitle: 'Beginner-friendly digital services & application foundations',
    summary:
      'Designed for newcomers who want a clear, step-by-step introduction to E-Sevai digital services, document checks, and real-world application workflows.',
    ctaViewLabel: 'View Basic Course',
    accentGradient: 'from-blue-600 via-indigo-600 to-purple-600',
    softBg: 'from-blue-50 via-indigo-50/70 to-purple-50',
    borderAccent: 'border-blue-200 hover:border-blue-400',
    badgeClasses: 'bg-blue-100 text-blue-800 border-blue-200',
    focusPoints: [
      'Beginner-friendly learning designed for first-time learners',
      'Introduction to essential E-Sevai & citizen digital services',
      'Step-by-step understanding of application processes',
      'Documentation awareness, verification checklists & form accuracy',
      'Practical examples and guided live demonstrations',
      'Certificate provided upon course completion',
    ],
    idealFor: [
      'Complete beginners starting from scratch',
      'College students building practical digital skills',
      'Learners seeking core E-Sevai application knowledge',
    ],
    trainingOptions: ['Online Live Sessions', 'Offline at Sivagiri Center'],
    enquiryMessage:
      'Hello Pravi E-Seva Center, I would like to enquire about the Basic E-Sevai Course (Fee: ₹2,500). Please share the next batch details and enrolment process.',
  },
  {
    id: 'advanced',
    slug: 'advanced',
    badge: 'Comprehensive Track',
    title: 'Advanced E-Sevai Course',
    fee: '₹5,000',
    feeNumeric: 5000,
    subtitle: 'Comprehensive E-Sevai workflows & digital service business guidance',
    summary:
      'Built for learners ready to cover the full range of listed E-Sevai service categories, end-to-end application workflows, and practical digital service business guidance.',
    ctaViewLabel: 'View Advanced Course',
    accentGradient: 'from-purple-600 via-pink-600 to-amber-500',
    softBg: 'from-purple-50 via-pink-50/70 to-amber-50/60',
    borderAccent: 'border-purple-200 hover:border-purple-400',
    badgeClasses: 'bg-purple-100 text-purple-800 border-purple-200',
    featured: true,
    focusPoints: [
      'Comprehensive learning across all listed E-Sevai service categories',
      'Practical application workflows with real-scenario demonstrations',
      'Service process awareness, portal navigation & status tracking',
      'Digital service business guidance for independent operations',
      'Online and offline training with lifetime support as advertised',
      'Certificate provided upon course completion',
    ],
    idealFor: [
      'Aspiring digital service centre entrepreneurs',
      'Women entrepreneurs & self-employed learners',
      'Learners seeking full-spectrum workflow & business guidance',
    ],
    trainingOptions: ['Online Live Sessions', 'Offline at Sivagiri Center'],
    enquiryMessage:
      'Hello Pravi E-Seva Center, I would like to enquire about the Advanced E-Sevai Course (Fee: ₹5,000). Please share the schedule, syllabus guidance, and enrolment details.',
  },
];

export const SYLLABUS_ITEMS = [
  {
    id: 'aadhaar',
    title: 'Aadhaar Services',
    iconName: 'Fingerprint',
    theme: {
      gradient: 'from-blue-600 to-cyan-500',
      lightBg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      pill: 'bg-blue-100 text-blue-800',
    },
    tagline: 'Identity enrolment, update procedures & downloads',
    topics: [
      'Aadhaar New Enrolment workflow awareness',
      'Aadhaar Update (Address, Mobile & demographic details)',
      'Aadhaar Download & PVC / e-Aadhaar retrieval process',
    ],
    portalNote:
      'Covers application procedures, required supporting documents, and official UIDAI / authorised centre eligibility rules.',
  },
  {
    id: 'pan',
    title: 'PAN Services',
    iconName: 'CreditCard',
    theme: {
      gradient: 'from-emerald-600 to-green-500',
      lightBg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      pill: 'bg-emerald-100 text-emerald-800',
    },
    tagline: 'PAN applications, corrections & e-PAN downloads',
    topics: [
      'PAN New Application (Form 49A process & document preparation)',
      'PAN Correction & detail update requests',
      'e-PAN Download & application status tracking',
    ],
    portalNote:
      'Demonstrates official PAN portal workflows, photo/signature specifications, and authorised agency channels.',
  },
  {
    id: 'ration',
    title: 'Ration Card Services',
    iconName: 'BookOpenCheck',
    theme: {
      gradient: 'from-purple-600 to-violet-500',
      lightBg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-700',
      pill: 'bg-purple-100 text-purple-800',
    },
    tagline: 'Smart card applications, member updates & transfers',
    topics: [
      'New Ration Card application workflow',
      'Family Member Name Addition / Removal',
      'Address Change & card modification requests',
    ],
    portalNote:
      'Teaches Tamil Nadu PDS / TNPDS portal navigation, document scanning, and verification stages.',
  },
  {
    id: 'voter',
    title: 'Voter Services',
    iconName: 'Vote',
    theme: {
      gradient: 'from-green-600 to-teal-500',
      lightBg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-700',
      pill: 'bg-green-100 text-green-800',
    },
    tagline: 'Electoral enrolment, corrections & e-EPIC download',
    topics: [
      'New Voter ID Application (Form 6 awareness)',
      'Voter Correction & constituency transfer requests',
      'Voter ID (e-EPIC) Download process',
    ],
    portalNote:
      'Explains official Election Commission citizen portal steps and age/residence proof rules.',
  },
  {
    id: 'certificates',
    title: 'Certificate Services',
    iconName: 'Award',
    theme: {
      gradient: 'from-amber-500 to-orange-500',
      lightBg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      pill: 'bg-amber-100 text-amber-800',
    },
    tagline: 'Revenue & welfare certificate application workflows',
    topics: [
      'Community Certificate application process',
      'Income Certificate & Nativity / Residence awareness',
      'Caste, Widow, and Old Age Pension (OAP) applications',
      'Legal Heir Certificate & related revenue certificates',
    ],
    portalNote:
      'Focuses on Tamil Nadu e-Sevai / revenue department document checklists and submission workflows.',
  },
  {
    id: 'other',
    title: 'Other Important Services',
    iconName: 'ClipboardList',
    theme: {
      gradient: 'from-cyan-600 to-blue-600',
      lightBg: 'bg-cyan-50',
      border: 'border-cyan-200',
      text: 'text-cyan-700',
      pill: 'bg-cyan-100 text-cyan-800',
    },
    tagline: 'MSME Udyam, exam portals & employment registrations',
    topics: [
      'Udyam (MSME) Registration basics',
      'Unemployment registration & renewal applications',
      'SSC & TNPSC online application workflows',
      'PSTM (Persons Studied in Tamil Medium) & related forms',
    ],
    portalNote:
      'Trains learners on form accuracy, file size formatting, and official portal submission steps.',
  },
  {
    id: 'land',
    title: 'Land and Property',
    iconName: 'MapPinHouse',
    theme: {
      gradient: 'from-indigo-600 to-purple-600',
      lightBg: 'bg-indigo-50',
      border: 'border-indigo-200',
      text: 'text-indigo-700',
      pill: 'bg-indigo-100 text-indigo-800',
    },
    tagline: 'Patta, Chitta, Encumbrance Certificate & land records',
    topics: [
      'Patta & Chitta lookup and extract awareness',
      'EC (Encumbrance Certificate) view & application process',
      'Land Records search using official Tamil Nilam / TNREGINET portals',
    ],
    portalNote:
      'Demonstrates public land record lookups and authorised revenue/registration portal requirements.',
  },
  {
    id: 'utility',
    title: 'Utility and Civil Services',
    iconName: 'Lightbulb',
    theme: {
      gradient: 'from-lime-600 to-emerald-600',
      lightBg: 'bg-lime-50',
      border: 'border-lime-200',
      text: 'text-lime-700',
      pill: 'bg-lime-100 text-lime-800',
    },
    tagline: 'Electricity bills & civil registration downloads',
    topics: [
      'EB (Electricity Board) bill lookup & online payment workflow',
      'Birth Certificate search & download process',
      'Death Certificate search & download process',
    ],
    portalNote:
      'Covers TNEB / TANGEDCO and municipal civil registration download procedures.',
  },
  {
    id: 'food',
    title: 'Food and Safety',
    iconName: 'UtensilsCrossed',
    theme: {
      gradient: 'from-pink-600 to-rose-500',
      lightBg: 'bg-pink-50',
      border: 'border-pink-200',
      text: 'text-pink-700',
      pill: 'bg-pink-100 text-pink-800',
    },
    tagline: 'FSSAI food business registration & renewals',
    topics: [
      'FSSAI Basic Registration application workflow',
      'FSSAI Renewal & document requirements for small food businesses',
    ],
    portalNote:
      'Explains FoSCoS official portal eligibility categories and compliance documentation.',
  },
  {
    id: 'additional',
    title: 'Additional Topics',
    iconName: 'Sparkles',
    theme: {
      gradient: 'from-rose-500 via-pink-500 to-amber-500',
      lightBg: 'bg-rose-50',
      border: 'border-rose-200',
      text: 'text-rose-700',
      pill: 'bg-rose-100 text-rose-800',
    },
    tagline: 'Everyday citizen digital services & government schemes',
    topics: [
      'Mobile, DTH recharge & utility bill payments',
      'Online applications across various government departments',
      'Government welfare schemes & citizen benefit awareness',
      'Day-to-day citizen digital services & customer support practices',
    ],
    portalNote:
      'Helps learners understand practical customer needs and safe, compliant service delivery.',
  },
];

export const LEARNING_STEPS = [
  {
    step: 1,
    title: 'Understand E-Sevai services',
    shortTitle: 'Understand Services',
    color: 'from-blue-600 to-indigo-600',
    badgeColor: 'bg-blue-100 text-blue-700',
    description:
      'Get introduced to how E-Sevai and citizen digital service portals operate, what services citizens commonly request, and which official portals govern each category.',
    outcomes: [
      'Clear overview of citizen digital service categories',
      'Distinction between open citizen portals and authorised operator portals',
      'Understanding service eligibility & verification roles',
    ],
  },
  {
    step: 2,
    title: 'Learn documentation requirements',
    shortTitle: 'Documentation',
    color: 'from-purple-600 to-pink-600',
    badgeColor: 'bg-purple-100 text-purple-700',
    description:
      'Avoid application rejections by mastering document checklists, photo/PDF size standards, identity/address proofs, and pre-submission verification.',
    outcomes: [
      'Service-wise document checklists',
      'Proper scanning, resizing & PDF formatting basics',
      'Checking applicant details to avoid common errors',
    ],
  },
  {
    step: 3,
    title: 'Understand application workflows',
    shortTitle: 'Workflows',
    color: 'from-pink-600 to-rose-500',
    badgeColor: 'bg-pink-100 text-pink-700',
    description:
      'Follow the end-to-end journey of an online application — from filling portal fields accurately to uploading proofs, generating acknowledgements, and tracking status.',
    outcomes: [
      'Step-by-step form navigation logic',
      'Handling corrections, renewals & status checks',
      'Acknowledgement receipts & follow-up awareness',
    ],
  },
  {
    step: 4,
    title: 'Practice using examples and demonstrations',
    shortTitle: 'Practical Examples',
    color: 'from-amber-500 to-orange-500',
    badgeColor: 'bg-amber-100 text-amber-700',
    description:
      'Watch guided live demonstrations and walk through practical case examples so you build real confidence before assisting customers or applying independently.',
    outcomes: [
      'Practical demonstrations of real-world workflows',
      'Guided walkthroughs in both online & offline modes',
      'Interactive Q&A to clarify doubts on the spot',
    ],
  },
  {
    step: 5,
    title: 'Learn about digital service business opportunities',
    shortTitle: 'Business Guidance',
    color: 'from-emerald-600 to-teal-500',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    description:
      'Discover how digital service skills can help you start or support a local digital service desk responsibly, with guidance on setup, customer service, and authorised access.',
    outcomes: [
      'Understanding essential hardware & software setup',
      'Guidance on official registration & authorisation requirements',
      'Customer communication & transparent service practices',
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Step-by-Step Training',
    description:
      'Structured lessons that take you calmly from basics to practical workflows without overwhelming jargon.',
    iconName: 'ListChecks',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    title: 'Practical Live Examples',
    description:
      'Learn by seeing real application walkthroughs, document checks, and portal workflows in action.',
    iconName: 'MonitorPlay',
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    title: 'Certificate Provided',
    description:
      'Receive a course completion certificate from Pravi E-Seva Center after completing your training.',
    iconName: 'Award',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Lifetime Support',
    description:
      'Ongoing guidance as advertised to help clarify workflow questions even after you finish your sessions.',
    iconName: 'LifeBuoy',
    gradient: 'from-emerald-600 to-green-500',
  },
  {
    title: 'Online & Offline Training',
    description:
      'Attend classes in person at Sivagiri, Tamil Nadu or join conveniently from anywhere via online training.',
    iconName: 'Laptop',
    gradient: 'from-indigo-600 to-purple-600',
  },
  {
    title: 'Beginner-Friendly Learning',
    description:
      'No prior technical background required — designed to help fresh learners build steady confidence.',
    iconName: 'Smile',
    gradient: 'from-pink-600 to-rose-500',
  },
];

export const WHO_CAN_JOIN = [
  {
    title: 'Beginners',
    description:
      'Anyone starting with zero prior E-Sevai experience who wants clear, patient, foundational training in digital applications.',
    tag: 'No Prior Experience Needed',
    iconName: 'Compass',
    gradient: 'from-blue-600 to-indigo-600',
    bgSoft: 'bg-blue-50/80',
  },
  {
    title: 'College Students',
    description:
      'Students looking to build practical, career-ready digital service skills alongside their academic studies.',
    tag: 'Practical Skill Building',
    iconName: 'GraduationCap',
    gradient: 'from-purple-600 to-pink-600',
    bgSoft: 'bg-purple-50/80',
  },
  {
    title: 'Women Entrepreneurs',
    description:
      'Women aiming to become financially independent by learning digital service workflows and starting a local service desk.',
    tag: 'Be Skilled. Be Independent.',
    iconName: 'BriefcaseBusiness',
    gradient: 'from-pink-600 to-rose-500',
    bgSoft: 'bg-pink-50/80',
  },
  {
    title: 'Anyone Interested',
    description:
      'Job seekers, small shop owners, and community members interested in learning essential citizen digital services.',
    tag: 'Open to All Learners',
    iconName: 'Users',
    gradient: 'from-emerald-600 to-teal-500',
    bgSoft: 'bg-emerald-50/80',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Who is eligible to join the E-Sevai courses at Pravi E-Seva Center?',
    answer:
      'Anyone interested in learning digital services can join! Our training is specifically structured for beginners, college students, women entrepreneurs, and anyone wanting to understand citizen digital service workflows. Basic familiarity with using a smartphone or computer is helpful, and we teach every step clearly.',
  },
  {
    question: 'What are the fees for the Basic and Advanced E-Sevai courses?',
    answer:
      'The Basic E-Sevai Course fee is ₹2,500, and the Advanced E-Sevai Course fee is ₹5,000. You can enquire directly on WhatsApp or call +91 9566465967 to know upcoming batch schedules and fee payment details.',
  },
  {
    question: 'Do I receive a certificate after completing the course?',
    answer:
      'Yes. A course completion certificate is provided by Pravi E-Seva Center upon completing your training.',
  },
  {
    question: 'Are classes available both online and offline?',
    answer:
      'Yes! We offer both online training (accessible from anywhere) and offline training at our centre in Sivagiri, Tamil Nadu, India. You can choose the mode that suits you best when submitting your enquiry.',
  },
  {
    question: 'What topics are covered in the syllabus?',
    answer:
      'The syllabus covers training across 10 key categories: Aadhaar Services, PAN Services, Ration Card Services, Voter Services, Certificate Services (Community, Income, Caste, Widow, OAP, Legal Heir, etc.), Other Services (Udyam, Unemployment, SSC, TNPSC, PSTM), Land & Property (Patta, Chitta, EC), Utility & Civil Services (EB Bill, Birth/Death Certificates), Food & Safety (FSSAI), and Additional Citizen Digital Services (Recharges, Bill Payments, Government Schemes).',
  },
  {
    question: 'Does completing the training mean I can immediately issue every government certificate independently?',
    answer:
      'No — it is important to understand the distinction. Our courses teach you the application workflows, documentation rules, and portal processes. Actual certificate issuance and certain portal operations depend on official government portals, applicant eligibility, and obtaining the required government/CSC/e-Sevai operator authorisation where applicable.',
  },
  {
    question: 'How do I enrol or contact Pravi E-Seva Center?',
    answer:
      'You can fill out the Course Enquiry form on this website to send your details directly via WhatsApp, click any "Enquire on WhatsApp" button, call us at +91 9566465967, or email pravi2026@gmail.com. For offline visits, we are located in Sivagiri, Tamil Nadu.',
  },
];

