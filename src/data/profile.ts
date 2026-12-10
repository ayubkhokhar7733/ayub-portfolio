export type ProjectCategory =
  | 'All'
  | 'AI & Automation'
  | 'Full Stack & Web'
  | 'Mobile & Offline'
  | 'Security & CLI';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  featured?: boolean;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  commandSnippet?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
}

export interface AiWorkflowTool {
  name: string;
  tag: string;
  description: string;
  practices: string[];
}

export interface AiWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export const profile = {
  name: 'Ayub Khokhar',
  initials: 'AK',
  handle: '@Ayubkhokhar',
  role: 'Senior Full Stack & Mobile Engineer',
  secondaryRole: 'Full Stack, Mobile & AI Automation',
  availability: 'Open to Full-Time Remote Engineering Roles',
  location: 'Lahore, Pakistan (Remote Worldwide)',
  email: 'ayubkhokhar7733@gmail.com',
  phoneDisplay: '+92 343 6490003',
  phoneHref: 'tel:+923436490003',
  avatarUrl: '/avatar.jpg',
  links: {
    github: 'https://github.com/Ayubkhokhar',
    linkedin: 'https://www.linkedin.com/in/ayub-khokhar-424800219/',
    whatsapp: 'https://wa.me/923436490003',
    website: 'https://www.webpenter.com',
  },
  headline: 'Building scalable web apps, mobile products, and AI automation tools.',
  bio: 'Senior Full Stack and Mobile Engineer with 6+ years of hands-on production experience and 200+ projects delivered for global teams. I build end-to-end digital products across React, Vue, TypeScript, Node.js, PHP/Laravel, Flutter, React Native, and Python AI pipelines. I care about clean architecture, reliable shipping, and solving real product problems.',
  stats: [
    { value: '200+', label: 'Projects Delivered' },
    { value: '6+ Yrs', label: 'Production Engineering' },
    { value: '15+', label: 'Public GitHub Repos' },
    { value: 'Full Stack', label: 'Web, Mobile & AI' },
  ],
  terminalLines: [
    { prompt: 'whoami', output: 'Ayub Khokhar - Senior Full Stack & Mobile Engineer' },
    { prompt: 'cat stack.txt', output: 'TypeScript, React, Vue, Node.js, PHP/Laravel, Python, React Native, Flutter' },
    { prompt: 'ls latest-shipped/', output: 'mcp-shield/  invoice-generator-apk/  linkedin-auto-post/  kyle-baugh-real-estate/' },
    { prompt: 'status --remote', output: 'ONLINE | Ready for Remote Senior Full Stack, Mobile & AI Engineer roles' },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: 'stratabio-llm-models',
    title: 'StrataBio: Delta G & Delta Delta G Models',
    subtitle: 'Custom Biotech LLM Training & Evaluation (85% to 90% Accuracy)',
    category: 'AI & Automation',
    year: '2025 - 2026',
    featured: true,
    summary:
      'Trained and evaluated two specialized LLM models (Delta G and Delta Delta G) for stratabio.com, reaching 85% to 90% predictive accuracy on domain-specific biotech tasks.',
    problem:
      'Off-the-shelf foundation models lacked the domain precision needed for specialized binding energy (Delta G) and mutation stability change (Delta Delta G) workflows at StrataBio.',
    architecture:
      'Designed end-to-end training and evaluation pipelines in Python, curating domain datasets, fine-tuning two dedicated models (Delta G and Delta Delta G), and validating outputs against held-out benchmarks.',
    highlights: [
      'Trained two dedicated production models: Delta G and Delta Delta G for stratabio.com',
      'Achieved 85% to 90% accuracy through structured dataset curation, fine-tuning, and iterative evaluation',
      'Built reproducible Python training, validation, and inference workflows for biotech research use',
    ],
    stack: ['Python', 'LLM Training', 'Fine-Tuning', 'Model Evaluation', 'Biotech AI'],
    liveUrl: 'https://stratabio.com',
    liveLabel: 'StrataBio',
  },
  {
    id: 'mcp-shield',
    title: 'MCP-Shield',
    subtitle: 'Zero-Dependency AI Agent Security Auditor',
    category: 'Security & CLI',
    year: '2026',
    featured: true,
    summary:
      'Offline Node.js CLI scanner that audits local Model Context Protocol (MCP) servers, SKILL.md files, and AI coding agent configs in under 50ms.',
    problem:
      'Developers install third-party MCP servers and agent rules (.cursorrules, CLAUDE.md, SKILL.md) every day. One unpinned npx command or malicious skill file can leak .env secrets or inject hidden shell commands.',
    architecture:
      'Pure zero-dependency Node.js CLI scanning .cursor/mcp.json, .vscode/mcp.json, .claude/settings.json, and Cline configs with deterministic static checks and GitHub Actions CI verification.',
    highlights: [
      'Detects unpinned npx commands, auto-execution flags (-y/--yes), and shell injection patterns',
      'Runs completely offline in under 50ms with zero runtime dependencies',
      'MIT licensed with automated GitHub Actions verification suite',
    ],
    stack: ['Node.js', 'JavaScript', 'CLI', 'MCP Security', 'GitHub Actions'],
    githubUrl: 'https://github.com/Ayubkhokhar/mcp-shield',
    commandSnippet: 'npx mcp-shield',
  },
  {
    id: 'invoice-generator-apk',
    title: 'Mayar Invoices (ZATCA Bilingual Suite)',
    subtitle: 'Offline PWA, Android APK & Standalone HTML Invoicing',
    category: 'Mobile & Offline',
    year: '2026',
    featured: true,
    summary:
      'Bilingual Arabic/English ZATCA-compliant invoice and quotation system built for businesses needing 100% offline reliability across desktop, mobile web, and Android.',
    problem:
      'Small businesses in MENA needed compliant Arabic/English invoicing that works reliably offline without monthly SaaS lock-in or heavy server dependencies.',
    architecture:
      'Single codebase compiling into three distribution targets: an installable GitHub Pages PWA with service worker caching, a Capacitor-packaged Android APK built via GitHub Actions, and a 1.17 MB standalone single-file HTML bundle.',
    highlights: [
      'Instant English / Arabic UI toggle with 3 print-ready invoice templates (Bilingual, Arabic ZATCA, English)',
      'Automated Android APK build pipeline via GitHub Actions and Capacitor',
      '100% offline capable via PWA service worker and single-file standalone export',
    ],
    stack: ['JavaScript', 'PWA', 'Capacitor', 'Android APK', 'GitHub Actions', 'RTL/i18n'],
    githubUrl: 'https://github.com/Ayubkhokhar/invoice-generator-apk',
    liveUrl: 'https://ayubkhokhar.github.io/invoice-generator-apk/',
    liveLabel: 'Live Web App',
  },
  {
    id: 'linkedin-auto-post',
    title: 'LinkedIn Auto-Post Engine',
    subtitle: 'Serverless 24/7 AI Content & Publishing Pipeline',
    category: 'AI & Automation',
    year: '2026',
    featured: true,
    summary:
      'Zero-cost automated publishing system using GitHub Actions, Gemini API, Imagen API, and LinkedIn OAuth API with self-refreshing tokens and a monitoring dashboard.',
    problem:
      'Maintaining consistent developer content on LinkedIn manually takes hours every week, while commercial scheduling tools charge recurring subscriptions and still require manual writing.',
    architecture:
      'Cron-scheduled GitHub Actions workflows trigger Python scripts that rotate topic categories, generate natural developer copy via Gemini, create visuals via Imagen (with Unsplash fallback), publish via LinkedIn API, and write refreshed OAuth tokens back to GitHub Secrets.',
    highlights: [
      'Runs 3x daily on GitHub Actions with $0 infrastructure cost',
      'Self-healing OAuth token refresh synced automatically to GitHub Secrets API',
      'Includes a GitHub Pages dashboard to preview, trigger, and audit post history',
    ],
    stack: ['Python', 'Gemini API', 'Imagen API', 'LinkedIn API', 'GitHub Actions', 'GitHub Pages'],
    githubUrl: 'https://github.com/Ayubkhokhar/linkedin-auto-post',
  },
  {
    id: 'kyle-baugh-real-estate',
    title: 'Kyle Baugh Real Estate Platform',
    subtitle: 'Full-Stack Real Estate Web Application & Lead Scout',
    category: 'Full Stack & Web',
    year: '2026',
    featured: true,
    summary:
      'Modern real estate web application built with Vue 3, Vite, Tailwind CSS, Express backend utilities, and Vercel serverless functions.',
    problem:
      'Needed a fast, conversion-focused real estate web experience with automated lead notifications and custom data scouting workflows.',
    architecture:
      'Vue 3 SPA with Vue Router and Tailwind CSS paired with Express APIs, Nodemailer email workflows, Cheerio scraping utilities, and Vercel serverless deployment.',
    highlights: [
      'Fast Vite + Vue 3 frontend styled with Tailwind CSS',
      'Serverless functions and Nodemailer lead delivery configured for Vercel',
      'Includes dedicated Node.js scout server for property data workflows',
    ],
    stack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Vercel'],
    githubUrl: 'https://github.com/Ayubkhokhar/kyle-baugh-real-estate',
  },
  {
    id: 'youtube-updated',
    title: 'YouTube Automation Pipeline',
    subtitle: 'End-to-End Python Video & Shorts Production Engine',
    category: 'AI & Automation',
    year: '2026',
    summary:
      'Automated Python pipeline covering topic selection, script/metadata generation, thumbnail creation, short-form clip extraction, and direct YouTube API uploading.',
    problem:
      'Producing, packaging, and uploading consistent long-form videos and Shorts involves repetitive manual steps across multiple tools.',
    architecture:
      'Modular Python backend with dedicated stages (topic_selector, metadata_generator, thumbnail_gen, shorts_extractor, youtube_uploader) controlled via a local web dashboard.',
    highlights: [
      'Automated topic discovery, SEO metadata, and custom thumbnail generation',
      'Built-in Shorts extractor and history tracking to prevent duplicate topics',
      'Direct YouTube Data API OAuth upload pipeline with web UI controls',
    ],
    stack: ['Python', 'YouTube API', 'Automation', 'Web Dashboard', 'OAuth2'],
    githubUrl: 'https://github.com/Ayubkhokhar/youtube-updated',
  },
  {
    id: 'realestate-mobile',
    title: 'Real Estate Mobile App',
    subtitle: 'Cross-Platform Expo Router & TypeScript Property App',
    category: 'Mobile & Offline',
    year: '2026',
    summary:
      'Cross-platform mobile real estate application built with React Native, Expo Router, TypeScript, multi-language i18n, and EAS cloud builds.',
    problem:
      'Property buyers and agents needed a native mobile browsing experience with clean state management and multi-language support across iOS and Android.',
    architecture:
      'File-based navigation via Expo Router in strict TypeScript, centralized store architecture, i18n localization layer, and EAS Build configuration for production binaries.',
    highlights: [
      'Built with React Native, Expo Router, and TypeScript',
      'Multi-language i18n architecture and structured state store',
      'Configured for Expo Application Services (EAS) production builds',
    ],
    stack: ['React Native', 'Expo Router', 'TypeScript', 'i18n', 'EAS Build'],
    githubUrl: 'https://github.com/Ayubkhokhar/realestate-mobile',
  },
  {
    id: 'expense-manager',
    title: 'Expense Manager Suite',
    subtitle: 'Full-Stack Web & Desktop Finance Application',
    category: 'Full Stack & Web',
    year: '2026',
    summary:
      'Multi-platform expense management application organized as a monorepo with dedicated backend API, web frontend, and desktop client.',
    problem:
      'Teams and individuals needed consistent expense tracking across both browser and desktop environments backed by a unified API.',
    architecture:
      'Clean three-part workspace separating backend services, web frontend, and desktop packaging for shared business logic.',
    highlights: [
      'Unified backend serving both web and desktop clients',
      'Clean separation of concerns across backend, frontend, and desktop targets',
      'Built for fast daily transaction logging and reporting',
    ],
    stack: ['JavaScript', 'Node.js', 'Web Frontend', 'Desktop App'],
    githubUrl: 'https://github.com/Ayubkhokhar/expense-manager',
  },
  {
    id: 'property-booking-suite',
    title: 'Property & Booking Mobile Suite',
    subtitle: 'Flutter Real Estate & React Native Booking Applications',
    category: 'Mobile & Offline',
    year: '2022 - 2025',
    summary:
      'Production cross-platform mobile applications built in Flutter and React Native for property discovery, listings, and accommodation booking.',
    problem:
      'Clients in real estate and hospitality needed fast native iOS and Android apps backed by real-time search, authentication, and booking workflows.',
    architecture:
      'Modular Flutter + Firebase real estate app and React Native + Node.js booking platform designed for rapid white-label deployment.',
    highlights: [
      'Engineered Flutter + Firebase real estate listing and search workflows',
      'Built React Native + Node.js accommodation booking flows',
      'Delivered as part of 200+ shipped client web and mobile engagements',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'React Native', 'Node.js', 'PHP/Laravel'],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: '2023 - Present',
    role: 'Technical Lead & Senior Full Stack Engineer',
    company: 'Webpenter Inc',
    companyUrl: 'https://www.webpenter.com',
    location: 'Lahore, Pakistan (Remote)',
    summary:
      'Leading full-stack web, mobile, and AI automation architecture across SaaS builds and international client products.',
    achievements: [
      'Architected and shipped web and mobile applications using React, Vue 3, TypeScript, Node.js, PHP/Laravel, Flutter, and React Native.',
      'Led engineering delivery and code reviews across distributed developer teams, contributing to 200+ shipped projects.',
      'Built internal developer security tools (MCP-Shield) and zero-cost serverless AI automation pipelines on GitHub Actions.',
    ],
    stack: ['React', 'Vue.js', 'TypeScript', 'Node.js', 'PHP/Laravel', 'Python', 'AI/MCP'],
  },
  {
    period: '2021 - 2023',
    role: 'Full Stack Web & Mobile Developer',
    company: 'Webpenter Inc',
    companyUrl: 'https://www.webpenter.com',
    location: 'Remote',
    summary:
      'Built custom web platforms, REST APIs, SaaS dashboards, and cross-platform mobile apps for international startups and SMBs.',
    achievements: [
      'Engineered full-stack applications in PHP/Laravel, React, Vue.js, and Node.js with relational databases and third-party API integrations.',
      'Developed cross-platform mobile apps in Flutter and React Native for real estate and booking workflows.',
      'Scoped technical requirements directly with founders and product owners, delivering over $100K+ in completed software milestones.',
    ],
    stack: ['PHP', 'Laravel', 'React', 'Vue.js', 'Flutter', 'React Native', 'MySQL'],
  },
  {
    period: '2020 - 2021',
    role: 'Web Developer & Project Coordinator',
    company: 'Webpenter Inc',
    location: 'Remote',
    summary:
      'Transitioned into software engineering, shipping custom WordPress/PHP solutions, responsive interfaces, and managing agile sprint delivery.',
    achievements: [
      'Built custom WordPress themes, plugins, appointment systems, and responsive HTML/CSS/JS interfaces.',
      'Coordinated engineering sprints, QA testing, and client deployments using GitHub, Jira, Asana, and Slack.',
      'Improved page performance, mobile usability, and deployment reliability across production websites.',
    ],
    stack: ['WordPress', 'PHP', 'JavaScript', 'HTML5/CSS3', 'Git/GitHub', 'Jira'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend & Mobile',
    description: 'Fast, responsive web apps and cross-platform mobile products.',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React',
      'Vue 3',
      'Tailwind CSS',
      'Vite',
      'React Native / Expo',
      'Flutter & Dart',
      'PWA & Capacitor APK',
    ],
  },
  {
    title: 'Backend & Databases',
    description: 'Production APIs, relational backends, and custom CMS engineering.',
    items: [
      'Node.js',
      'Express',
      'PHP',
      'Laravel',
      'Python',
      'REST APIs',
      'WordPress Themes & Plugins',
      'Firebase',
      'MySQL / PostgreSQL',
    ],
  },
  {
    title: 'AI, Security & Automation',
    description: 'Custom LLM training, MCP security tooling, and automated CI pipelines.',
    items: [
      'LLM Training & Fine-Tuning',
      'Model Evaluation (85-90% Acc)',
      'Gemini & Imagen APIs',
      'MCP Tooling & Auditing',
      'GitHub Actions CI/CD',
      'OAuth2 Automation',
      'Web Scraping (Python)',
    ],
  },
  {
    title: 'Engineering & Delivery',
    description: 'Clean Git workflows, cloud deployments, and remote collaboration.',
    items: [
      'System Architecture',
      'Technical Leadership',
      'Code Reviews & QA',
      'Git & GitHub Workflows',
      'Vercel Deployment',
      'Jira & Asana',
      'Agile / Remote Teams',
    ],
  },
];

export const aiWorkflow = {
  heading: 'How I use AI coding agents to ship faster without cutting corners',
  intro:
    'Modern engineering is about combining strong system fundamentals with agentic tooling. I use Claude Code, Cursor, and Antigravity IDE daily inside a structured workflow with clear repo rules, security auditing, and strict human review.',
  tools: [
    {
      name: 'Claude Code',
      tag: 'Terminal Agent',
      description:
        'Used directly in the terminal for multi-file refactors, backend migrations, debugging failing builds, and maintaining repo-level architecture instructions in CLAUDE.md.',
      practices: [
        'Repo-wide context via CLAUDE.md conventions',
        'Automated test writing and build-error triage',
        'Fast Git workflows, PR summaries, and diff checks',
      ],
    },
    {
      name: 'Cursor & Antigravity IDE',
      tag: 'Agentic IDEs',
      description:
        'Used for end-to-end feature delivery, rapid UI/UX iteration, codebase exploration, and running parallel research, build, and live browser verification loops.',
      practices: [
        'Custom .cursorrules and reusable SKILL.md playbooks',
        'Live UI verification and visual regression checks',
        'Rapid prototyping from spec to production-ready code',
      ],
    },
    {
      name: 'MCP Tooling & Security',
      tag: 'Protocol & Safety',
      description:
        'Connecting documentation, APIs, and workspace tools via Model Context Protocol servers while keeping local environments locked down with mcp-shield.',
      practices: [
        'Built mcp-shield to audit MCP configs in under 50ms',
        'Blocks unpinned npx commands and shell injection risks',
        'Scoped permissions and clean secret handling',
      ],
    },
    {
      name: 'Disciplined Engineering Loop',
      tag: 'Quality First',
      description:
        'AI accelerates implementation, not accountability. Every generated change is verified against strict types, real runtime behavior, and clean architecture before merge.',
      practices: [
        'Zero blind copy-pasting: full manual diff review',
        'Strict TypeScript, linting, and production build gates',
        'Small, reversible commits built for team maintainability',
      ],
    },
  ] as AiWorkflowTool[],
  loop: [
    {
      step: '01',
      title: 'Spec & Rules',
      detail: 'Define scope, constraints, and CLAUDE.md / .cursorrules context.',
    },
    {
      step: '02',
      title: 'Agentic Build',
      detail: 'Implement across files with Claude Code, Cursor, or Antigravity IDE.',
    },
    {
      step: '03',
      title: 'Audit & Verify',
      detail: 'Run TypeScript checks, live browser tests, and mcp-shield audits.',
    },
    {
      step: '04',
      title: 'Review & Ship',
      detail: 'Inspect every diff line by line, commit cleanly, and deploy to Vercel.',
    },
  ] as AiWorkflowStep[],
};

export const services: ServiceItem[] = [
  {
    title: 'Full-Stack Web Engineering',
    description:
      'End-to-end feature and product development using React, Vue, TypeScript, Node.js, and PHP/Laravel with clean deployment on Vercel or cloud servers.',
    deliverables: ['Production SPAs & SaaS dashboards', 'REST APIs & serverless functions', 'Performance & SEO optimization'],
  },
  {
    title: 'AI Agents & Workflow Automation',
    description:
      'Practical automation that removes manual bottlenecks, from Gemini-powered pipelines to MCP security auditing and scheduled GitHub Actions workflows.',
    deliverables: ['LLM & Gemini API integrations', 'Zero-server GitHub Actions pipelines', 'Custom CLI & developer tools'],
  },
  {
    title: 'Cross-Platform Mobile & Offline Apps',
    description:
      'Mobile and offline-first software built with React Native (Expo), Flutter, or Capacitor PWAs so users get reliable native performance anywhere.',
    deliverables: ['iOS & Android builds (EAS / APK)', 'Offline-first PWA architecture', 'Bilingual RTL/LTR localization'],
  },
  {
    title: 'Technical Ownership & Remote Collaboration',
    description:
      'Clear async communication, accurate scoping, and full ownership from architecture to production release in distributed engineering teams.',
    deliverables: ['Clean architecture & PR reviews', 'Predictable sprint execution', 'Direct product & stakeholder alignment'],
  },
];
