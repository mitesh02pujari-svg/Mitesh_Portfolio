export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  label: string;
  kind: 'screenshot' | 'concept-web';
}

export type ProjectCategoryGroup = 'all' | 'live' | 'web' | 'systems';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  category: string;
  filterGroup: Exclude<ProjectCategoryGroup, 'all'>[];
  visibility: 'Public' | 'Private' | 'Unpublished';
  repoUrl?: string;
  repoStatusNote?: string;
  context?: string;
  overview: string;
  features: string[];
  technologies: string[];
  metrics?: string[];
  images?: ProjectImage[];
  logoAsset?: {
    src: string;
    alt: string;
  };
  hasPipelineDiagram?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  period: string;
  isPeriodEditable: boolean;
  summary: string;
  responsibilities: string[];
  responsibilitiesNote?: string;
  technologies: string[];
  technologiesNote?: string;
}

export interface AcademicRecord {
  id: string;
  level: string;
  boardTag: string;
  institution: string;
  metricValue: number;
  metricDecimals: number;
  metricSuffix: string;
  metricRatio: number;
  metricContext: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ChapterItem {
  id: string;
  number: string;
  label: string;
  navLabel: string;
}

export const BRAND_ASSETS = {
  mpLogo: '/assets/aistudio/image_5f289675.png',
  orcaLogo: '/assets/aistudio/image_01af95b6.png',
} as const;

export const CHAPTERS: ChapterItem[] = [
  { id: 'home', number: '01', label: 'Entrance', navLabel: 'Home' },
  { id: 'about', number: '02', label: 'About', navLabel: 'About' },
  { id: 'skills', number: '03', label: 'Engineering Lab', navLabel: 'Skills' },
  { id: 'projects', number: '04', label: 'Projects', navLabel: 'Projects' },
  { id: 'experience', number: '05', label: 'Experience', navLabel: 'Experience' },
  { id: 'education', number: '06', label: 'Education', navLabel: 'Education' },
  { id: 'contact', number: '07', label: 'Contact', navLabel: 'Contact' },
];

export const PERSONAL_INFO = {
  name: 'Mitesh Pujari',
  headlineRole: 'Electronics & Computer Engineering Student',
  identities: [
    'Electronics & Computer Engineering Student',
    'Aspiring Software Developer',
    'Full-Stack Development Enthusiast',
    'Technology & Problem-Solving Enthusiast',
  ],
  college: 'Nutan Maharashtra Institute of Engineering and Technology (NMIET)',
  collegeShort: 'NMIET',
  degree: 'B.Tech in Electronics and Computer Engineering (ECE)',
  academicStatus: 'Second Year, Fourth Semester',
  introLead:
    'An Electronics and Computer Engineering student passionate about problem-solving, software development, and building practical technology-driven solutions for real-world problems.',
  introParagraphs: [
    'I enjoy exploring challenging problems, understanding how systems work, and transforming ideas into useful applications. My development work spans full-stack web applications, AI-powered tools, automation-based solutions, and campus-oriented platforms.',
    'Beyond software development, I am particularly interested in semiconductor technology, electronics, hardware-oriented projects, and understanding the relationship between hardware and software.',
    'I continuously work on improving my programming abilities, technical knowledge, logical thinking, and engineering skills—with a long-term goal of combining software, electronics, and emerging technologies to solve meaningful real-world problems.',
  ],
  interests: [
    'Problem-solving and logical thinking',
    'Full-stack development',
    'Software engineering',
    'Data structures and algorithms',
    'Artificial intelligence and automation',
    'Semiconductor technology',
    'Electronics and hardware projects',
    'Real-world engineering problems',
    'Emerging technologies',
    'Continuous technical learning',
  ],
  social: {
    githubUsername: 'mitesh02pujari-svg',
    githubUrl: 'https://github.com/mitesh02pujari-svg',
    linkedinUrl: 'https://www.linkedin.com/in/mitesh-pujari-132631385',
    email: 'mitesh.pujari@nmiet.edu.in',
  },
} as const;

export const SOFTWARE_SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frontend Development',
    items: ['HTML', 'CSS', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend Development',
    items: ['Node.js', 'Express.js', 'REST API Integration'],
  },
  {
    category: 'Database & Services',
    items: ['Supabase', 'PostgreSQL', 'Authentication', 'Row Level Security'],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'Vercel', 'Render', 'Google AI Studio', 'Google Gemini API'],
  },
];

export const DEVELOPING_ENGINEERING_INTERESTS = [
  {
    title: 'Semiconductor Technology',
    note: 'Studying device physics, fabrication foundations, and modern silicon architecture.',
  },
  {
    title: 'Electronics Engineering',
    note: 'Building core competency across analog and digital electronic circuits and signal systems.',
  },
  {
    title: 'Hardware-Oriented Projects',
    note: 'Exploring physical computing and practical circuit-driven engineering builds.',
  },
  {
    title: 'Embedded Systems & Related Fields',
    note: 'Learning how constrained hardware platforms interface with deterministic firmware.',
  },
  {
    title: 'Software & Hardware Integration',
    note: 'Bridging full-stack application logic with underlying electronic and computational layers.',
  },
];

/** Unified Exhibition — All 9 Projects (College DSA Mini Project removed as requested) */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'scan-and-dine',
    index: '01',
    title: 'Scan & Dine',
    category: 'Full-Stack Web Application',
    filterGroup: ['live', 'web'],
    visibility: 'Private',
    repoStatusNote: 'Private repository — authorized demo or repository access can be shared upon request.',
    overview:
      'A digital restaurant ordering platform designed to streamline dine-in service through QR-based table ordering, real-time dish popularity ranking, and a dedicated restaurant owner management portal.',
    features: [
      'QR-based table ordering and digital restaurant menu browsing',
      'Customer cart and end-to-end ordering workflow',
      'Popularity ranking powered by O(N) Hash Map frequency aggregation and O(U log U) sorting',
      'Dedicated Restaurant Owner & Management Portal with restaurant registration and owner sign-in',
      'Order management and tracking across customer and restaurant workflows',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Express.js', 'Supabase'],
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-15_175357_0237c605.png',
        alt: 'Scan & Dine digital ordering interface showing Most Loved Customer Favorites and DSA Ranking Architecture',
        caption: 'Live Application Screenshot — Customer ordering interface with real-time popularity ranking and cart access.',
        label: 'Ordering Experience',
        kind: 'screenshot',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-15_175650_212cf87a.png',
        alt: 'Scan & Dine Restaurant Owner and Management Portal showing Register Your Restaurant and Owner Sign In tabs',
        caption: 'Live Application Screenshot — Restaurant Owner & Management Portal onboarding and authentication.',
        label: 'Owner Portal',
        kind: 'screenshot',
      },
    ],
  },
  {
    id: 'campuspulse',
    index: '02',
    title: 'CampusPulse',
    category: 'Campus Attendance & Academic Planning',
    filterGroup: ['live', 'web', 'systems'],
    visibility: 'Public',
    repoUrl: 'https://github.com/mitesh02pujari-svg/Vibe-Coding-Hackethon',
    context: 'Built for the Vibe Coding Hackathon on PromptWars Hack2Skills, organized by college students.',
    overview:
      'An intelligent campus attendance and academic planning platform that helps college students track attendance against institutional thresholds, identify at-risk subjects early, and plan recovery sessions.',
    features: [
      'Smart Attendance Engine tracking cumulative attendance against the 75% semester threshold',
      'Academic risk identification with exact recovery counts (e.g., classes needed to recover)',
      'Weekly Planner with in-progress session logging and At Risk / Critical timetable indicators',
      'Attendance Insights comparing strongest and highest-risk subjects alongside lecture volume charts',
      'What-If attendance simulator, local data persistence, and reset-to-demo-data functionality',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Google Gemini API'],
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-08_133821_33facc2a.png',
        alt: 'CampusPulse Dashboard displaying 75.8% overall attendance, immediate recovery alerts, and absence cushion metrics',
        caption: 'Live Application Screenshot — Dashboard overview with overall attendance ring and immediate recovery alerts.',
        label: 'Dashboard',
        kind: 'screenshot',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-08_133954_9318bfd5.png',
        alt: 'CampusPulse Insights view comparing subject attendance percentages and attended vs missed lecture counts',
        caption: 'Live Application Screenshot — Subject attendance comparison against the 75% threshold and lecture volume charts.',
        label: 'Insights',
        kind: 'screenshot',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-08_133931_1a69cd2a.png',
        alt: 'CampusPulse Weekly Planner displaying live session marking and Monday to Friday schedule with risk alerts',
        caption: 'Live Application Screenshot — Weekly Planner with live session controls and priority attendance alerts.',
        label: 'Weekly Planner',
        kind: 'screenshot',
      },
    ],
  },
  {
    id: 'buy-or-wait',
    index: '03',
    title: 'Buy or Wait?',
    subtitle: 'My First Decision Making Agent',
    category: 'Financial Decision-Making Agent',
    filterGroup: ['live', 'systems'],
    visibility: 'Public',
    repoUrl: 'https://github.com/mitesh02pujari-svg/Buy-or-Wait',
    overview:
      'A Python-based financial decision-making agent combining a 90-day cash flow simulation with a constraint-preserving payment strategy engine to evaluate purchase requests against reserve floors and protected spending categories.',
    features: [
      'Pre-solved benchmark scenarios covering full payment, installments, payday waiting, partial payments, and spend cuts',
      'Account profile validation with minimum reserve floors, protected categories, and permitted adjustments',
      'Ground-truth financial reasoning showing amount safe today, safe buffer, lowest projected balance, and earliest safe full date',
      '90-day cash flow trajectory visualization comparing daily projected balance against the minimum balance floor',
    ],
    technologies: ['Python', 'Cash Flow Simulation', 'Decision Strategy Engine'],
    images: [
      {
        src: '/assets/aistudio/Screenshot_2026-10-11_225822_cf798b63.png',
        alt: 'Buy or Wait Financial Decision Agent showing Quick Scenarios, Verified Profile USER_01, and Ground-Truth Financial Reasoning',
        caption: 'Live Application Screenshot — Pre-solved scenarios, reserve floor rules, and ground-truth financial guidance.',
        label: 'Decision Reasoning',
        kind: 'screenshot',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-10-11_230001_e15d96b3.png',
        alt: 'Buy or Wait interface showing Evaluate Purchase Request form and 90-Day Cash Flow Trajectory chart',
        caption: 'Live Application Screenshot — Purchase request evaluation paired with a 90-day daily projected balance trajectory.',
        label: '90-Day Trajectory',
        kind: 'screenshot',
      },
    ],
  },
  {
    id: 'tasksync',
    index: '04',
    title: 'TaskSync',
    category: 'Web Development Project',
    filterGroup: ['web'],
    visibility: 'Public',
    repoUrl: 'https://github.com/mitesh02pujari-svg/TaskSync',
    overview:
      'A JavaScript web development project hosted publicly on GitHub. Presented with its verified repository link and technical metadata so visitors can inspect the exact source code.',
    features: [
      'Public JavaScript codebase maintained on GitHub',
      'Structured client-side web development implementation',
      'Source code and commit history directly accessible in the public repository',
    ],
    technologies: ['JavaScript'],
    images: [
      {
        src: '/src/assets/images/web_preview_tasksync_1797343783302.jpg',
        alt: 'TaskSync concept web interface preview showing task workspace layout',
        caption: 'Concept Website Preview — Illustrative web UI presentation (replace with captured screenshot anytime).',
        label: 'Website Preview',
        kind: 'concept-web',
      },
    ],
  },
  {
    id: 'ecommerce-website',
    index: '05',
    title: 'E-Commerce Website',
    category: 'Practical Web Development',
    filterGroup: ['web'],
    visibility: 'Public',
    repoUrl: 'https://github.com/mitesh02pujari-svg/E-Commerce-Website',
    overview:
      'A TypeScript-based e-commerce website developed as part of hands-on frontend and web engineering practice. Inspect the public repository for the exact component and storefront implementation.',
    features: [
      'TypeScript web storefront architecture developed through practical project work',
      'Publicly inspectable source structure on GitHub',
      'Scope accurately reflects repository implementation without unverified third-party claims',
    ],
    technologies: ['TypeScript'],
    images: [
      {
        src: '/src/assets/images/web_preview_ecommerce_1797343785934.jpg',
        alt: 'E-Commerce Website concept storefront interface showing minimalist catalog grid and hero collection',
        caption: 'Concept Website Preview — Illustrative storefront web presentation.',
        label: 'Storefront Preview',
        kind: 'concept-web',
      },
    ],
  },
  {
    id: 'smartsplit',
    index: '06',
    title: 'SmartSplit',
    category: 'Software Development Project',
    filterGroup: ['web'],
    visibility: 'Public',
    repoUrl: 'https://github.com/mitesh02pujari-svg/SmartSplit-Project',
    overview:
      'A TypeScript software development project published on GitHub under SmartSplit-Project. Displayed with verified language and repository metadata so visitors can review the codebase directly.',
    features: [
      'TypeScript implementation hosted as a public GitHub repository',
      'Modular software development exploration',
      'Direct repository access for inspecting exact functionality and code organization',
    ],
    technologies: ['TypeScript'],
    images: [
      {
        src: '/src/assets/images/web_preview_smartsplit_1797343786453.jpg',
        alt: 'SmartSplit concept web application dashboard layout showing structured allocation views',
        caption: 'Concept Website Preview — Illustrative dashboard web presentation.',
        label: 'Web Dashboard Preview',
        kind: 'concept-web',
      },
    ],
  },
  {
    id: 'ghost-data-still-exists',
    index: '07',
    title: 'Ghost Data Still Exists',
    category: 'Technical Orchestration & Evidence Processing',
    filterGroup: ['systems'],
    visibility: 'Public',
    repoUrl: 'https://github.com/mitesh02pujari-svg/Orchestration-Ghost-Data-Still-Exists',
    context: 'HackerRank Orchestrate October 2026 Challenge.',
    overview:
      'A Python orchestration and evidence-processing engineering solution built using the Python standard library to evaluate, map, and verify account-specific temporal data evidence across structured lifecycle stages.',
    features: [
      'Multi-phase orchestration across Finding, Remediation, and Verification stages',
      'Deterministic state classification into COMPLETE, INCOMPLETE, and NOT_APPLICABLE outcomes',
      'Temporal evidence handling and account-specific evidence mapping',
      'Strict CSV output validation backed by automated test suite coverage',
    ],
    metrics: [
      '518 evaluation cases',
      '94 evidence files',
      '57 tests passed (Stages 2–8 suite)',
    ],
    technologies: ['Python', 'Python Standard Library', 'CSV Validation', 'Automated Testing'],
    images: [
      {
        src: '/src/assets/images/web_preview_ghostdata_1797343786608.jpg',
        alt: 'Concept dark web orchestration console displaying Finding, Remediation, and Verification columns with CSV evidence log',
        caption: 'Concept Web Console Preview — Illustrative orchestration console paired with the interactive Pipeline Diagram tab.',
        label: 'Console Preview',
        kind: 'concept-web',
      },
    ],
    hasPipelineDiagram: true,
  },
  {
    id: 'campusflow',
    index: '08',
    title: 'CampusFlow',
    category: 'College Mini Project',
    filterGroup: ['web'],
    visibility: 'Private',
    repoStatusNote: 'Private repository — college mini project archive.',
    overview:
      'A TypeScript college mini project maintained in a private repository. Listed as part of academic software development work without speculating on unverified internal features.',
    features: [
      'Developed as a college mini project in TypeScript',
      'Maintained privately with repository details editable as project documentation is finalized',
    ],
    technologies: ['TypeScript'],
    images: [
      {
        src: '/src/assets/images/web_preview_campusflow_1797343786582.jpg',
        alt: 'CampusFlow concept college web portal layout displaying semester schedules and academic cards',
        caption: 'Concept Website Preview — Illustrative campus web portal presentation.',
        label: 'Portal Preview',
        kind: 'concept-web',
      },
    ],
  },
  {
    id: 'orca-marine-intelligence',
    index: '09',
    title: 'ORCA Marine Intelligence',
    category: 'Marine Intelligence & Satellite Concepts',
    filterGroup: ['systems'],
    visibility: 'Unpublished',
    repoStatusNote: 'Concept & project showcase asset — no public repository linked.',
    overview:
      'A project identity exploring marine intelligence, satellite information, and fishing-zone-related concepts. Displayed using the original uploaded ORCA Marine Intelligence visual identity without fabricating unverified claims.',
    features: [
      'Focused on marine intelligence, satellite data concepts, and fishing-zone awareness',
      'Presented with the official uploaded ORCA Marine Intelligence brand mark',
    ],
    technologies: ['Marine Intelligence Concept', 'Satellite Information'],
    logoAsset: {
      src: BRAND_ASSETS.orcaLogo,
      alt: 'ORCA Marine Intelligence official logo featuring an orca whale, ocean waves, globe, and orbital satellite',
    },
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'thiranex-internship',
    company: 'Thiranex',
    position: 'Full Stack Development Intern',
    period: 'Internship Dates — Editable Entry',
    isPeriodEditable: true,
    summary:
      'Industry internship experience working in full-stack web development at Thiranex, translating academic programming foundations into structured, production-oriented software engineering workflows.',
    responsibilities: [
      'Verified responsibilities and deliverables from internship documentation can be added directly in src/data/portfolioData.ts.',
      'Hands-on learning across full-stack web architecture, frontend-to-backend integration, version control, and real-world engineering practices.',
    ],
    responsibilitiesNote:
      'Editable slot kept transparent—no dates or unverified accomplishments have been invented.',
    technologies: ['Full-Stack Web Development', 'Frontend & Backend Workflows', 'Git Collaboration'],
    technologiesNote: 'Ready to expand with verified stack and project milestones from internship records.',
  },
];

export const ACADEMIC_RECORDS: AcademicRecord[] = [
  {
    id: 'fe-cgpa',
    level: 'First Year Engineering',
    boardTag: 'B.Tech ECE · First Year Result',
    institution: 'Nutan Maharashtra Institute of Engineering and Technology (NMIET)',
    metricValue: 9.61,
    metricDecimals: 2,
    metricSuffix: ' / 10 CGPA',
    metricRatio: 0.961,
    metricContext: 'First Year Engineering CGPA',
    detail: 'B.Tech in Electronics and Computer Engineering · Currently pursuing Second Year, Fourth Semester.',
  },
  {
    id: 'hsc',
    level: 'HSC — 12th Standard Board Marks',
    boardTag: '12th Standard · Higher Secondary Certificate',
    institution: 'Maharashtra State Board',
    metricValue: 78,
    metricDecimals: 0,
    metricSuffix: '%',
    metricRatio: 0.78,
    metricContext: '12th Standard Board Examination (HSC)',
    detail: 'Higher Secondary Certificate (12th Standard) board examination under the Maharashtra State Board, establishing core science and mathematics foundations.',
  },
  {
    id: 'ssc',
    level: 'SSC — 10th Standard Board Marks',
    boardTag: '10th Standard · Secondary School Certificate',
    institution: 'Maharashtra State Board',
    metricValue: 94,
    metricDecimals: 0,
    metricSuffix: '%',
    metricRatio: 0.94,
    metricContext: '10th Standard Board Examination (SSC)',
    detail: 'Secondary School Certificate (10th Standard) board examination under the Maharashtra State Board with strong academic standing across core subjects.',
  },
];
