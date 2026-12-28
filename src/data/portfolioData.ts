export type NavSectionKey = 'home' | 'profile' | 'what-i-do' | 'my-work' | 'contact';

export interface NavItem {
  id: NavSectionKey;
  href: string;
  label: string;
}

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  items: string[];
}

export interface ServiceTrack {
  id: string;
  kicker: string;
  title: string;
  meta: string;
  services: ServiceCard[];
}

export interface ToolGroup {
  label: string;
  items: string[];
}

export interface LearningItem {
  label: string;
  highlighted?: boolean;
}

export interface ProjectItem {
  indexLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  href: string;
}

export interface HeroFocusArea {
  label: string;
  href: string;
  navSection: NavSectionKey;
}

export interface ExperienceRole {
  id: string;
  title: string;
  period: string;
  startMonth: string;
  endMonth?: string;
  isCurrent?: boolean;
  highlights: string[];
  recognition?: string;
}

export interface ExperienceCompany {
  id: string;
  name: string;
  location?: string;
  arrangement?: string;
  period: string;
  startMonth: string;
  endMonth?: string;
  isCurrent?: boolean;
  roles: ExperienceRole[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  date: string;
  award?: string;
}

/* ==========================================================================
   SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO TEXT CONTENT
   Edit any copy, label, link, or list below to update the entire site.
   ========================================================================== */

export const SITE_META = {
  brandLetters: 'MJC',
  brandHomeAriaLabel: 'Mark Jay Cada — Home',
  skipToContentLabel: 'Skip to main content',
  fullName: 'Mark Jay Cada',
  roleTitle: 'Software Engineer & Virtual Assistant',
  resumeUrl: `${import.meta.env.BASE_URL}Mark-Jay-Cada-Resume.pdf`,
  resumeFilename: 'Mark-Jay-Cada-Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'profile', href: '#profile', label: 'Profile' },
  { id: 'what-i-do', href: '#what-i-do', label: 'What I Do' },
  { id: 'my-work', href: '#my-work', label: 'My Work' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export const TRACKED_SECTIONS: { id: string; nav: NavSectionKey }[] = [
  { id: 'home', nav: 'home' },
  { id: 'profile', nav: 'profile' },
  { id: 'experience', nav: 'profile' },
  { id: 'what-i-do', nav: 'what-i-do' },
  { id: 'tools', nav: 'what-i-do' },
  { id: 'my-work', nav: 'my-work' },
  { id: 'contact', nav: 'contact' },
];

export const HEADER_CONTENT = {
  primaryNavAriaLabel: 'Primary Navigation',
  mobileNavAriaLabel: 'Mobile Navigation',
  ctaLabel: "Let's Connect",
  ctaHref: '#contact',
  switchToDarkLabel: 'Switch to dark mode',
  switchToLightLabel: 'Switch to light mode',
  toggleMenuAriaLabel: 'Toggle navigation menu',
};

export const HERO_CONTENT = {
  greeting: "// Hi, I'm",
  firstName: 'Mark',
  roleHeadline: 'Technical & Administrative Support',
  subtitle: 'Helping businesses maintain their digital presence and keep operations organized.',
  description:
    "I'm a software engineer with 5+ years of front-end development experience. I help business owners maintain reliable websites, manage data, and handle day-to-day administrative tasks.",
  focusAreas: [
    {
      label: 'Web Development',
      href: '#track-web-dev',
      navSection: 'what-i-do',
    },
    {
      label: 'Data Management',
      href: '#track-ops-admin',
      navSection: 'what-i-do',
    },
    {
      label: 'Administrative Support',
      href: '#track-ops-admin',
      navSection: 'what-i-do',
    },
  ] satisfies HeroFocusArea[],
  primaryCtaLabel: "Let's Work Together",
  primaryCtaHref: '#contact',
  secondaryCtaLabel: 'Download Resume',
  locationNote: 'Based in the Philippines · Available for remote work',
};

export const CORE_VALUES: CoreValue[] = [
  {
    icon: 'fact_check',
    title: 'Accuracy',
    description:
      'I pay attention to details and aim to keep information organized and consistent.',
  },
  {
    icon: 'folder_open',
    title: 'Organization',
    description: 'I value clear records, structured documents, and manageable workflows.',
  },
  {
    icon: 'forum',
    title: 'Communication',
    description:
      'I believe in providing clear updates, asking questions when something is unclear, and keeping expectations aligned.',
  },
  {
    icon: 'sync_alt',
    title: 'Adaptability',
    description: "I'm comfortable learning new tools and processes.",
  },
  {
    icon: 'trending_up',
    title: 'Continuous improvement',
    description: 'I take time to practice, learn, and improve the quality of my work.',
  },
];

export const PROFILE_CONTENT = {
  kicker: '// Profile',
  heading: 'Software engineering craft, dependable support',
  paragraphs: [
    "As a software engineer with 5+ years of experience in front-end web development, I've focused on building and supporting e-commerce platforms—collaborating with teams to deliver reliable, user-friendly web applications.",
    "Through that work, I've built practical skills that carry well beyond code: attention to detail, structured problem-solving, documentation, task coordination, and clear communication.",
    "Alongside transitioning into full-stack development, I'm also exploring part-time General Virtual Assistant work where I can bring structure to day-to-day tasks, organize information, and help teams keep moving.",
    "I'm particularly interested in supporting founders, executives, and small businesses with administrative workflows, accurate data entry, and spreadsheet management.",
  ],
  closingNote:
    "Whether I'm contributing to a web product or supporting daily operations, I'm focused on building long-term working relationships through dependable work and a willingness to keep learning.",
  valuesKicker: '// How I Work',
  valuesHeading: 'Core working values',
  values: CORE_VALUES,
};

export const EXPERIENCE_CONTENT = {
  kicker: '// Experience & Education',
  heading: 'Where I’ve built my foundation',
  recognitionLabel: 'Recognition',
  awardLabel: 'Award',
  showMoreLabel: 'Show more',
  showLessLabel: 'Show less',
  companies: [
    {
      id: 'infor-pssc',
      name: 'Infor PSSC, Inc.',
      location: 'Taguig, Philippines',
      arrangement: 'Full-time · Hybrid',
      period: 'January 2021 – Present',
      startMonth: '2021-01',
      isCurrent: true,
      roles: [
        {
          id: 'infor-se',
          title: 'Software Engineer',
          period: 'April 2022 – Present',
          startMonth: '2022-04',
          isCurrent: true,
          recognition: 'Rhythm Rockstar, Jan 2024',
          highlights: [
            'Develop and maintain enterprise e-commerce front-end features using React, Redux, and TypeScript.',
            'Modernized legacy Backbone.js and Marionette.js modules into reusable React and Redux components.',
            'Contribute to Generative AI (GenAI) feature delivery across the AI Development Life Cycle (AIDLC), leveraging Kiro and AI-assisted workflows.',
            'Troubleshoot CI/CD failures, coordinate production hotfixes, and resolve high-priority stability issues.',
            'Refactor shared utilities, guide peers on front-end best practices, and lead Knowledge Transfer sessions for new engineers.',
          ],
        },
        {
          id: 'infor-ase',
          title: 'Software Engineer, Associate',
          period: 'January 2021 – March 2022',
          startMonth: '2021-01',
          endMonth: '2022-03',
          highlights: [
            'Built and maintained web and mobile front-end features across the full SDLC, resolving UI, responsiveness, and browser-compatibility issues.',
            'Diagnosed production issues and shipped urgent hotfixes in collaboration with QA, backend, UX, and business analysts.',
            'Wrote front-end unit tests to reduce regressions and implemented custom client-specific theming.',
            'Supported code-lock release preparation, presented Proof of Concept (PoC) solutions, and contributed to code and Sprint Reviews.',
          ],
        },
      ],
    },
  ] satisfies ExperienceCompany[],
  education: [
    {
      degree: 'Bachelor of Science in Computer Engineering',
      institution: 'Polytechnic University of the Philippines',
      location: 'Manila, Philippines',
      date: 'June 2015 – September 2020',
      award: 'DOST-SEI JLSS Scholarship Grantee (2017–2020)',
    },
  ] satisfies EducationItem[],
};

export const WEB_DEV_SERVICES: ServiceCard[] = [
  {
    icon: 'code',
    title: 'Front-End & Web Development',
    items: [
      'Building responsive, accessible web interfaces with React, TypeScript, and modern CSS.',
      'Developing e-commerce features and integrating REST APIs.',
      'Optimizing cross-browser compatibility and mobile-first layouts.',
      'Writing unit tests with Jest and React Testing Library.',
    ],
  },
  {
    icon: 'build',
    title: 'Website Maintenance & Modernization',
    items: [
      'Maintaining production web applications and resolving front-end bugs.',
      'Modernizing legacy codebases into clean, maintainable patterns.',
      'Supporting CI/CD deployments, code reviews, and Agile workflows.',
      'Assisting with AI-enabled feature development and workflow automation.',
    ],
  },
];

export const OPS_ADMIN_SERVICES: ServiceCard[] = [
  {
    icon: 'dataset',
    title: 'Data Entry & Information Management',
    items: [
      'Entering and updating information in spreadsheets.',
      'Organizing records into structured tables.',
      'Sorting and filtering data.',
      'Maintaining consistent and readable records.',
    ],
  },
  {
    icon: 'table_chart',
    title: 'Spreadsheet Management',
    items: [
      'Creating and maintaining simple trackers.',
      'Organizing data using filters and dropdown lists.',
      'Using basic Excel and Google Sheets formulas.',
      'Maintaining personal or business expense-tracking templates.',
    ],
  },
  {
    icon: 'assignment',
    title: 'Administrative Support',
    items: [
      'Organizing digital files and folders.',
      'Formatting and maintaining documents.',
      'Managing document sharing and access permissions.',
      'Preparing organized task lists and progress trackers.',
      'Providing task updates and coordinating information.',
    ],
  },
  {
    icon: 'mail',
    title: 'Communication Support',
    items: [
      'Drafting and organizing professional email correspondence.',
      'Preparing clear written updates.',
      'Communicating task progress and requesting clarification when needed.',
    ],
  },
];

export const WHAT_I_DO_CONTENT = {
  kicker: '// What I Do',
  heading: 'Practical support for your operations and web products',
  tracks: [
    {
      id: 'track-web-dev',
      kicker: '// 01 · Web Development',
      title: 'Front-end engineering & site maintenance',
      meta: '5+ years experience',
      services: WEB_DEV_SERVICES,
    },
    {
      id: 'track-ops-admin',
      kicker: '// 02 · Operations & Admin',
      title: 'Data entry, spreadsheets & VA support',
      meta: 'Part-time',
      services: OPS_ADMIN_SERVICES,
    },
  ] satisfies ServiceTrack[],
  disclaimer:
    "My email and task-management samples are practice projects. I'm continuing to develop my administrative workflow and client-support skills.",
};

export const WORKSPACE_TOOL_GROUPS: ToolGroup[] = [
  {
    label: 'Google Workspace',
    items: ['Docs', 'Sheets', 'Slides', 'Forms', 'Gmail', 'Calendar', 'Meet', 'Drive'],
  },
  {
    label: 'Microsoft Office',
    items: [
      'Word',
      'Excel',
      'PowerPoint',
      'Outlook',
      'Teams',
      'OneDrive',
      'SharePoint',
      'OneNote',
    ],
  },
  {
    label: 'Communication & Tasks',
    items: ['Slack', 'Discord', 'Notion', 'Trello'],
  },
  {
    label: 'Design & AI Assistants',
    items: ['Figma', 'Canva', 'ChatGPT', 'Claude', 'Gemini'],
  },
];

export const CURRENTLY_LEARNING: LearningItem[] = [
  { label: 'Bookkeeping fundamentals', highlighted: true },
  { label: 'QuickBooks Online', highlighted: true },
  { label: 'Advanced spreadsheet functions and reporting' },
  { label: 'Additional administrative workflows' },
];

export const STACK_GROUPS: ToolGroup[] = [
  {
    label: 'Front-End',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3 / SCSS',
      'React',
      'Next.js',
      'Redux',
      'Angular',
      'Vite',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    label: 'Back-End, APIs & Databases',
    items: [
      'Node.js',
      'Express.js',
      'Java',
      'Spring',
      'Spring Boot',
      'Python',
      'REST APIs',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    label: 'Testing & Dev Tools',
    items: ['Jest', 'React Testing Library', 'Postman', 'VS Code', 'JetBrains IntelliJ', 'Jira'],
  },
  {
    label: 'DevOps & Version Control',
    items: ['Git', 'GitHub', 'GitLab', 'Jenkins', 'Docker', 'Kubernetes'],
  },
  {
    label: 'AI Tools & Workflows',
    items: [
      'GitHub Copilot',
      'Cursor',
      'Claude Code',
      'Kiro',
      'Prompt Engineering',
      'AI-Assisted Coding',
      'OpenAI API',
      'Gemini API',
    ],
  },
];

export const TOOLS_CONTENT = {
  kicker: '// Tools & Platforms',
  heading: 'Digital tools I work with',
  workspaceHeading: 'Workspace & Productivity',
  workspaceGroups: WORKSPACE_TOOL_GROUPS,
  learningHeading: 'Currently learning',
  learningItems: CURRENTLY_LEARNING,
  learningNote:
    'Self-learning bookkeeping and QuickBooks Online alongside my software development career. I am not advertising professional bookkeeping or bank reconciliation services yet.',
  stackHeading: 'Software engineering stack',
  stackExperienceLabel: '5+ yrs web development',
  stackGroups: STACK_GROUPS,
};

export const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    indexLabel: 'Project 01 · Google Docs',
    badge: 'SIMULATED PROJECT',
    title: 'Professional Client Email',
    subtitle: 'Administrative Communication · Google Docs',
    description:
      'A simulated executive email rescheduling a prospective partner meeting—written to be clear, courteous, and concise.',
    skills: [
      'Professional email structure & tone.',
      'Courteous meeting rescheduling.',
      'Clear scheduling details.',
    ],
    href: 'https://docs.google.com/document/d/1oBc1odR9aZis8N7-lKro0CA1DWlu2Vr1ebVf_BPULqw/edit?usp=sharing',
  },
  {
    indexLabel: 'Project 02 · Google Sheets',
    badge: 'SIMULATED PROJECT',
    title: 'Executive Task Tracker',
    subtitle: 'Administrative Organization & Spreadsheet Management · Google Sheets',
    description:
      'A simulated task tracker built in Google Sheets with structured columns, dropdowns, and color-coded statuses.',
    skills: [
      'Task, priority, and due-date tracking.',
      'Dropdown menus & color-coded status labels.',
      'Consistent data entry & organization.',
    ],
    href: 'https://docs.google.com/spreadsheets/d/1u-pp5YTXUYw99N5slRvsZIcV-8-bFBvIjQguLl6jEp4/edit?usp=sharing',
  },
];

export const WORK_CONTENT = {
  kicker: '// My Work',
  heading: 'Sample projects',
  subtitle: 'Simulated work demonstrating how I structure communication and daily workflows.',
  demonstratedSkillsLabel: 'Demonstrated skills',
  viewProjectLabel: 'View Project',
  projects: SAMPLE_PROJECTS,
};

export const CONTACT_INFO = {
  email: 'markjaycada.va@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/markjaycada/',
  linkedinLabel: 'linkedin.com/in/markjaycada',
  linkedinShort: '/in/markjaycada',
  githubUrl: 'https://github.com/mxrkjxy',
  githubShort: '@mxrkjxy',
  location: 'Philippines',
  arrangement: 'Remote',
};

export const CONTACT_CONTENT = {
  kicker: "// Let's Connect",
  heading: "Let's build, organize, and move your work forward.",
  paragraphs: [
    "Whether you need a front-end engineer to build and maintain your web applications, or dependable support organizing information, spreadsheets, and day-to-day operations, I'd be happy to connect.",
    "I'm always open to learning about your product, understanding your workflow, and exploring how I can contribute.",
  ],
  closingLine: "Let's start a conversation.",
  ctaLabel: 'Get in Touch',
  detailsHeading: 'Contact Details',
  labels: {
    email: 'Email',
    linkedin: 'LinkedIn',
    location: 'Location',
    arrangement: 'Work arrangement',
    copyEmail: 'Copy email address',
    emailCopied: 'Email copied',
    emailCopiedTitle: 'Copied!',
  },
  info: CONTACT_INFO,
};

export const FOOTER_CONTENT = {
  navAriaLabel: 'Footer Navigation',
  tagline: SITE_META.roleTitle,
  copyrightOwner: SITE_META.brandLetters,
  copyrightText: 'All rights reserved.',
  socialAriaLabels: {
    linkedin: `LinkedIn: ${CONTACT_INFO.linkedinLabel}`,
    github: 'GitHub: github.com/mxrkjxy',
    email: `Email: ${CONTACT_INFO.email}`,
  },
};

export const BACK_TO_TOP_CONTENT = {
  label: 'Back to top',
};
