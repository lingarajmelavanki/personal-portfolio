// ============================================================
// Portfolio Data — Lingaraj Melavanki
// Grounded strictly in verified profile facts & public GitHub READMEs.
// Do NOT add fabricated metrics, internships, hackathons, or screenshots.
// ============================================================

export const SITE_URL = 'https://personal-portfolio-seven-ochre-10.vercel.app'

export const personalInfo = {
  name: 'Lingaraj Melavanki',
  firstName: 'Lingaraj',
  initials: 'LM',
  role: 'Computer Science Engineering Student | Aspiring Full Stack Developer',
  degree: 'B.E. Computer Science Engineering',
  college: 'Dr. Ambedkar Institute of Technology',
  collegeShort: 'Dr. AIT',
  batch: '2024–2028',
  semester: '6th',
  cgpa: '7.79',
  location: 'Bengaluru, Karnataka',
  locationShort: 'Bengaluru, IN',
  email: 'lingarajmelavanki@gmail.com',
  githubUsername: 'lingarajmelavanki',
  github: 'https://github.com/lingarajmelavanki',
  linkedin: 'https://linkedin.com/in/lingarajmelavanki',
  twitter: 'https://twitter.com/lingaraj_dev',
  // Set to '/resume.pdf' once you place your PDF at frontend/public/resume.pdf
  resumeUrl: '',
  summary:
    "I'm Lingaraj, a Computer Science Engineering student who enjoys understanding how things work under the hood. I build projects to explore software engineering, problem-solving and practical applications of technology. Currently strengthening my foundations in Java, DSA and full-stack development.",
  objective:
    'Become a strong software engineer and secure a solid software development placement.',
  focusAreas: [
    'Data Structures & Algorithms using Java',
    'Full Stack Development',
    'Backend Engineering',
    'Problem Solving',
    'AI-Powered Applications',
  ],
}

// Prioritized order: CLAHE -> AI Legal/Govt Doc Simplifier (LEXORA) -> Car Manufacturing -> CatalogCraft AI -> Credit Card Risk
export const projects = [
  {
    id: 'clahe',
    index: '01',
    repoName: 'clahe-color-visualizer',
    category: 'Image / AI',
    title: 'CLAHE Color Visualizer',
    subtitle: 'Interactive CGIP image enhancement & pseudo-color tool',
    summary:
      'Real-time Streamlit and OpenCV web app for perceptual contrast enhancement, sharpening, HSV tuning, and scientific pseudo-color generation.',
    problem:
      'Basic OpenCV scripts use static cv2.imshow() windows and global RGB histogram stretching that often washes out color balance, making live experimentation slow for CGIP learners.',
    solution:
      'Built a lightweight local web UI (~190 lines of Python, zero external APIs) that applies CLAHE on the CIELAB lightness channel only, paired with live sliders, side-by-side comparison, and one-click PNG download.',
    description:
      'A local interactive Computer Graphics and Image Processing (CGIP) mini project supporting file uploads (JPG/JPEG/PNG), webcam snapshots, and a built-in synthetic test pattern so anyone can experiment without preparing local files.',
    tags: ['Python', 'Streamlit', 'OpenCV', 'NumPy'],
    github: 'https://github.com/lingarajmelavanki/clahe-color-visualizer',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Enhancement', value: 'CIELAB CLAHE (8×8)' },
      { label: 'Colormaps', value: 'Turbo / Inferno / Ocean / Bone' },
      { label: 'Inputs', value: 'Upload / Webcam / Test' },
      { label: 'Codebase', value: '~190 lines Python' },
    ],
    architecture: {
      caption: 'Single-pass local image enhancement pipeline',
      nodes: [
        { title: 'Input Source', detail: 'JPG/PNG · Webcam · Test Pattern' },
        { title: 'EXIF & Pre-proc', detail: 'Auto-orient · RGB normalization' },
        { title: 'LAB CLAHE + LUT', detail: 'L-channel 8×8 · Gamma 256-LUT' },
        { title: 'Sharpen & Color', detail: 'Unsharp mask · HSV · Colormap' },
        { title: 'Preview & Export', detail: 'Side-by-side · PNG download' },
      ],
    },
    decisions: [
      'Applied CLAHE exclusively to the L channel in CIELAB space so local contrast improves without distorting chromaticity.',
      'Used a rounded 256-entry cv2.LUT lookup table for gamma correction instead of per-pixel floating-point power math.',
      'Implemented lossless neutral bypasses to skip HSV round-trips and gamma transforms when sliders sit at default values.',
    ],
    challenges: [
      'Handling rotated mobile photos properly via EXIF auto-orientation before running spatial filters.',
      'Ordering HSV tuning before grayscale colormap mapping so users can control which tones stand out in false-color output.',
    ],
    highlights: [
      'CIELAB L-channel CLAHE with adjustable clipLimit (1.0–6.0)',
      'Gamma correction (0.2–3.0) and unsharp masking (0.0–2.5 strength)',
      'Four scientific pseudo-color palettes via cv2.applyColorMap',
      'Zero external uploads — fully local execution',
    ],
    screenshots: [],
  },
  {
    id: 'lexora',
    index: '02',
    repoName: 'ai-legal-companion_MiniProject',
    category: 'AI / Full-Stack',
    title: 'LEXORA — AI Legal & Government Document Simplifier',
    subtitle: 'Multilingual AI document intelligence platform',
    summary:
      'Simplifies complex legal and government contracts, pinpoints hidden risks with citations, and audits missing clauses in English, Kannada, and Hindi.',
    problem:
      'Citizens frequently sign dense legal and government documents without understanding obligations, hidden risk clauses, or missing statutory protections — especially across regional languages.',
    solution:
      'Designed a full-stack multilingual platform combining document parsing (PDF/DOCX/OCR), Google Gemini 2.5 Flash, deterministic legal heuristics, grounded RAG citations, and executive PDF exports.',
    description:
      'Built with a Next.js / React 18 frontend and a FastAPI / Python 3.12 backend, LEXORA supports English, Kannada, and Hindi. It offers a split-screen analysis studio, risk detection center, category-specific missing-clause checklists, JWT authentication with session tracking, and Dockerized local/container setup.',
    tags: ['TypeScript', 'Next.js', 'React', 'FastAPI', 'Python', 'Gemini AI', 'RAG', 'Docker', 'SQLite'],
    github: 'https://github.com/lingarajmelavanki/ai-legal-companion_MiniProject',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Languages', value: 'English / Kannada / Hindi' },
      { label: 'AI Engine', value: 'Gemini 2.5 Flash + Rules' },
      { label: 'Ingestion', value: 'PDF / DOCX / OCR' },
      { label: 'Export', value: 'ReportLab PDF' },
    ],
    architecture: {
      caption: 'Document ingestion, grounded RAG analysis, and report pipeline',
      nodes: [
        { title: 'Next.js Client', detail: 'Studio · Risk UI · EN/KN/HI' },
        { title: 'FastAPI Routers', detail: '/api/v1 · JWT Auth · Sessions' },
        { title: 'Extractor & RAG', detail: 'PyMuPDF · DOCX · OCR · Citations' },
        { title: 'Hybrid AI Engine', detail: 'Gemini 2.5 Flash + Legal Rules' },
        { title: 'Storage & PDF', detail: 'SQLite WAL / Postgres · ReportLab' },
      ],
    },
    decisions: [
      'Paired Gemini 2.5 Flash with a deterministic legal heuristics engine and statutory checklists rather than relying solely on raw LLM output.',
      'Structured backend around FastAPI REST routers (/api/v1) with clear separation between auth, extraction, classification, RAG, and PDF generation.',
      'Used grounded citations to tie risk findings back to evidence passages inside the source document.',
    ],
    challenges: [
      'Extracting clean text consistently across digital PDFs, Word documents, and scanned image uploads via OCR.',
      'Presenting legal summaries and risk explanations clearly across three languages (English, Kannada, and Hindi).',
    ],
    highlights: [
      'Split-screen document analysis studio and risk detection center',
      'Category-specific missing-clause statutory checklists',
      'JWT authentication with database-backed session tracking',
      'Docker and docker-compose setup for reproducible runs',
    ],
    screenshots: [],
  },
  {
    id: 'car-manufacturing',
    index: '03',
    repoName: 'dbms-miniProject',
    category: 'Full-Stack',
    title: 'Car Manufacturing Management System',
    subtitle: 'Full-stack relational DBMS web application',
    summary:
      'Plant operations platform built with Node.js, Express, MySQL, and Bootstrap 5 covering car models, inventory, suppliers, assembly, employees, and sales.',
    problem:
      'Manufacturing plants track tightly coupled records across models, raw inventory, suppliers, orders, assembly stages, employees, and sales — disconnected spreadsheets lead to inconsistent state.',
    solution:
      'Built a centralized multi-page DBMS web app with a normalized MySQL schema, an Express.js REST backend, CRUD modules for each entity, and Chart.js summary dashboards.',
    description:
      'A DBMS mini project spanning 11 HTML pages (index, login, dashboard, carmodels, inventory, suppliers, orders, employees, assembly, sales, reports) backed by Express.js routes, a dedicated MySQL connection module (db.js), and a full car_manufacturing.sql setup script.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Bootstrap 5', 'Chart.js'],
    github: 'https://github.com/lingarajmelavanki/dbms-miniProject',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Frontend Pages', value: '11 HTML Views' },
      { label: 'CRUD Modules', value: '8 Entities' },
      { label: 'Database', value: 'MySQL (SQL Script)' },
      { label: 'Visualization', value: 'Chart.js' },
    ],
    architecture: {
      caption: 'Three-tier web architecture for plant DBMS operations',
      nodes: [
        { title: 'Bootstrap 5 UI', detail: '11 pages · app.js · Chart.js' },
        { title: 'Express Server', detail: 'server.js · REST API routes' },
        { title: 'DB Connector', detail: 'db.js · parameterized queries' },
        { title: 'MySQL Schema', detail: 'car_manufacturing.sql (8 modules)' },
      ],
    },
    decisions: [
      'Separated frontend pages, backend routes (server.js), database pool/connection (db.js), and SQL schema (car_manufacturing.sql) for straightforward local setup.',
      'Shared common frontend utilities inside js/app.js so CRUD pages stay consistent without duplicating request logic.',
      'Provided a single SQL initialization script to recreate the full relational schema cleanly on any MySQL installation.',
    ],
    challenges: [
      'Coordinating foreign-key relationships across suppliers, inventory, orders, and assembly tracking pages without breaking CRUD flows.',
      'Translating raw relational rows into clear dashboard summaries and report charts using Chart.js.',
    ],
    highlights: [
      'Login, dashboard overview, and visual reports views',
      'End-to-end CRUD across car models, inventory, suppliers, orders, employees, assembly, and sales',
      'Dedicated Node.js/Express API layer with MySQL persistence',
      'Reproducible database setup via included SQL script',
    ],
    screenshots: [],
  },
  {
    id: 'catalogcraft',
    index: '04',
    repoName: 'catalogcraft-ai',
    category: 'AI / Full-Stack',
    title: 'CatalogCraft AI',
    subtitle: 'TCS Technology Day prototype — retail content generator',
    summary:
      'Turns structured retail specifications (form, CSV, or JSON) into SEO-ready product descriptions with quality scoring, brand rules, and review workflows.',
    problem:
      'Manual retail copywriting across thousands of SKUs is slow and inconsistent, while ungrounded AI tools risk hallucinating unverified product specs, materials, or warranties.',
    solution:
      'Built a schema-grounded generator with quality scoring (completeness, SEO, readability, brand voice), failure-isolated batch CSV/JSON processing, and human-in-the-loop review workflows.',
    description:
      'Created as a TCS Technology Day prototype with a TypeScript React frontend and Python/Pandas backend. Features automatic dual AI mode: it calls the Anthropic Claude API (claude-3-5-sonnet-20241022) when ANTHROPIC_API_KEY is configured and switches cleanly to a deterministic offline MockGenerator otherwise.',
    tags: ['TypeScript', 'React', 'Python', 'Pandas', 'Claude API', 'Recharts', 'Tailwind CSS'],
    github: 'https://github.com/lingarajmelavanki/catalogcraft-ai',
    demo: 'https://catalogcraft-ai.vercel.app',
    year: '2026',
    facts: [
      { label: 'Core Modules', value: '7 Routes' },
      { label: 'Batch Input', value: 'CSV / JSON (Pandas)' },
      { label: 'AI Mode', value: 'Claude + Mock Fallback' },
      { label: 'Live Host', value: 'Vercel' },
    ],
    architecture: {
      caption: 'Schema-grounded generation with dual-mode resilience and human review',
      nodes: [
        { title: 'Product Specs', detail: 'Form · CSV · JSON upload' },
        { title: 'Pandas Validator', detail: 'Schema checks · Row errors' },
        { title: 'Dual AI Engine', detail: 'Claude API or MockGenerator' },
        { title: 'Quality Scorer', detail: 'SEO · Brand · Readability' },
        { title: 'Human Review', detail: 'Side-by-side edit · Approve' },
      ],
    },
    decisions: [
      'Added an automatic offline MockGenerator fallback so demos and tests stay functional without requiring an active API key.',
      'Isolated row-level failures during batch generation so a single malformed record never stops the remaining catalogue items.',
      'Enforced human-in-the-loop review with side-by-side original spec comparison and approval status tracking.',
    ],
    challenges: [
      'Balancing structured SKU attributes (dimensions, materials, specs) with natural SEO copy without inventing missing facts.',
      'Designing clear row-level validation reporting and one-click retry inside the batch workflow.',
    ],
    highlights: [
      'Single product generator with SEO metadata, bullets, and version history',
      'Drag-and-drop CSV/JSON batch processing with retry support',
      'Configurable brand voice, preferred/prohibited words, and disclaimers',
      'Analytics dashboard with quality buckets and content status breakdown',
    ],
    screenshots: [],
  },
  {
    id: 'credit-risk',
    index: '05',
    repoName: 'credit-card-default-risk-dashboard',
    category: 'Data',
    title: 'Credit Card Default Risk Dashboard',
    subtitle: 'Python & Power BI credit risk profiling',
    summary:
      'Data analytics project studying spending and payment behavior across 30,000 UCI credit card clients to identify high-risk segments in Power BI.',
    problem:
      'Consumer banks need to spot which demographic and repayment-history segments carry elevated default risk rather than evaluating cardholders uniformly.',
    solution:
      'Cleaned and profiled the 30,000-client Kaggle UCI Credit Card Default Dataset using Python (Pandas, NumPy) and surfaced segment-wise risk comparisons in an interactive Power BI dashboard.',
    description:
      'Covers data cleaning, feature understanding, and segment-wise default analysis across gender, education, marriage status, and age group, alongside payment amount and credit limit comparisons for risk decision-making.',
    tags: ['Python', 'Pandas', 'NumPy', 'Power BI'],
    github: 'https://github.com/lingarajmelavanki/credit-card-default-risk-dashboard',
    demo: '',
    year: '2026',
    facts: [
      { label: 'Dataset', value: '30,000 Clients (UCI)' },
      { label: 'Dimensions', value: '4 Demographic Groups' },
      { label: 'Analysis', value: 'Python / Pandas / NumPy' },
      { label: 'Dashboard', value: 'Power BI' },
    ],
    architecture: {
      caption: 'Analytics workflow from raw dataset to interactive dashboard',
      nodes: [
        { title: 'UCI Dataset', detail: '30,000 credit card records' },
        { title: 'Python Cleaning', detail: 'Pandas · NumPy · Validation' },
        { title: 'Risk Profiling', detail: 'Default rates · Segments' },
        { title: 'Power BI Report', detail: 'Demographics · Credit limits' },
      ],
    },
    decisions: [
      'Used Python/Pandas for reproducible data cleaning and verification before modeling visual views inside Power BI.',
      'Grouped default analysis across four intuitive demographic segments plus repayment and credit-limit comparisons.',
    ],
    challenges: [
      'Interpreting bill amount and repayment history columns clearly so non-technical reviewers can act on high-risk segments.',
    ],
    highlights: [
      'Default rate breakdown by gender, education, marriage status, and age group',
      'Payment amount analysis and credit limit vs. default comparison',
      'Actionable segment profiling for consumer credit risk decisions',
    ],
    screenshots: [],
  },
]

export const engineeringTopics = [
  {
    id: 'request-flow',
    number: '01',
    title: 'Frontend ↔ Backend Communication',
    summary:
      'Stateless HTTP/JSON cycles separating UI rendering from server validation, business logic, and persistence.',
    evidence: 'Applied in Car Manufacturing System, LEXORA, and this portfolio’s /api/contact endpoint.',
    flow: ['Client UI', 'HTTP JSON', 'API Route', 'Controller', 'DB / Mail'],
  },
  {
    id: 'rest-api',
    number: '02',
    title: 'REST API Architecture',
    summary:
      'Resource-oriented routes, clear HTTP status codes (200 / 400 / 422 / 429 / 503), strict input validation, and structured error payloads.',
    evidence: 'Applied in FastAPI (/api/v1 routers in LEXORA) and Express.js endpoints (Car Manufacturing & Contact API).',
    flow: ['Validate', 'Authorize', 'Execute', 'Normalize Error', 'JSON Status'],
  },
  {
    id: 'database',
    number: '03',
    title: 'Relational Database Design',
    summary:
      'Normalized tables, foreign-key integrity, and reproducible SQL setup scripts separating schema from application code.',
    evidence: 'Applied in MySQL (car_manufacturing.sql across 8 entities) and SQLite WAL / PostgreSQL support in LEXORA.',
    flow: ['Entities', 'Relations', 'Constraints', 'Indexes', 'Queries'],
  },
  {
    id: 'auth',
    number: '04',
    title: 'Authentication & Security Hygiene',
    summary:
      'JWT-based auth flows with session tracking, header-injection stripping, HTML escaping, honeypot + rate-limit spam checks.',
    evidence: 'Applied in LEXORA (JWT + sessions) and this portfolio’s serverless contact handler.',
    flow: ['Login', 'JWT Issue', 'Verify Guard', 'Sanitize', 'Audit'],
  },
  {
    id: 'resilience',
    number: '05',
    title: 'Error Handling & Graceful Fallbacks',
    summary:
      'Never fail silently or fake success: explicit failure states, timeout/abort handling, offline fallbacks, and row-level isolation.',
    evidence: 'Applied in CatalogCraft AI (MockGenerator + batch isolation), GitHub live hook, and Contact form.',
    flow: ['Try Primary', 'Detect Fault', 'Fallback / Retry', 'Surface Status'],
  },
  {
    id: 'dsa',
    number: '06',
    title: 'Data Structures & Algorithms (Java)',
    summary:
      'Strengthening core problem-solving foundations in Java: time/space complexity analysis, arrays, linked lists, stacks, queues, hashing, and trees.',
    evidence: 'Active daily placement preparation track alongside 6th-semester CS coursework.',
    flow: ['Analyze', 'Model DS', 'Implement (Java)', 'Verify Edge Cases'],
  },
]

export const timeline = [
  {
    year: '2024',
    kind: 'Education',
    title: 'Started B.E. Computer Science Engineering',
    detail:
      'Joined Dr. Ambedkar Institute of Technology, Bengaluru (2024–2028 batch). Built foundations in C programming, logic, and discrete mathematics.',
  },
  {
    year: '2025',
    kind: 'Milestone',
    title: 'Core Web, Python & Databases',
    detail:
      'Expanded into HTML, CSS, JavaScript, Python, and SQL while practicing problem-solving and building responsive interfaces.',
  },
  {
    year: '2026',
    kind: 'Projects',
    title: 'Full-Stack, DBMS & Analytics Builds',
    detail:
      'Shipped the Car Manufacturing Management System (Node.js, Express, MySQL) and Credit Card Default Risk Dashboard (Python, Pandas, Power BI).',
  },
  {
    year: '2026',
    kind: 'Prototype',
    title: 'TCS Technology Day Prototype — CatalogCraft AI',
    detail:
      'Built a schema-grounded retail product description generator with Claude API + offline fallback, batch CSV/JSON processing, and review workflows.',
  },
  {
    year: '2026',
    kind: 'Projects',
    title: 'LEXORA & CLAHE Color Visualizer',
    detail:
      'Built the multilingual AI Legal & Government Document Simplifier (Next.js, FastAPI, Gemini, RAG) and the real-time CGIP image enhancer (Streamlit, OpenCV).',
  },
  {
    year: 'Now',
    kind: 'Learning',
    title: '6th Semester — Java, DSA & Backend Engineering',
    detail:
      'Current CGPA: 7.79. Focusing on Data Structures & Algorithms in Java, backend architecture, and placement preparation.',
  },
]

export const stackGroups = [
  {
    group: 'Languages',
    items: ['Java', 'JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'SQL'],
  },
  {
    group: 'Web & Backend',
    items: ['HTML', 'CSS', 'React', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind CSS', 'Bootstrap 5'],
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
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Journey', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]
