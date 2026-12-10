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

export const profile = {
  name: 'Ayub Khokhar',
  initials: 'AK',
  handle: '@Ayubkhokhar',
  role: 'Senior Full Stack Engineer & AI Automation Builder',
  secondaryRole: 'COO at Webpenter LLC',
  availability: 'Open to Remote Engineering & Leadership Roles',
  location: 'Remote Worldwide',
  email: 'ayub@webpenter.com',
  avatarUrl: 'https://avatars.githubusercontent.com/u/90768330?v=4',
  links: {
    github: 'https://github.com/Ayubkhokhar',
    linkedin: 'https://www.linkedin.com/in/ayub-khokhar-424800219/',
    website: 'https://www.webpenter.com',
  },
  headline: 'Building production web apps, mobile products, and AI automation tools.',
  bio: 'Full Stack Developer and COO at Webpenter LLC with 10+ years of experience shipping software for global clients. I work across the full lifecycle: React, Vue, TypeScript, PHP/Laravel, Python, mobile apps, and AI-powered developer tooling. I care about clean architecture, reliable shipping, and measurable business outcomes.',
  stats: [
    { value: '10+', label: 'Years in Production' },
    { value: '$100K+', label: 'Client Projects Delivered' },
    { value: '15+', label: 'Open-Source & Public Repos' },
    { value: 'Full Stack', label: 'Web, Mobile & AI Systems' },
  ],
  terminalLines: [
    { prompt: 'whoami', output: 'Ayub Khokhar - Senior Full Stack Engineer & COO' },
    { prompt: 'cat stack.txt', output: 'TypeScript, React, Vue, Node.js, PHP/Laravel, Python, React Native, Flutter' },
    { prompt: 'ls latest-shipped/', output: 'mcp-shield/  invoice-generator-apk/  linkedin-auto-post/  kyle-baugh-real-estate/' },
    { prompt: 'status --remote', output: 'ONLINE | Available for Full-Stack, AI Engineering & Technical Lead roles' },
  ],
};

export const projects: ProjectItem[] = [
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
    id: 'voice-generator',
    title: 'AI Voice Generation Studio',
    subtitle: 'Gemini-Powered Speech Synthesis Web App',
    category: 'AI & Automation',
    year: '2025',
    summary:
      'Interactive React and TypeScript web application for generating and previewing AI voiceovers using the Gemini API.',
    problem:
      'Content creators needed a lightweight browser interface to experiment with AI voice synthesis without complex audio DAWs.',
    architecture:
      'Vite + React + TypeScript frontend integrating Gemini API services with clean audio playback controls and reusable presets.',
    highlights: [
      'Clean TypeScript architecture with modular service layer',
      'Direct Gemini API integration for fast audio generation',
      'Shipped across multiple iterations (voice-generator & voice-generation-pro)',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Gemini API'],
    githubUrl: 'https://github.com/Ayubkhokhar/voice-generator',
  },
  {
    id: 'webpenter-agency',
    title: 'Webpenter LLC & Proprietary Apps',
    subtitle: 'Agency Platform, Flutter Real Estate & Booking Apps',
    category: 'Full Stack & Web',
    year: '2020 - Present',
    summary:
      'Official company platform and proprietary mobile products (Flutter real estate app and React Native booking app) led as COO and Senior Developer.',
    problem:
      'Scaling an engineering agency requires both a high-converting client storefront and reusable proprietary products for recurring real estate and hospitality clients.',
    architecture:
      'Custom WordPress/PHP web presence paired with proprietary Flutter + Firebase real estate solutions and React Native + Node.js booking platforms.',
    highlights: [
      'Led engineering and business operations delivering $100K+ in client projects',
      'Shipped proprietary Flutter real estate app and React Native booking platform',
      'Managed cross-functional engineering delivery with Jira, Asana, GitHub, and Slack',
    ],
    stack: ['PHP', 'Laravel', 'WordPress', 'Flutter', 'React Native', 'Node.js'],
    liveUrl: 'https://www.webpenter.com',
    liveLabel: 'Visit Webpenter',
  },
];

export const experience: ExperienceItem[] = [
  {
    period: 'Present',
    role: 'COO & Senior Full Stack Developer',
    company: 'Webpenter LLC',
    companyUrl: 'https://www.webpenter.com',
    location: 'Remote',
    summary:
      'Leading software engineering, product architecture, and day-to-day company operations across client engagements and internal AI/mobile products.',
    achievements: [
      'Direct technical architecture and delivery across full-stack web, mobile (React Native & Flutter), and AI automation systems.',
      'Oversee engineering workflows, code reviews, CI/CD pipelines, and client communication across distributed teams.',
      'Built internal developer security tools (MCP-Shield) and serverless AI automation pipelines.',
    ],
    stack: ['React', 'Vue.js', 'TypeScript', 'Node.js', 'PHP/Laravel', 'Python', 'AI/MCP'],
  },
  {
    period: '2020 - Present',
    role: 'Senior Business Developer & Technical Lead',
    company: 'Webpenter LLC',
    companyUrl: 'https://www.webpenter.com',
    location: 'Remote',
    summary:
      'Bridging technical scoping and client acquisition, translating business goals into clear engineering roadmaps and delivered revenue.',
    achievements: [
      'Closed and delivered over $100K+ in client software projects across web, e-commerce, and mobile.',
      'Scoped technical proposals, architecture estimates, and milestone delivery plans for international clients.',
      'Established long-term client retainers and agency delivery standards using Jira, Asana, and Slack.',
    ],
    stack: ['Technical Scoping', 'Client Delivery', 'Upwork Growth', 'Jira', 'Asana'],
  },
  {
    period: '2018 - 2020',
    role: 'Full Stack Web Developer',
    company: 'Client & Agency Delivery',
    location: 'Remote',
    summary:
      'Designed and built custom web applications, APIs, and business portals for international clients.',
    achievements: [
      'Engineered full-stack applications using PHP, Laravel, Vue.js, React, and relational databases.',
      'Built custom booking, appointment, and CRM workflows tailored to client operations.',
      'Improved page load speed, mobile responsiveness, and deployment reliability across client sites.',
    ],
    stack: ['PHP', 'Laravel', 'JavaScript', 'Vue.js', 'React', 'MySQL'],
  },
  {
    period: '2016 - 2018',
    role: 'WordPress Developer',
    company: 'Web Development & Custom Themes',
    location: 'Remote',
    summary:
      'Specialized in custom WordPress themes, plugin engineering, performance tuning, and bespoke client websites.',
    achievements: [
      'Developed custom WordPress themes and plugins from scratch without bloated page-builder overhead.',
      'Built responsive HTML email templates and custom client dashboards.',
      'Maintained production WordPress deployments, security hardening, and migrations.',
    ],
    stack: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript'],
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
    title: 'Backend & CMS',
    description: 'Production APIs, relational backends, and custom WordPress engineering.',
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
    description: 'Practical AI workflows, MCP security tooling, and zero-cost CI pipelines.',
    items: [
      'Gemini API',
      'Imagen API',
      'MCP Tooling & Auditing',
      'GitHub Actions CI/CD',
      'OAuth2 Automation',
      'YouTube & LinkedIn APIs',
      'Web Scraping (Cheerio/Python)',
    ],
  },
  {
    title: 'Leadership & Delivery',
    description: 'Shipping on time, scoping accurately, and running distributed teams.',
    items: [
      'Technical Architecture',
      'Agency Operations (COO)',
      'Client Scoping ($100K+)',
      'Git & GitHub Workflows',
      'Vercel Deployment',
      'Jira & Asana',
      'Agile / Scrum',
    ],
  },
];

export const services: ServiceItem[] = [
  {
    title: 'Full-Stack Web Engineering',
    description:
      'End-to-end product development using React, Vue, TypeScript, Node.js, and PHP/Laravel with clean deployment on Vercel or cloud servers.',
    deliverables: ['Production SPAs & dashboards', 'REST APIs & serverless functions', 'Performance & SEO optimization'],
  },
  {
    title: 'AI Agents & Workflow Automation',
    description:
      'Practical automation that removes manual bottlenecks, from Gemini-powered content engines to MCP security auditing and scheduled GitHub Actions pipelines.',
    deliverables: ['LLM & Gemini API integrations', 'Zero-server GitHub Actions pipelines', 'Custom CLI & developer tools'],
  },
  {
    title: 'Cross-Platform Mobile & Offline Apps',
    description:
      'Mobile and offline-first software built with React Native (Expo), Flutter, or Capacitor PWAs so teams can work reliably anywhere.',
    deliverables: ['iOS & Android builds (EAS / APK)', 'Offline-first PWA architecture', 'Bilingual RTL/LTR localization'],
  },
  {
    title: 'Technical Leadership & Operations',
    description:
      'Hands-on engineering management that connects technical execution directly to revenue, client trust, and predictable shipping.',
    deliverables: ['Architecture reviews & roadmaps', 'Distributed team management', 'Client scoping & delivery ownership'],
  },
];
