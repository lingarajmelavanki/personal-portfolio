// ============================================================
// Portfolio Data — Lingaraj Melavanki
// ============================================================

export const personalInfo = {
  name: 'Lingaraj Melavanki',
  shortName: 'Lingaraj',
  initials: 'LM',
  tagline: 'Building the web, one commit at a time.',
  role: 'Full Stack Developer',
  status: 'Aspiring',
  degree: 'Bachelor of Engineering (B.E.)',
  college: 'Dr. Ambedkar Institute of Technology',
  collegeShort: 'Dr. AIT',
  location: 'Bengaluru,Karnataka',
  locationShort: 'Bengaluru, KA',
  email: 'lingarajmelavanki@gmail.com',
  github: 'https://github.com/lingarajmelavanki',
  linkedin: 'https://linkedin.com/in/lingarajmelavanki',
  twitter: 'https://twitter.com/lingaraj_dev',
  bio: `I'm a B.E. Computer Science student at Dr. Ambedkar Institute of Technology, 
  deeply passionate about building full-stack web applications that solve real problems. 
  Currently in my 6th semester, I'm actively building projects with Node.js, Express.js, 
  and MySQL while sharpening my frontend skills with React. I believe in writing clean, 
  scalable code and learning through hands-on projects.`,
  shortBio: 'B.E. CS student by day, full-stack developer by passion. Building things that matter with code.',
  currentlyLearning: ['Backend Development', 'Node.js', 'Express.js', 'REST API Design'],
  resumeUrl: '',
  availableForWork: true,
}

// ============================================================
// Skills
// ============================================================
export const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    icon: '⚡',
    color: '#7c3aed',
    skills: [
      { name: 'C Programming', level: 78, icon: '🔷', description: 'Data structures, algorithms, systems programming' },
      { name: 'Python', level: 72, icon: '🐍', description: 'Scripting, automation, data processing' },
      { name: 'JavaScript', level: 70, icon: '📜', description: 'ES6+, async/await, functional patterns' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: '🎨',
    color: '#06b6d4',
    skills: [
      { name: 'HTML5', level: 88, icon: '🏗️', description: 'Semantic markup, accessibility, SEO' },
      { name: 'CSS3', level: 82, icon: '🎨', description: 'Flexbox, Grid, animations, responsive design' },
      { name: 'JavaScript', level: 70, icon: '⚡', description: 'DOM manipulation, events, fetch API' },
      { name: 'Bootstrap 5', level: 75, icon: '📐', description: 'Component library, responsive grids' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: '⚙️',
    color: '#22c55e',
    skills: [
      { name: 'Node.js', level: 52, icon: '💚', description: 'Currently learning — server-side JavaScript' },
      { name: 'Express.js', level: 48, icon: '🚀', description: 'Currently learning — REST API framework' },
      { name: 'REST APIs', level: 55, icon: '🔌', description: 'API design, HTTP methods, JSON' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: '🗄️',
    color: '#f59e0b',
    skills: [
      { name: 'MySQL', level: 75, icon: '🗄️', description: 'DDL/DML/DCL/TCL, joins, stored procedures' },
      { name: 'SQL', level: 78, icon: '📊', description: 'Complex queries, normalization, indexing' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: '🛠️',
    color: '#ec4899',
    skills: [
      { name: 'Git & GitHub', level: 68, icon: '🐙', description: 'Version control, branching, pull requests' },
      { name: 'VS Code', level: 88, icon: '💻', description: 'Extensions, debugging, shortcuts' },
      { name: 'Linux', level: 58, icon: '🐧', description: 'Command line, file system, bash scripting' },
      { name: 'Postman', level: 65, icon: '📮', description: 'API testing, collections, environments' },
    ],
  },
]

// ============================================================
// Tech Stack (for floating cards section)
// ============================================================
export const techStack = [
  { name: 'JavaScript', color: '#f7df1e', bg: '#1a1a00', level: 70, category: 'Language' },
  { name: 'Python', color: '#3776ab', bg: '#001a2e', level: 72, category: 'Language' },
  { name: 'C', color: '#a8b9cc', bg: '#1a1820', level: 78, category: 'Language' },
  { name: 'HTML5', color: '#e34f26', bg: '#2e0a00', level: 88, category: 'Frontend' },
  { name: 'CSS3', color: '#1572b6', bg: '#001a2e', level: 82, category: 'Frontend' },
  { name: 'Bootstrap', color: '#7952b3', bg: '#1a0f2e', level: 75, category: 'Frontend' },
  { name: 'Node.js', color: '#339933', bg: '#001a00', level: 52, category: 'Backend' },
  { name: 'Express', color: '#ffffff', bg: '#0d0d0d', level: 48, category: 'Backend' },
  { name: 'MySQL', color: '#4479a1', bg: '#001529', level: 75, category: 'Database' },
  { name: 'Git', color: '#f05032', bg: '#2e0800', level: 68, category: 'Tool' },
  { name: 'VS Code', color: '#007acc', bg: '#001829', level: 88, category: 'Tool' },
  { name: 'Linux', color: '#fcc624', bg: '#1a1200', level: 58, category: 'Tool' },
]

// ============================================================
// Projects
// ============================================================
export const projects = [
  {
    id: 1,
    title: 'Car Manufacturing Management System',
    subtitle: 'Full-Stack Enterprise Web Application',
    description:
      'A comprehensive management platform for car manufacturing operations, featuring real-time dashboards, role-based access control, inventory tracking, and production analytics. Built with a Node.js/Express REST API backend and a Bootstrap 5 multi-page frontend.',
    longDescription:
      'This system handles the complete lifecycle of a car manufacturing operation — from raw material inventory to finished vehicle dispatch. The backend exposes 30+ REST API endpoints with JWT authentication, role-based access (Admin / Manager / Worker), and full CRUD operations across 10+ MySQL tables. The frontend uses Chart.js for production dashboards and Bootstrap 5 for responsive multi-page layouts.',
    gradient: 'from-violet-600/20 to-cyan-500/10',
    accentColor: '#7c3aed',
    tags: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'REST API', 'Bootstrap 5', 'Chart.js'],
    github: 'https://github.com/lingarajmelavanki/car-manufacturing-system',
    demo: '#',
    year: '2026',
    status: 'Completed',
    stats: [
      { label: 'API Endpoints', value: '30+' },
      { label: 'DB Tables', value: '10+' },
      { label: 'Role Levels', value: '3' },
      { label: 'Dashboard Charts', value: '6' },
    ],
    features: [
      'JWT Authentication with role-based access (Admin / Manager / Worker)',
      'Real-time production dashboards with Chart.js visualizations',
      '30+ REST API endpoints for full CRUD operations',
      'Inventory, orders, employees, and quality control modules',
      'Responsive multi-page Bootstrap 5 frontend',
      'MySQL database with normalized schema and stored procedures',
    ],
  },
  {
    id: 2,
    title: 'Mysore Bus Tracking Application',
    subtitle: 'Real-Time Transit Route Management',
    description:
      'A conceptual real-time bus tracking platform for Mysore city — featuring interactive route maps, live bus position simulation, ETA predictions, and a user-friendly dashboard for commuters to plan their journeys.',
    longDescription:
      'Designed to solve the daily commute challenge for Mysore residents, this application features route management with stop-by-stop data, simulated real-time bus position updates via WebSocket, ETA calculation, and a clean user dashboard. The admin panel supports adding and editing routes, stops, and bus schedules.',
    gradient: 'from-cyan-600/20 to-emerald-500/10',
    accentColor: '#06b6d4',
    tags: ['Node.js', 'Express.js', 'MySQL', 'WebSocket', 'JavaScript', 'CSS3'],
    github: 'https://github.com/lingarajmelavanki/mysore-bus-tracker',
    demo: '#',
    year: '2026',
    status: 'In Development',
    stats: [
      { label: 'Bus Routes', value: '25+' },
      { label: 'Bus Stops', value: '200+' },
      { label: 'Active Users', value: 'Concept' },
      { label: 'Cities', value: '1' },
    ],
    features: [
      'Interactive route visualization with stop-by-stop details',
      'Simulated real-time bus position updates',
      'ETA estimation based on route distance and traffic',
      'User dashboard for favourite routes and saved journeys',
      'Admin panel for route, stop, and schedule management',
      'Mobile-responsive design for on-the-go use',
    ],
  },
  {
    id: 3,
    title: 'Student Management System',
    subtitle: 'Academic Records & CRUD Platform',
    description:
      'A clean, efficient student management portal for academic institutions — handling student records, attendance tracking, grade management, and report generation with a simple yet powerful interface.',
    longDescription:
      'Built as a practical exercise in full-stack CRUD development, this system handles complete student lifecycle management. Features include student registration, course enrollment, attendance marking with percentage calculation, grade entry, and printable report generation. The backend uses MySQL with a well-normalized schema.',
    gradient: 'from-fuchsia-600/20 to-pink-500/10',
    accentColor: '#d946ef',
    tags: ['Node.js', 'Express.js', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/lingarajmelavanki/student-management',
    demo: '#',
    year: '2025',
    status: 'Completed',
    stats: [
      { label: 'CRUD Ops', value: 'Full' },
      { label: 'DB Tables', value: '8' },
      { label: 'Modules', value: '5' },
      { label: 'Reports', value: '3' },
    ],
    features: [
      'Full CRUD operations for student, course, and faculty data',
      'Attendance tracking with automatic percentage calculation',
      'Grade management and GPA computation',
      'Search, filter, and sort across all records',
      'Printable PDF report generation',
      'MySQL database with normalized relational schema',
    ],
  },
]

// ============================================================
// Experience / Timeline
// ============================================================
export const timeline = [
  {
    year: '2024',
    title: 'Started B.E. Computer Science',
    subtitle: 'Dr. Ambedkar Institute of Technology, Bengaluru',
    description: 'Began my engineering journey. Learned C programming fundamentals, discrete mathematics, and got my first taste of problem-solving through code.',
    icon: '🎓',
    color: '#7c3aed',
    tags: ['C Programming', 'Mathematics', 'Logic Design'],
    type: 'education',
  },
  {
    year: '2025',
    title: 'Web Development Fundamentals',
    subtitle: 'Self-Study + Academic Projects',
    description: 'Dived deep into HTML5, CSS3, and JavaScript. Built my first interactive web pages and learned responsive design principles with Bootstrap.',
    icon: '🌐',
    color: '#06b6d4',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Git'],
    type: 'skill',
  },
  {
    year: '2025',
    title: 'Python & Data Structures',
    subtitle: 'Academic + Personal Projects',
    description: 'Completed Python programming, implementing data structures like stacks, queues, trees, and graphs. Built automation scripts for file management.',
    icon: '🐍',
    color: '#22c55e',
    tags: ['Python', 'Data Structures', 'Algorithms'],
    type: 'skill',
  },
  {
    year: '2026',
    title: 'Database Engineering',
    subtitle: '4th Semester DBA Laboratory',
    description: 'Mastered MySQL through hands-on lab projects. Worked with DDL, DML, DCL, TCL commands, complex joins, stored procedures, and triggers.',
    icon: '🗄️',
    color: '#f59e0b',
    tags: ['MySQL', 'SQL', 'DBMS', 'Normalization'],
    type: 'project',
  },
  {
    year: '2026',
    title: 'Full-Stack Project: Car Manufacturing System',
    subtitle: 'Personal Project',
    description: 'Built a complete full-stack web application with Node.js/Express backend (30+ REST APIs), JWT auth, role-based access, and a Bootstrap 5 frontend with Chart.js dashboards.',
    icon: '🚗',
    color: '#ec4899',
    tags: ['Node.js', 'Express', 'MySQL', 'JWT', 'REST API', 'Chart.js'],
    type: 'project',
  },
  {
    year: '2026 → Now',
    title: 'Mastering Backend Development',
    subtitle: 'Active Learning Phase',
    description: 'Deepening knowledge in Node.js ecosystem, API design patterns, authentication/authorization, database optimization, and preparing for real-world backend engineering roles.',
    icon: '🚀',
    color: '#7c3aed',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Deployment'],
    type: 'current',
  },
]

// ============================================================
// Learning Roadmap
// ============================================================
export const roadmap = [
  { label: 'JavaScript (ES6+)', progress: 70, status: 'ongoing' },
  { label: 'Node.js', progress: 52, status: 'ongoing' },
  { label: 'Express.js', progress: 48, status: 'ongoing' },
  { label: 'REST API Design', progress: 55, status: 'ongoing' },
  { label: 'React.js', progress: 20, status: 'upcoming' },
  { label: 'Docker', progress: 5, status: 'upcoming' },
  { label: 'Cloud (AWS/GCP)', progress: 0, status: 'future' },
  { label: 'TypeScript', progress: 10, status: 'upcoming' },
]

// ============================================================
// GitHub Stats (realistic mock data for the analytics section)
// ============================================================
export const githubStats = {
  username: 'lingarajmelavanki',
  totalCommits: 312,
  totalRepos: 8,
  totalStars: 14,
  followers: 23,
  contributions: 345, // 312 commits + 33 PRs from activityData (Jan–Sep)
}

export const languageData = [
  { name: 'JavaScript', value: 38, color: '#f7df1e' },
  { name: 'Python', value: 22, color: '#3776ab' },
  { name: 'C', value: 18, color: '#a8b9cc' },
  { name: 'HTML/CSS', value: 15, color: '#e34f26' },
  { name: 'SQL', value: 7, color: '#4479a1' },
]

export const activityData = [
  { month: 'Jan', commits: 18, prs: 2 },
  { month: 'Feb', commits: 24, prs: 3 },
  { month: 'Mar', commits: 32, prs: 4 },
  { month: 'Apr', commits: 28, prs: 2 },
  { month: 'May', commits: 45, prs: 5 },
  { month: 'Jun', commits: 38, prs: 4 },
  { month: 'Jul', commits: 52, prs: 6 },
  { month: 'Aug', commits: 41, prs: 3 },
  { month: 'Sep', commits: 34, prs: 4 },
]

// ============================================================
// Certifications
// ============================================================
export const certifications = [
  {
    id: 1,
    title: 'Python Programming Essentials',
    issuer: 'Coursera / University of Michigan',
    date: 'Jun 2025',
    category: 'programming',
    color: '#3776ab',
    icon: '🐍',
    link: '#',
  },
  {
    id: 2,
    title: 'Introduction to Web Development',
    issuer: 'freeCodeCamp',
    date: 'Aug 2025',
    category: 'frontend',
    color: '#06b6d4',
    icon: '🌐',
    link: '#',
  },
  {
    id: 3,
    title: 'SQL & Database Design',
    issuer: 'HackerRank',
    date: 'Feb 2026',
    category: 'database',
    color: '#f59e0b',
    icon: '🗄️',
    link: '#',
  },
  {
    id: 4,
    title: 'Node.js Fundamentals',
    issuer: 'Udemy / Jonas Schmedtmann',
    date: 'Apr 2026',
    category: 'backend',
    color: '#22c55e',
    icon: '💚',
    link: '#',
  },
  {
    id: 5,
    title: 'Git & GitHub Essentials',
    issuer: 'GitHub Skills',
    date: 'Mar 2026',
    category: 'tools',
    color: '#7c3aed',
    icon: '🐙',
    link: '#',
  },
  {
    id: 6,
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'Oct 2025',
    category: 'frontend',
    color: '#ec4899',
    icon: '📱',
    link: '#',
  },
]

// ============================================================
// Achievements
// ============================================================
export const achievements = [
  { label: 'Projects Built', value: 8, suffix: '+', icon: '🚀', color: '#7c3aed' },
  { label: 'Technologies', value: 12, suffix: '+', icon: '⚡', color: '#06b6d4' },
  { label: 'GitHub Commits', value: 312, suffix: '+', icon: '💾', color: '#22c55e' },
  { label: 'Cups of Coffee', value: 500, suffix: '+', icon: '☕', color: '#f59e0b' },
  { label: 'Hours Coded', value: 800, suffix: '+', icon: '⏱️', color: '#ec4899' },
  { label: 'Problems Solved', value: 120, suffix: '+', icon: '🧩', color: '#d946ef' },
]

export const milestones = [
  { year: '2024', title: 'Started Engineering', description: 'Enrolled in B.E. Computer Science at Dr. AIT' },
  { year: '2025', title: 'First Web Project', description: 'Built first fully responsive website using HTML, CSS & JS' },
  { year: '2025', title: 'Python Proficiency', description: 'Completed Python with data structures and automation projects' },
  { year: '2026', title: 'Full-Stack Milestone', description: 'Shipped Car Manufacturing System with 30+ REST APIs' },
  { year: '2026', title: 'Backend Journey', description: 'Actively mastering Node.js, Express.js ecosystem' },
]

// ============================================================
// Navigation links
// ============================================================
export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Contact', href: '#contact' },
]
