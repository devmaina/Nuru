import heroImg from '../assets/images/hero_school_solutions_1796542225257.jpg';
import schoolErpImg from '../assets/images/product_school_erp_1796542225054.jpg';
import stemLabImg from '../assets/images/product_stem_lab_1796542225736.jpg';
import brandingSignageImg from '../assets/images/product_branding_signage_1796542226169.jpg';
import printingUniformsImg from '../assets/images/product_printing_uniforms_1796542227507.jpg';
import awardsPodiumImg from '../assets/images/product_awards_podium_1796542227834.jpg';

export const HERO_IMAGE = heroImg;
export const WHATSAPP_NUMBER = '254719301330';
export const WHATSAPP_DISPLAY = '+254 719 301330';
export const CONTACT_EMAIL = 'info@nuruschoolsolutions.co.ke';
export const ADMIN_EMAIL = 'ibgroup.live@gmail.com';

export const CATEGORIES = [
  'All',
  'Branding & Signage',
  'Classroom Supplies',
  'Admin & Printing',
  'Awards & Apparel',
];

export const SYSTEM_CATEGORIES = [
  'All Systems',
  'School ERP',
  'STEM Labs',
  'Robotics',
];

export const SUBSCRIPTION_CYCLES = [
  { id: 'monthly', label: 'Monthly', suffix: '/ month' },
  { id: 'termly', label: 'Per Term', suffix: '/ term' },
  { id: 'annual', label: 'Annual', suffix: '/ year' },
];

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PHONE_REGEX = /^(?:\+?254|0)[17]\d{8}$|^\+\d{9,15}$/;

export function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_REGEX.test(value.trim());
}

export function isValidPhone(value) {
  if (typeof value !== 'string') return false;
  const cleaned = value.replace(/[\s-]/g, '');
  return PHONE_REGEX.test(cleaned);
}

export function normalizePhoneForStorage(value) {
  return String(value || '').trim().replace(/\s+/g, ' ');
}

export const SYSTEM_PRODUCTS = [
  {
    id: 'school-management-system',
    name: 'School Management System',
    category: 'School ERP',
    productType: 'system',
    subscriptionPrices: {
      monthly: 4500,
      termly: 12500,
      annual: 45000,
    },
    price: 45000,
    unit: 'Subscription Plan',
    image: schoolErpImg,
    visualType: 'erp',
    featured: true,
    description:
      'Cloud school ERP subscription covering admissions, CBC/CBE assessment analytics, fee billing, timetables, and parent portals.',
    specs: [
      'Student admissions, attendance & NEMIS-ready records',
      'CBC/CBE rubric grading, scoreboards & report card automation',
      'Fee ledger, M-Pesa payment reconciliation & financial charts',
      'Staff duty rosters, library inventory & SMS/WhatsApp alerts',
      'Role-based dashboards for Principal, Bursar, Teachers & Parents',
      'Continuous cloud updates, backups & WhatsApp support included',
    ],
  },
  {
    id: 'stem-lab-system',
    name: 'STEM Science Lab System',
    category: 'STEM Labs',
    productType: 'system',
    subscriptionPrices: {
      monthly: 8500,
      termly: 24000,
      annual: 68000,
    },
    price: 68000,
    unit: 'Managed STEM Lab Plan',
    image: stemLabImg,
    visualType: 'stem',
    featured: true,
    description:
      'Turnkey K-12 science lab subscription covering optical microscopes, chemistry titration apparatus, physics sensor probes, and CBC practical updates.',
    specs: [
      'Optical microscopes, glassware & digital science sensor probes',
      'Virtual physics, chemistry & biology simulation workbenches',
      'Termly CBC/CBE laboratory guides and reagent replenishment',
      'Full apparatus warranty & teacher lab onboarding included',
    ],
  },
  {
    id: 'robotics-lab-system',
    name: 'Robotics & Coding Lab System',
    category: 'Robotics',
    productType: 'system',
    subscriptionPrices: {
      monthly: 9500,
      termly: 26500,
      annual: 76000,
    },
    price: 76000,
    unit: 'Managed Robotics Plan',
    image: stemLabImg,
    visualType: 'stem',
    featured: true,
    description:
      'Dedicated school robotics subscription with programmable microcontrollers, autonomous rover kits, ultrasonic sensors, and coding challenges.',
    specs: [
      '10-station microcontroller & autonomous rover chassis kits',
      'Ultrasonic, IR line-following, servo & IoT telemetry sensors',
      'Block-based & Python robotics curriculum for junior & senior school',
      'Competition team mentorship & spare parts replacement',
    ],
  },
  {
    id: 'online-learning-platform',
    name: 'Online Learning & Assessment Portal',
    category: 'School ERP',
    productType: 'system',
    subscriptionPrices: {
      monthly: 3500,
      termly: 9800,
      annual: 32000,
    },
    price: 32000,
    unit: 'Cloud Portal Subscription',
    visualType: 'modules',
    description:
      'School-branded digital learning subscription for homework submissions, CBC revision banks, video lessons, and parent tracking.',
    specs: [
      'Custom school subdomain with logo and house colors',
      'CBC/CBE digital assignments, quizzes & automated grading',
      'Downloadable holiday study packs and past-paper archives',
      'Mobile-friendly access with managed cloud hosting included',
    ],
  },
];

export const PHYSICAL_PRODUCTS = [
  {
    id: 'school-branding-signage-suite',
    name: 'School Crest, Honor Roll & Signage Kit',
    category: 'Branding & Signage',
    price: 14500,
    unit: 'Custom Institutional Pack',
    image: brandingSignageImg,
    visualType: 'branding',
    featured: true,
    description:
      'Custom school logo design, engraved honor roll boards, directional acrylic signs, and brushed brass crest plaques.',
    specs: [
      'Vector school logo creation or identity refresh',
      'Engraved Hall of Fame & Honor Board with replaceable plates',
      'Weather-resistant directional signs & office door labels',
    ],
  },
  {
    id: 'printing-id-uniform-bundle',
    name: 'Class Registers, PVC IDs & Uniforms Pack',
    category: 'Admin & Printing',
    price: 18500,
    unit: 'Term Starter Bundle',
    image: printingUniformsImg,
    visualType: 'printing',
    featured: true,
    description:
      'Hardcover attendance registers, laminated student PVC ID cards with woven lanyards, stamps, and branded uniforms.',
    specs: [
      '50 custom PVC student ID cards with branded yellow lanyards',
      '10 hardcover class & attendance registers',
      'Self-inking school stamp & embroidered polo sample set',
    ],
  },
  {
    id: 'awards-podium-set',
    name: 'Event Podium, Trophies & Merit Plaques',
    category: 'Awards & Apparel',
    price: 24000,
    unit: 'Assembly & Prize-Giving Set',
    image: awardsPodiumImg,
    visualType: 'awards',
    featured: true,
    description:
      'Solid hardwood and black acrylic auditorium podium paired with engraved merit plaques, cups, and academic medals.',
    specs: [
      'Custom crest-engraved front acrylic podium panel',
      '3 gold-finish academic excellence trophies',
      '10 ribboned merit medals and 2 wooden recognition plaques',
    ],
  },
  {
    id: 'interactive-smart-whiteboard',
    name: 'Interactive Smart Whiteboard (65" 4K)',
    category: 'Classroom Supplies',
    price: 145000,
    unit: '65-Inch Touchscreen Display',
    visualType: 'smartboard',
    featured: true,
    description:
      'Commercial 65-inch 4K multi-touch classroom display with built-in lesson annotation, wireless casting, and heavy-duty wall bracket.',
    specs: [
      'Anti-glare 20-point touchscreen built for bright classrooms',
      'Includes wall mount, surge protector & on-site installation',
      'Dual OS ready with offline CBC teaching tools preloaded',
    ],
  },
  {
    id: 'custom-magnetic-whiteboards',
    name: 'Custom Magnetic Whiteboards',
    category: 'Classroom Supplies',
    price: 6500,
    unit: '4ft x 8ft Aluminum Frame',
    visualType: 'whiteboard',
    description:
      'Durable porcelain-coated magnetic whiteboards tailored to classroom dimensions with marker tray and wall cleats.',
    specs: [
      'Scratch-resistant dry-erase surface with zero ghosting',
      'Custom printed grid, music stave, or school header options',
    ],
  },
  {
    id: 'duty-rosters-timetables',
    name: 'Duty Roster & Timetable Boards',
    category: 'Admin & Printing',
    price: 4800,
    unit: 'Staffroom Display Board',
    visualType: 'timetable',
    description:
      'Structured magnetic or printed staffroom boards for weekly teacher duty rosters, master timetables, and term calendars.',
    specs: [
      'Dry-erase laminated schedule grid for rapid term updates',
      'Customized with school emblem, term dates & department rows',
    ],
  },
  {
    id: 'motivation-wall-branding',
    name: 'Motivation Signage & Hallway Branding',
    category: 'Branding & Signage',
    price: 5200,
    unit: 'Set of 6 Corridor Panels',
    visualType: 'motivation',
    description:
      'UV-printed motivational quotes, school core values, and vision/mission wall murals for hallways and assemblies.',
    specs: [
      'Rigid PVC foam board or matte vinyl wall decals',
      'Custom color matching to official school house colors',
    ],
  },
  {
    id: 'directional-signs-door-labels',
    name: 'Directional Signs & Classroom Door Labels',
    category: 'Branding & Signage',
    price: 2200,
    unit: 'Pack of 12 Signs',
    visualType: 'signage',
    description:
      'High-visibility aluminum and acrylic room plates for classrooms, labs, administration offices, and visitor routing.',
    specs: [
      'Scratch-proof UV print with concealed standoff or adhesive mount',
      'Includes Principal, Bursar, Staffroom, Lab & Grade labels',
    ],
  },
  {
    id: 'service-charter-financial-charts',
    name: 'Service Charter & Financial Chart Boards',
    category: 'Admin & Printing',
    price: 5800,
    unit: 'Administration Display',
    visualType: 'charter',
    description:
      'Official public-facing service charter boards and institutional budgeting/financial planning charts for offices.',
    specs: [
      'Compliant with Kenyan Ministry of Education display standards',
      'Framed aluminum border with clear protective acrylic face',
    ],
  },
  {
    id: 'results-analysis-scoreboards',
    name: 'Results Analysis & Academic Score Boards',
    category: 'Branding & Signage',
    price: 7500,
    unit: 'KCSE / CBC Tracker Board',
    visualType: 'scoreboard',
    description:
      'Multi-year academic mean-score displays and subject analysis boards for staffrooms and administration blocks.',
    specs: [
      'Interchangeable vinyl strips or dry-erase columns for yearly data',
      'Highlights top streams, subject leads & national exam trends',
    ],
  },
  {
    id: 'bulletin-snapper-frames',
    name: 'Bulletin Notice Boards & Snapper Frames',
    category: 'Classroom Supplies',
    price: 4500,
    unit: 'A1 Lockable / Pin Board',
    visualType: 'noticeboard',
    description:
      'Anodized aluminum snapper poster frames and felt-lined pin notice boards for memos, circulars, and student news.',
    specs: [
      'Front-loading snap edges for 10-second poster swaps',
      'Available in A2, A1, and 4ft x 3ft pin-board sizes',
    ],
  },
  {
    id: 'school-stamps-company-seals',
    name: 'Self-Inking Stamps & Embossed School Seals',
    category: 'Admin & Printing',
    price: 3500,
    unit: 'Stamp + Seal Combo',
    visualType: 'stamp',
    description:
      'Precision rubber stamps for grading, bursar receipts, and library books plus heavy-duty embossed institutional seals.',
    specs: [
      'Fast-dry ink pads rated for 10,000+ crisp impressions',
      'Custom crest artwork proofed before laser engraving',
    ],
  },
  {
    id: 'school-logo-identity-package',
    name: 'School Logo & Institutional Identity Design',
    category: 'Branding & Signage',
    price: 4500,
    unit: 'Complete Brand Guidelines',
    visualType: 'logo',
    description:
      'Creation or modernization of school crests, motto lockups, letterheads, and print-ready vector brand assets.',
    specs: [
      'Delivered in SVG, EPS, high-res PNG & embroidery stitch files',
      'Includes official letterhead, report card header & stamp art',
    ],
  },
  {
    id: 'career-compass-cbc-modules',
    name: 'Career Compass & CBC Learning Modules',
    category: 'Classroom Supplies',
    price: 3200,
    unit: 'Per Classroom Set',
    visualType: 'modules',
    description:
      'Customized CBC/CBE instructional modules, career readiness workbooks, and pathway charts for junior & senior schools.',
    specs: [
      'STEM, Social Sciences & Arts pathway career guides',
      'Classroom posters, desk name tags & teacher reference booklets',
    ],
  },
  {
    id: 'student-id-cards-lanyards',
    name: 'Student & Staff PVC ID Cards + Lanyards',
    category: 'Admin & Printing',
    price: 12000,
    unit: 'Pack of 100 Cards',
    visualType: 'idcards',
    description:
      'CR80 dual-sided PVC student and staff identification cards with barcode/QR attendance support and branded lanyards.',
    specs: [
      'Waterproof thermal-printed PVC with tamper-resistant overlay',
      'Includes lanyard clips, badge holders & data formatting',
    ],
  },
  {
    id: 'branded-school-clocks',
    name: 'Custom Branded School Wall Clocks',
    category: 'Branding & Signage',
    price: 1800,
    unit: '12-Inch Silent Sweep',
    visualType: 'clock',
    description:
      'High-contrast silent-movement classroom and office clocks featuring your full-color school crest and motto.',
    specs: [
      'Shatter-resistant acrylic lens and bold legible numerals',
      'Bulk pricing discounts for 10+ classroom installations',
    ],
  },
  {
    id: 'custom-badges-keyholders',
    name: 'Custom Prefect Badges & Key Holders',
    category: 'Awards & Apparel',
    price: 6500,
    unit: 'Pack of 50 Enamel Badges',
    visualType: 'badges',
    description:
      'Domed epoxy and metal pin badges for prefects, captains, clubs, and alumni plus custom branded keychains.',
    specs: [
      'Custom titles: Head Boy, Head Girl, Captain, Lab Prefect',
      'Rust-proof safety clasp or magnetic backing options',
    ],
  },
  {
    id: 'school-registers-planners',
    name: 'School Registers, Diaries & Planners',
    category: 'Admin & Printing',
    price: 9500,
    unit: 'Pack of 50 Custom Books',
    visualType: 'registers',
    description:
      'Custom-covered student homework planners, parent-teacher conference sign-in sheets, and official class registers.',
    specs: [
      'Includes school rules, term dates & academic calendar pages',
      '80gsm bond inner pages with stitched laminated cover',
    ],
  },
  {
    id: 'school-sports-uniforms',
    name: 'Custom School & Sports Team Uniforms',
    category: 'Awards & Apparel',
    price: 2800,
    unit: 'Complete Branded Set',
    visualType: 'uniforms',
    description:
      'Breathable sports kits, embroidered polo shirts, sweaters, and ties tailored with your school crest and house colors.',
    specs: [
      'Colorfast cotton-poly pique and quick-dry athletics fabric',
      'Full size grading from PP1 through Form 4 / Senior School',
    ],
  },
  {
    id: 'promotional-merchandise-pack',
    name: 'School Promotional Merchandise Pack',
    category: 'Awards & Apparel',
    price: 8500,
    unit: '50-Piece Event Bundle',
    visualType: 'promo',
    description:
      'Branded pens, tote bags, water bottles, lanyards, and visitor brochures for open days and student recruitment.',
    specs: [
      'Custom screen-printed or laser-engraved school identity',
      'Ideal for alumni reunions, prize-giving & AGM guests',
    ],
  },
  {
    id: 'school-magazine-yearbook',
    name: 'School Magazine & Yearbook Printing',
    category: 'Admin & Printing',
    price: 25000,
    unit: '100 Full-Color Copies',
    visualType: 'magazine',
    description:
      'End-to-end editorial layout, photography curation, and glossy perfect-bound printing for school magazines & brochures.',
    specs: [
      '135gsm matte/gloss art paper with 300gsm laminated cover',
      'Includes student recruitment flyers & digital PDF edition',
    ],
  },
  {
    id: 'graduation-gowns-certificates',
    name: 'Graduation Gowns, Caps & Certificates',
    category: 'Awards & Apparel',
    price: 3000,
    unit: 'Per Graduate Package',
    visualType: 'graduation',
    description:
      'PP2, Grade 6, and Senior School graduation gowns, mortarboard caps, padded diploma covers, and foil-stamped certificates.',
    specs: [
      'Available for purchase or termly institutional hire',
      'Custom gold-foil embossed certificates with serial security',
    ],
  },
];

export const PRODUCTS = [...PHYSICAL_PRODUCTS, ...SYSTEM_PRODUCTS];

export const SCHOOL_BACKLINKS = [
  {
    school: 'Awasi Boys High School',
    county: 'Kisumu County',
    scope: 'Official Crest Design, Staffroom Scoreboards & Signage',
    href: 'https://www.google.com/search?q=Awasi+Boys+High+School+Kenya',
    linkLabel: 'School Profile',
  },
  {
    school: 'Kairi Secondary School',
    county: 'Kiambu County',
    scope: 'Institutional Branding, Custom Badges & PVC ID Cards',
    href: 'https://www.google.com/search?q=Kairi+Secondary+School+Kenya',
    linkLabel: 'School Profile',
  },
  {
    school: 'Poiywek Secondary School',
    county: 'Bomet County',
    scope: 'School Crest Refresh, Notice Boards & Custom Registers',
    href: 'https://www.google.com/search?q=Poiywek+Secondary+School+Kenya',
    linkLabel: 'School Profile',
  },
  {
    school: 'Achengo Mixed Secondary School',
    county: 'Kisumu County',
    scope: 'Academic Honor Boards, Clocks & Directional Signage',
    href: 'https://www.google.com/search?q=Achengo+Mixed+Secondary+School+Kenya',
    linkLabel: 'School Profile',
  },
];

export const EDUCATION_PORTAL_BACKLINKS = [
  {
    title: 'Kenya Institute of Curriculum Development (KICD)',
    description: 'Official CBC & CBE curriculum frameworks, approved coursebooks, and STEM guidelines.',
    href: 'https://kicd.ac.ke/',
    domain: 'kicd.ac.ke',
  },
  {
    title: 'Ministry of Education Kenya',
    description: 'National education circulars, school registration policies, and institutional standards.',
    href: 'https://education.go.ke/',
    domain: 'education.go.ke',
  },
  {
    title: 'Kenya National Examinations Council (KNEC)',
    description: 'National assessment schedules, CBA portals, and examination administration resources.',
    href: 'https://www.knec.ac.ke/',
    domain: 'knec.ac.ke',
  },
  {
    title: 'NEMIS Kenya Portal',
    description: 'National Education Management Information System for learner registration and tracking.',
    href: 'https://nemis.education.go.ke/',
    domain: 'nemis.education.go.ke',
  },
];

export const SOLUTION_PILLARS = [
  {
    title: '01. Branding, Signage & Recognition',
    items: [
      'School logo design & crest modernization',
      'Wall branding, motivation signage & classroom decor',
      'Directional signs, office door labels & service charter boards',
      'Hall of fame boards, honor rolls, trophies, medals & plaques',
    ],
  },
  {
    title: '02. Classroom, Lab & EdTech Systems',
    items: [
      'School Management System subscription (ERP, finance, CBC/CBE grades)',
      'STEM & Robotics Lab subscription with microscopes & sensors',
      'Interactive whiteboards, projectors & online learning platforms',
      'Magnetic whiteboards, snapper notice boards & career compass kits',
    ],
  },
  {
    title: '03. Printing, Admin & Stationery',
    items: [
      'Student & staff PVC ID cards, lanyards & custom prefect badges',
      'Class attendance registers, student planners & desk name tags',
      'Self-inking stamps, embossed company seals & financial charts',
      'School magazines, yearbooks, recruitment brochures & certificates',
    ],
  },
  {
    title: '04. Apparel, Events & Campus Supplies',
    items: [
      'Customized school uniforms & sports team kits',
      'Auditorium podiums, graduation gowns & diploma covers',
      'Promotional pens, bags, bottles, T-shirts & branded clocks',
      'Library stamps, art supplies, furniture & security installations',
    ],
  },
];

export const BOT_QUICK_TOPICS = [
  {
    label: 'School ERP Pricing',
    prompt: 'What does the School Management System include?',
  },
  {
    label: 'STEM Lab Kits',
    prompt: 'Tell me about the STEM & Robotics Lab subscription.',
  },
  {
    label: 'Custom Branding',
    prompt: 'How fast do you deliver branded IDs, signage, and uniforms?',
  },
  {
    label: 'Campus Delivery',
    prompt: 'Do you deliver to schools outside Nairobi?',
  },
];

export function generateBotReply(queryText) {
  const q = queryText.toLowerCase();
  if (q.includes('erp') || q.includes('management') || q.includes('software') || q.includes('system') || q.includes('subscri')) {
    return 'Cut fee leaks and automate CBC report cards from KES 4,500/month (KES 12,500/term or KES 45,000/year). Share your details below for a live walkthrough tailored to your school.';
  }
  if (q.includes('stem') || q.includes('lab') || q.includes('robot') || q.includes('science')) {
    return 'Launch a complete 10-station STEM & Robotics Lab from KES 11,500/month (KES 32,000/term or KES 96,000/year) with microscopes, sensors, CBC practical guides, and full maintenance.';
  }
  if (q.includes('brand') || q.includes('logo') || q.includes('sign') || q.includes('id') || q.includes('badge') || q.includes('uniform')) {
    return 'Every custom badge, PVC ID card, sign, and uniform is crest-proofed and delivered in 3–7 working days. Leave your details below for free artwork samples and bulk pricing.';
  }
  if (q.includes('deliver') || q.includes('nairobi') || q.includes('kenya') || q.includes('location') || q.includes('price')) {
    return 'We deliver directly to campuses across all 47 Kenyan counties and East Africa. Leave your school details below to lock in bulk pricing and fast dispatch.';
  }
  return 'Elevate your campus with custom-branded supplies, uniforms, and subscription-based STEM & ERP systems. Share your Name, Email, and Phone below for priority school pricing.';
}
