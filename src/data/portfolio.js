// ============================================================
// Portfolio Data — Lingaraj Melavanki
// Verified from real profile & github.com/lingarajmelavanki
// ============================================================

export const personalInfo = {
  name: 'Lingaraj Melavanki',
  firstName: 'Lingaraj',
  initials: 'LM',
  role: 'Software Engineer',
  degree: 'B.E. Computer Science',
  college: 'Dr. Ambedkar Institute of Technology',
  collegeShort: 'Dr. AIT',
  batch: '2024–2028',
  semester: '6th',
  location: 'Bengaluru, Karnataka',
  locationShort: 'Bengaluru, IN',
  email: 'lingarajmelavanki@gmail.com',
  githubUsername: 'lingarajmelavanki',
  github: 'https://github.com/lingarajmelavanki',
  linkedin: 'https://linkedin.com/in/lingarajmelavanki',
  twitter: 'https://twitter.com/lingaraj_dev',
  resumeUrl: '',
  summary:
    '6th-semester Computer Science student at Dr. AIT, Bengaluru. I build full-stack web applications, backend APIs, and applied AI tools.',
}

export const projects = [
  {
    id: 'lexora',
    index: '01',
    repoName: 'ai-legal-companion_MiniProject',
    category: 'AI / ML',
    title: 'LEXORA — AI Legal Companion',
    subtitle: 'Multilingual AI document intelligence platform',
    summary:
      'Simplifies complex legal contracts, flags hidden risks with citations, and audits missing protective clauses in English, Kannada, and Hindi.',
    description:
      'Built with a Next.js / React 18 frontend and a FastAPI / Python 3.12 backend, LEXORA combines Google Gemini 2.5 Flash, deterministic legal heuristics, and grounded RAG with citations to inspect uploaded PDF, DOCX, and scanned OCR documents. Includes JWT authentication, a split-screen analysis studio, risk diagnostics, and executive PDF exports via ReportLab.',
    tags: ['TypeScript', 'Next.js', 'FastAPI', 'Python', 'Gemini AI', 'RAG', 'Docker'],
    github: 'https://github.com/lingarajmelavanki/ai-legal-companion_MiniProject',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Languages', value: 'EN / KN / HI' },
      { label: 'AI Model', value: 'Gemini 2.5 Flash' },
      { label: 'Ingestion', value: 'PDF / DOCX / OCR' },
      { label: 'Export', value: 'ReportLab PDF' },
    ],
    highlights: [
      'Multilingual interface and analysis in English, Kannada, and Hindi',
      'Split-screen analysis studio with risk detection and missing-clause checklists',
      'Grounded RAG pipeline returning evidence-backed citations',
      'JWT auth with Dockerized FastAPI and Next.js deployment setup',
    ],
  },
  {
    id: 'catalogcraft',
    index: '02',
    repoName: 'catalogcraft-ai',
    category: 'AI / ML',
    title: 'CatalogCraft AI',
    subtitle: 'TCS Technology Day prototype',
    summary:
      'Turns structured retail specifications into SEO-ready product descriptions with quality scoring, brand voice rules, and batch CSV/JSON workflows.',
    description:
      'Designed to help retail teams scale accurate product catalogues without hallucinations. CatalogCraft AI runs on a TypeScript React frontend and Python/Pandas backend with automatic dual AI mode — using the Anthropic Claude API when configured and falling back to a deterministic offline generator otherwise.',
    tags: ['TypeScript', 'React', 'Python', 'Pandas', 'Claude API', 'Tailwind CSS'],
    github: 'https://github.com/lingarajmelavanki/catalogcraft-ai',
    demo: 'https://catalogcraft-ai.vercel.app',
    year: '2026',
    facts: [
      { label: 'Modules', value: '7' },
      { label: 'Batch Input', value: 'CSV / JSON' },
      { label: 'AI Mode', value: 'Claude + Fallback' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    highlights: [
      'Single product generator with SEO metadata, bullets, and version history',
      'Failure-isolated CSV/JSON batch generator powered by Python Pandas',
      'Quality score breakdown across completeness, SEO, readability, and brand voice',
      'Side-by-side human review and approval workflow with analytics dashboard',
    ],
  },
  {
    id: 'clahe',
    index: '03',
    repoName: 'clahe-color-visualizer',
    category: 'AI / ML',
    title: 'CLAHE Color Visualizer',
    subtitle: 'CGIP interactive image enhancement app',
    summary:
      'Real-time Streamlit and OpenCV tool for perceptual contrast enhancement, sharpening, HSV tuning, and scientific pseudo-color generation.',
    description:
      'A lightweight local web app (~190 lines of Python) with no external APIs. Supports image upload, live webcam snapshots, and a built-in synthetic test pattern while letting users adjust CIELAB CLAHE clip limits, gamma lookup tables, unsharp masking, and false-color colormaps side by side.',
    tags: ['Python', 'Streamlit', 'OpenCV', 'NumPy'],
    github: 'https://github.com/lingarajmelavanki/clahe-color-visualizer',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Enhancement', value: 'CIELAB CLAHE' },
      { label: 'Colormaps', value: '4 Palettes' },
      { label: 'Inputs', value: 'Upload / Cam / Test' },
      { label: 'Export', value: 'PNG' },
    ],
    highlights: [
      'CLAHE on the LAB lightness channel (8×8 tiles) preserving color balance',
      'Gamma correction via rounded 256-entry cv2.LUT lookup table',
      'Unsharp masking, HSV shift, and Turbo / Inferno / Ocean / Bone colormaps',
      'Lossless neutral bypass, EXIF orientation fix, and one-click PNG export',
    ],
  },
  {
    id: 'car-manufacturing',
    index: '04',
    repoName: 'dbms-miniProject',
    category: 'Full-Stack',
    title: 'Car Manufacturing System',
    subtitle: 'Full-stack DBMS mini project',
    summary:
      'Plant operations platform built with Node.js, Express, MySQL, and Bootstrap 5 covering inventory, suppliers, assembly, employees, and sales.',
    description:
      'A complete relational DBMS web application spanning 11 pages and 8 core CRUD modules. Provides authentication, dashboard summary charts via Chart.js, manufacturing order tracking, assembly pipeline updates, reports, and a full SQL schema script for reproducible local setup.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'Bootstrap 5', 'Chart.js', 'JavaScript'],
    github: 'https://github.com/lingarajmelavanki/dbms-miniProject',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Pages', value: '11' },
      { label: 'CRUD Modules', value: '8' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Charts', value: 'Chart.js' },
    ],
    highlights: [
      'Login, summary dashboard, and visual reports pages',
      'CRUD workflows for car models, inventory, suppliers, and orders',
      'Employee records, assembly tracking, and sales modules',
      'Express REST backend paired with normalized MySQL setup script',
    ],
  },
  {
    id: 'credit-risk',
    index: '05',
    repoName: 'credit-card-default-risk-dashboard',
    category: 'Data',
    title: 'Credit Card Default Risk',
    subtitle: 'Python & Power BI risk profiling dashboard',
    summary:
      'Exploratory credit risk study of 30,000 UCI credit card clients analyzing default patterns by demographics, payment history, and credit limits.',
    description:
      'Uses Python, Pandas, and NumPy for data cleaning and segment-wise default profiling on the Kaggle UCI Credit Card Default Dataset. Findings are presented in an interactive Power BI dashboard comparing default rates across gender, education, marriage status, age groups, and credit limits.',
    tags: ['Python', 'Pandas', 'NumPy', 'Power BI'],
    github: 'https://github.com/lingarajmelavanki/credit-card-default-risk-dashboard',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Dataset', value: '30,000 Clients' },
      { label: 'Segments', value: '4 Dimensions' },
      { label: 'BI Tool', value: 'Power BI' },
      { label: 'Source', value: 'UCI / Kaggle' },
    ],
    highlights: [
      'Data cleaning and feature profiling with Pandas and NumPy',
      'Segment-wise default rate analysis by gender, education, marriage, and age',
      'Comparison of credit limits and repayment amounts against default risk',
      'Interactive Power BI dashboard tailored for risk decision-making',
    ],
  },
]

export const timeline = [
  {
    year: '2024',
    title: 'Started B.E. Computer Science',
    detail: 'Joined Dr. Ambedkar Institute of Technology, Bengaluru (2024–2028 batch). Foundations in C programming and discrete math.',
  },
  {
    year: '2025',
    title: 'Web Fundamentals & Python',
    detail: 'Built responsive web interfaces with HTML, CSS, JavaScript, and Bootstrap while practicing data structures and scripting in Python.',
  },
  {
    year: '2026',
    title: 'DBMS, Full-Stack & Applied AI',
    detail: 'Shipped the Car Manufacturing DBMS app, Credit Card Risk dashboard, CatalogCraft AI, LEXORA legal assistant, and CLAHE visualizer.',
  },
  {
    year: 'Now',
    title: '6th Semester — Backend & Systems',
    detail: 'Deepening Node.js, FastAPI, database design, and production deployment while looking for software engineering internships.',
  },
]

export const stackGroups = [
  {
    group: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'C'],
  },
  {
    group: 'Web & Backend',
    items: ['React', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Tailwind CSS', 'Bootstrap 5'],
  },
  {
    group: 'AI & Data',
    items: ['Google Gemini API', 'Anthropic Claude API', 'RAG Pipelines', 'OpenCV', 'Streamlit', 'Pandas', 'NumPy', 'Power BI'],
  },
  {
    group: 'Databases & Tools',
    items: ['MySQL', 'SQLite', 'PostgreSQL', 'Docker', 'Git & GitHub', 'Postman', 'Linux', 'VS Code'],
  },
]

// Graceful fallback values used only if live GitHub API is unreachable/rate-limited
export const githubFallback = {
  publicRepos: 6,
  followers: null,
  totalStars: 1,
  topLanguages: ['TypeScript', 'Python', 'JavaScript', 'HTML/CSS'],
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]
