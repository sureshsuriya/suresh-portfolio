import {
  Coffee,
  Leaf,
  ShieldCheck,
  Database,
  GitBranch,
  Globe,
  Terminal,
  Server,
  Layers,
  CheckCircle2,
  KeyRound,
  Cpu,
  Atom,
  Code2,
  Sparkles,
  Palette,
  Container,
  Workflow,
} from 'lucide-react'

export const profile = {
  mark: 'SP',
  name: 'Suresh P',
  location: 'Tiruchirappalli, Tamil Nadu, India',
  shortLocation: 'Tiruchirappalli, Tamil Nadu',
  availability: 'Open to Software Developer · Full Stack · Backend · Frontend · AI Roles',
  roleTitle: 'Software Developer',
  roleTech: ['Java · Spring Boot', 'Python · Django', 'React · TypeScript', 'Gemini AI'],
  heroDesc:
    'B.Sc. Computer Science graduate (2025) with two internships and seven full-stack builds across Java/Spring Boot, Python/Django, React/TypeScript, and Google Gemini AI. Built PayPilot AI for PayPal AI Hackathon 2026, ranked #79 of 47,935 in GSSoC 2026, and published in IJCCT.',
  email: 'sureshsurey4@gmail.com',
  githubUrl: 'https://github.com/sureshsuriya',
  githubLabel: 'github.com/sureshsuriya',
  linkedinUrl: 'https://linkedin.com/in/suresh-p-822b43230',
  linkedinLabel: 'linkedin.com/in/suresh-p',
  paperTitle: 'InsightQuest From Data',
  paperUrl: 'https://doi.org/10.47893/IJCCT.2023.1437',
  paperDoi: '10.47893/IJCCT.2023.1437',
  resumePath: '/resume.pdf',
}

export const heroHighlights = [
  { value: '#79 / 47,935', label: "GSSoC '26 Global Rank (A Tier)" },
  { value: '111 PRs', label: 'Merged Across 11 Repos' },
  { value: '2 Internships', label: 'T4TEQ & Bishop Heber CDIS' },
  { value: '7 Projects', label: 'Java · Python · React · AI' },
]

export const targetRoles = [
  'Software Developer',
  'Java Full Stack Developer',
  'Python / Django Developer',
  'React / TypeScript Frontend Developer',
  'AI-Enabled Full Stack Engineer',
]

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#opensource', label: 'Open Source' },
  { href: '#contact', label: 'Contact' },
]

export const aboutFacts = [
  {
    label: 'Education',
    value: 'B.Sc. Computer Science — Bishop Heber College',
    sub: 'Bharathidasan University · 2021 – 2025 · CGPA 7.33',
  },
  {
    label: 'National Award',
    value: '2nd Prize — Head Hunter, INTERFACE 2023',
    sub: 'Christ University, Bengaluru (National Technical Symposium)',
  },
  {
    label: 'Published Research',
    value: '"InsightQuest From Data" — IJCCT (Jul 2023)',
    sub: 'DOI: 10.47893/IJCCT.2023.1437',
  },
  {
    label: 'Venture',
    value: 'Co-Founder & Full Stack Developer — TripleTechPhoenix',
    sub: 'Trichy · 2024 – Present · Django + React studio',
  },
]

export const projectCategories = [
  'All',
  'AI & Automation',
  'Java Full Stack',
  'Python & Backend',
  'React & TypeScript',
]

export const projects = [
  {
    name: 'PayPilot AI',
    role: 'PayPal AI Hackathon 2026',
    featured: true,
    architecture: ['React 18 + TS', 'Java 22 · Spring Boot 3', 'Node.js · Gemini + Zod', 'PayPal Orders v2', 'MySQL 8'],
    categories: ['AI & Automation', 'Java Full Stack', 'React & TypeScript'],
    desc: 'AI-powered invoice and payment operations platform with separate Seller Operations and token-isolated Customer Payment portals.',
    bullets: [
      'Turns plain-English prompts into structured invoice drafts via Google Gemini + Zod with explicit seller SHA-256 snapshot approval',
      'Orchestrates PayPal Sandbox Orders v2 checkout in Spring Boot, marking invoices PAID only after backend capture verification',
      'Generates 256-bit SHA-256 hashed customer payment links (/pay/:token), SMTP email previews, and WhatsApp click-to-chat drafts',
    ],
    stack: ['Java 22', 'Spring Boot', 'React', 'TypeScript', 'Gemini AI', 'PayPal API', 'MySQL'],
    github: 'https://github.com/sureshsuriya/paypilot-ai',
    demo: null,
  },
  {
    name: 'BroCrewz Studio Platform',
    role: 'Full-Stack Agency Platform',
    featured: false,
    categories: ['Java Full Stack', 'React & TypeScript'],
    desc: 'Agency platform for managing client video projects, team workflows, and delivery pipelines with containerized CI/CD.',
    bullets: [
      'Built a Java 21 + Spring Boot 3 backend secured with Spring Security and stateless JWT authentication',
      'Crafted a modern React + Tailwind CSS + Framer Motion frontend for client and team delivery tracking',
      'Configured Docker, Docker Compose, and GitHub Actions CI/CD alongside MySQL 8 persistence',
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Spring Security', 'React', 'MySQL', 'Docker'],
    github: 'https://github.com/sureshsuriya/brocrewz-studio',
    demo: null,
  },
  {
    name: 'Trillion Trader',
    role: 'FinTech Broker Aggregator',
    featured: false,
    categories: ['Java Full Stack', 'React & TypeScript'],
    desc: 'Forex broker and prop-firm aggregator featuring trading calculators, educational resources, and a JWT-secured admin CMS.',
    bullets: [
      'Built broker comparisons, P&L calculators, and a JWT-secured admin CMS for blogs and reviews',
      'Engineered responsive React + TypeScript views with dynamic SEO meta tags, Open Graph, and Schema.org',
      'Deployed full-stack across Vercel, Render, and MongoDB Atlas',
    ],
    stack: ['React', 'TypeScript', 'Spring Boot', 'MongoDB', 'JWT'],
    github: 'https://github.com/sureshsuriya/trillion-trader',
    demo: null,
  },
  {
    name: 'Campus Event & Hall Booking',
    role: 'Role-Based Institutional System',
    featured: false,
    categories: ['Java Full Stack', 'React & TypeScript'],
    desc: 'Full-stack campus event management and hall booking platform with separate student and staff dashboards.',
    bullets: [
      'Implemented role-based authentication and dedicated dashboards for students and staff',
      'Built event creation, scheduling, and real-time hall booking workflows via REST APIs',
      'Connected React (Vite) frontend views to a Spring Boot + MongoDB backend',
    ],
    stack: ['React', 'Spring Boot', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/sureshsuriya/campus-event-management-system',
    demo: null,
  },
  {
    name: 'FormToHome',
    role: 'T4TEQ Internship · Apr – May 2026',
    featured: false,
    categories: ['Python & Backend'],
    desc: 'Service-request and agricultural marketplace connecting local sellers directly with nearby buyers.',
    bullets: [
      'Built end-to-end in Python / Django REST with MongoDB and a JS / HTML / CSS frontend',
      'Implemented user authentication, role-based access control, and location-based seller discovery',
      'Deployed to a live environment within a 1-month internship timeline',
    ],
    stack: ['Python', 'Django', 'MongoDB', 'JavaScript'],
    github: 'https://github.com/sureshsuriya/FormToHome',
    demo: null,
  },
  {
    name: 'HePTA',
    role: 'CDIS Internship — Bishop Heber College',
    featured: false,
    categories: ['Python & Backend'],
    desc: 'Campus-wide institutional web portal replacing manual paper-based workflows for student records and AQAR reporting.',
    bullets: [
      'Built an institutional web portal used campus-wide across departments in PHP and MySQL',
      'Designed a normalized 15+ table relational schema with complex JOIN queries',
      'Delivered end-to-end during a 4-month software development internship (Aug – Dec 2023)',
    ],
    stack: ['PHP', 'MySQL', 'SQL Schema Design'],
    github: null,
    demo: null,
  },
  {
    name: 'JobTrackr',
    role: 'Personal Automation Build',
    featured: false,
    categories: ['AI & Automation', 'Java Full Stack', 'React & TypeScript'],
    desc: 'Automated job application tracker that parses confirmation emails and logs pipeline status changes over time.',
    bullets: [
      'Integrates Gmail API to detect and parse job application-confirmation emails automatically',
      'Spring Boot backend tracks and updates application lifecycle states cleanly',
      'React dashboard visualizes the active application pipeline and progress over time',
    ],
    stack: ['Spring Boot', 'React', 'Gmail API'],
    github: null,
    demo: null,
  },
]

export const certifications = [
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', date: '2025' },
  { name: 'IBM Data Science', issuer: 'IBM · Coursera', date: '2025' },
  { name: 'Spring Boot', issuer: 'Coursera', date: '2025' },
  { name: 'Git & GitHub', issuer: 'Coursera', date: '2025' },
  { name: '5-Day AI Agents Intensive Course (Days 1–5)', issuer: 'Kaggle × Google', date: '2025' },
  { name: "GSSoC '26 Contributor — Rank #79 (A Tier)", issuer: 'GirlScript Foundation', date: '2026' },
  { name: 'MongoDB Schema Design Patterns & Anti-patterns', issuer: 'MongoDB (Credly)', date: 'Dec 2025' },
  { name: "From Relational Model (SQL) to MongoDB's Document Model", issuer: 'MongoDB University', date: 'Dec 2025' },
  { name: 'Data Analytics Job Simulation', issuer: 'Deloitte · Forage', date: 'Jan 2026' },
  { name: 'Introduction to End-to-End Analytics using Microsoft Fabric', issuer: 'Microsoft', date: '2025' },
  { name: 'Discover Data Analysis', issuer: 'Microsoft Learn', date: '2025' },
  { name: 'Django Full Stack Internship Certificate', issuer: 'T4TEQ Software Solutions', date: 'May 2026' },
  { name: 'Backend Development with Django', issuer: 'T4TEQ Software Solutions', date: '2026' },
  { name: 'Programming in Python', issuer: 'T4TEQ Software Solutions', date: '2026' },
  { name: 'Learning Spring 6 with Spring Boot 3', issuer: 'LinkedIn Learning', date: '2025' },
  { name: 'Introduction to Object-Oriented Programming with Python', issuer: 'Microsoft Learn', date: '2024' },
  { name: 'Introduction to Python', issuer: 'Microsoft Learn', date: '2024' },
  { name: 'Business Analysis & Process Management', issuer: 'Coursera Project Network', date: '2025' },
  { name: 'Blockchain Basics', issuer: 'LinkedIn Learning', date: 'May 2025' },
]

export const workshops = [
  { name: '2nd Prize — Head Hunter, INTERFACE 2023', issuer: 'Christ University, Bengaluru', date: '2023' },
  { name: 'Research Paper Writing Tools: LaTeX & Overleaf', issuer: 'CBIT, Hyderabad', date: 'Aug 2023' },
  { name: 'DevOps Workshop', issuer: 'SRM University', date: '2022' },
  { name: 'Web Designing Workshop', issuer: 'MarcelloTech', date: '2022' },
  { name: 'JavaScript (5-Day Course)', issuer: "Let's Upgrade", date: '2023' },
  { name: 'Paper Presentation, BOOTFEST 2k22', issuer: 'Bishop Heber College', date: '2022' },
]

export const experience = [
  {
    role: 'Co-Founder & Full Stack Developer',
    org: 'TripleTechPhoenix, Trichy',
    period: '2024 – Present',
    detail:
      'Co-founded a web development studio and built its core Django + React stack from scratch; own Git/Agile workflows, MySQL/MongoDB architecture decisions, client outreach, and proposals.',
  },
  {
    role: 'Open Source Contributor (Rank #79 · A Tier)',
    org: 'GSSoC 2026',
    period: 'May – Aug 2026',
    detail:
      'Ranked #79 of 47,935 participants globally with 111 PRs merged across 11 open-source projects — shipping unit tests, bug fixes, and feature improvements.',
  },
  {
    role: 'Software Development Intern',
    org: 'T4TEQ Software Solutions, Trichy',
    period: 'Apr – May 2026',
    detail:
      'Built FormToHome end-to-end in Python/Django with MongoDB and a JS/HTML/CSS frontend; implemented authentication, role-based access control, and live deployment within 1 month.',
  },
  {
    role: 'Software Development Intern',
    org: 'CDIS, Bishop Heber College, Trichy',
    period: 'Aug – Dec 2023',
    detail:
      'Built HePTA, a campus-wide institutional web portal in PHP/MySQL replacing manual paper workflows, backed by a normalized 15+ table schema and complex JOIN queries.',
  },
]

export const javaSkills = [
  { name: 'Java (21 / 22)', Icon: Coffee },
  { name: 'Spring Boot & MVC', Icon: Leaf },
  { name: 'Spring Security · JWT · OAuth2', Icon: ShieldCheck },
  { name: 'MySQL & PostgreSQL', Icon: Database },
  { name: 'REST API & SDLC', Icon: Globe },
  { name: 'OOP & Debugging', Icon: GitBranch },
]

export const pythonSkills = [
  { name: 'Python', Icon: Terminal },
  { name: 'Django & DRF', Icon: Server },
  { name: 'MongoDB', Icon: Layers },
  { name: 'Node.js & Express', Icon: Cpu },
  { name: 'Unit Testing (PyTest / Jest)', Icon: CheckCircle2 },
  { name: 'PayPal & External APIs', Icon: KeyRound },
]

export const aiFrontendSkills = [
  { name: 'React & Vite', Icon: Atom },
  { name: 'TypeScript & JS', Icon: Code2 },
  { name: 'Google Gemini API', Icon: Sparkles },
  { name: 'Tailwind CSS & HTML5', Icon: Palette },
  { name: 'Docker & CI/CD', Icon: Container },
  { name: 'Git · GitHub Actions · Agile', Icon: Workflow },
]

export const openSourceStats = [
  { value: '#79', label: 'Global Rank out of 47,935' },
  { value: '111', label: 'Pull Requests Merged' },
  { value: '11', label: 'Open-Source Projects' },
  { value: 'A Tier', label: "GSSoC '26 Recognition" },
]

export const contributions = [
  {
    repo: 'Checkora',
    detail: 'Filed issue #2180 and contributed Django unit test coverage for achievement and active-game logic in game/services.py',
    stack: 'Django · Python',
  },
  {
    repo: 'StudyPlan',
    detail: 'Resolved Open Graph metadata issues and engineered a 35-test Jest suite covering authentication workflows',
    stack: 'Node.js · SQLite · Gemini AI',
  },
  {
    repo: 'commitpulse',
    detail: 'Contributed issues and coverage improvements for utils/time.ts, hex validation, and SVG tooltip UX',
    stack: 'Next.js · TypeScript',
  },
  {
    repo: 'gitverse-nextjs',
    detail: 'Built a TypeScript test suite validating geminiService.ts AI integration behavior',
    stack: 'Next.js · TypeScript',
  },
]
