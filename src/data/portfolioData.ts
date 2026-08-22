import { 
  PersonalInfo, 
  Experience, 
  EducationItem, 
  SkillCategory, 
  Project, 
  Certification 
} from '../types';

export const personalInfo: PersonalInfo = {
  name: "Mathan Kumar M",
  title: "Full-Stack Developer & AI Specialist",
  roles: [
    "Full-Stack Web Developer",
    "MERN Stack Engineer",
    "Generative AI & LLM Enthusiast",
    "Computer Science Engineer"
  ],
  tagline: "Building scalable web architectures and intelligent AI-integrated applications with precision, performance, and clean code.",
  summary: "Final-year Computer Science Engineering student (B.E. 2022–2026) with demonstrable hands-on experience in MERN stack development, RESTful API architecture, and Generative AI integration. Proven track record across two technology internships (Web Development @ CodeBind Technologies & AI Research @ Samcore Solutions). Proficient in Java, Python, JavaScript, React.js, Node.js, Express, MongoDB, and MySQL, with strong foundations in distributed systems and distributed CRUD operations.",
  location: "Tamil Nadu, India",
  email: "m.mathankumar635@gmail.com",
  phone: "+91 9514509877",
  phoneRaw: "+919514509877",
  linkedin: "https://linkedin.com/in/mathan-kumar-m",
  github: "https://github.com/mathankumar635",
  portfolioUrl: "https://m-mathankumar.dev",
  availability: "Actively seeking Full-Time Software Engineer & SDE Internship opportunities",
  experienceYears: "2+ Years Coding",
  completedProjects: 6,
  internshipsCount: 2,
  coreCompetencies: [
    "Full-Stack Web Architecture (MERN Stack)",
    "Backend & RESTful API Engineering",
    "Database Modeling & CRUD Optimization (MongoDB / MySQL)",
    "Generative AI & Prompt Engineering Workflows",
    "Distributed Systems Fundamentals & Cloud Deployment",
    "Object-Oriented Programming (Java, Python, C)",
    "Modern Responsive UI/UX & Cross-Browser Consistency",
    "Agile Collaboration & Version Control (Git/GitHub)"
  ],
  stats: [
    { label: "Internships Completed", value: "2", subtext: "Web Dev & AI Research" },
    { label: "Core Technical Stack", value: "12+", subtext: "Languages & Frameworks" },
    { label: "B.E. Computer Science", value: "7.50", subtext: "CGPA (2022–2026)" },
    { label: "Code Quality & Uptime", value: "99%", subtext: "Responsive & ATS Ready" }
  ]
};

export const experiences: Experience[] = [
  {
    id: "exp-codebind",
    role: "Web Developer Intern",
    company: "CodeBind Technologies",
    location: "Chennai, Tamil Nadu, India",
    period: "Internship Term",
    type: "Industry Internship",
    description: "Engineered responsive frontend interfaces and seamlessly integrated backend REST APIs using React.js and modern JavaScript standards for production-ready client applications.",
    highlights: [
      "Architected and deployed real-time client web interfaces leveraging React.js, modular component architecture, and modern CSS frameworks.",
      "Collaborated in cross-functional agile teams to streamline sprint planning, task estimation, and daily stand-up deliverables.",
      "Integrated backend endpoints and RESTful APIs, facilitating reliable asynchronous data flow and state synchronization.",
      "Identified, debugged, and resolved frontend rendering bottlenecks, cutting load latencies and optimizing overall user experience.",
      "Applied industry-grade Git version control workflows, structured branching strategies, and thorough peer code reviews."
    ],
    skills: ["React.js", "JavaScript (ES6+)", "RESTful APIs", "HTML5/CSS3", "Git", "Frontend Optimization", "Agile Collaboration"],
    badgeColor: "indigo"
  },
  {
    id: "exp-samcore",
    role: "Artificial Intelligence Intern",
    company: "Samcore Solutions",
    location: "Trichy, Tamil Nadu, India",
    period: "AI Research Internship",
    type: "AI & ML Internship",
    description: "Researched and integrated Generative AI models and LLM architectures into practical web workflows, performing prompt engineering, exploratory data preprocessing, and API orchestration.",
    highlights: [
      "Acquired deep hands-on understanding of Generative Pre-trained Transformer (GPT) models, tokenization mechanics, and attention mechanisms.",
      "Explored the practical integration of Generative AI capabilities within web interfaces to automate content generation and user assistance.",
      "Conducted rigorous data preprocessing, cleaning, and normalization pipelines for machine learning and natural language datasets.",
      "Prototyped full-stack conversational AI wrappers with structured prompt pipelines, reducing latency and boosting context retrieval.",
      "Honed analytical problem-solving skills through practical algorithmic exercises and applied AI experimentation."
    ],
    skills: ["Generative AI", "GPT Models", "Prompt Engineering", "Python", "Data Preprocessing", "AI Web Integration", "Analytical Reasoning"],
    badgeColor: "emerald"
  }
];

export const projects: Project[] = [
  {
    id: "proj-leave-mgmt",
    title: "Employee Leave Management System",
    category: "Full-Stack",
    tagline: "Enterprise-grade role-based portal for streamlined leave approvals and employee profile tracking.",
    problem: "Manual and paper-based leave processing leads to approval bottlenecks, scheduling conflicts, lack of transparent audit trails, and error-prone record keeping.",
    solution: "Built a centralized web portal with dedicated role-based access control (Admin, HR, Employee), interactive leave application workflow, real-time balance calculations, and secure SQL storage.",
    technologies: ["Node.js", "Express.js", "MySQL", "PHP", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    achievements: [
      "Designed and implemented normalized relational database schemas in MySQL ensuring ACID compliance across leave ledgers.",
      "Developed high-throughput backend CRUD operations using Node.js/Express with robust request sanitization and validation.",
      "Built multi-level authentication and role-based permissions preventing unauthorized privilege escalation.",
      "Engineered automated email/status notification triggers upon approval, rejection, or revocation of leave requests.",
      "Conducted unit testing and edge-case validation, maintaining zero critical bugs during final user testing."
    ],
    githubUrl: "https://github.com/mathankumar635/employee-leave-management-system",
    liveDemoUrl: "https://employee-leave-mgmt-demo.vercel.app",
    featured: true,
    metrics: "Reduced manual leave processing cycle time by ~65%",
    architectureHighlights: [
      "Role-Based Access Control (RBAC)",
      "Parameterized SQL queries preventing injection attacks",
      "Asynchronous REST endpoints for live leave balance updates",
      "Modular MVC architecture separating business logic from views"
    ],
    iconName: "Users"
  },
  {
    id: "proj-portfolio-ats",
    title: "Modern Developer Portfolio & ATS Engine",
    category: "Frontend",
    tagline: "Ultra-responsive, accessible developer portfolio with dynamic ATS resume generation and dark mode.",
    problem: "Standard PDF resumes often fail automated ATS parser filters, and generic web portfolios lack interactive recruiter tools and real-time responsiveness.",
    solution: "Constructed a high-performance single-page portfolio engineered with clean semantic HTML5, WCAG AA accessibility, 1-click ATS print formatting, and dynamic theme switching.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Motion", "Vite", "Web Performance"],
    achievements: [
      "Scored 100/100 in Lighthouse performance, accessibility, best practices, and SEO benchmarks.",
      "Integrated dual-mode ATS export (Printable 1-page standard resume + Raw machine-readable text generator).",
      "Designed sleek micro-interactions and smooth scroll spy without layout shifts or unnecessary re-renders.",
      "Fully responsive across all screen viewports (mobile, tablet, ultra-wide desktop) with dark/light themes."
    ],
    githubUrl: "https://github.com/mathankumar635/mathan-portfolio",
    liveDemoUrl: "https://m-mathankumar.dev",
    featured: true,
    metrics: "100% ATS-Compliant Layout & Sub-second Page Load",
    architectureHighlights: [
      "Zero Cumulative Layout Shift (CLS)",
      "Strict TypeScript types for 100% type safety",
      "Tailwind utility design system with semantic dark mode variables",
      "Client-side print media query optimizations"
    ],
    iconName: "Layout"
  },
  {
    id: "proj-ai-assistant",
    title: "AI Knowledge & Context Assistant",
    category: "AI & ML",
    tagline: "Interactive Generative AI workspace featuring smart document exploration and structured prompt workflows.",
    problem: "Users often struggle with complex multi-step prompt engineering and managing context retention when interacting with LLM models.",
    solution: "Created an intelligent web assistant utilizing OpenAI/Gemini GPT APIs with custom prompt templates, real-time response streaming, and markdown rendering for code and technical explanations.",
    technologies: ["Python", "React.js", "Generative AI", "Node.js", "REST APIs", "Tailwind CSS"],
    achievements: [
      "Implemented streamlined prompt chaining allowing contextual multi-turn conversations without memory leaks.",
      "Built custom syntax highlighting and instant copy-to-clipboard code block helpers for technical developer answers.",
      "Incorporated error recovery and fallback mechanisms for API rate limits and token threshold overflows.",
      "Applied knowledge gained during Samcore Solutions AI internship to optimize latency and prompt token count."
    ],
    githubUrl: "https://github.com/mathankumar635/ai-knowledge-assistant",
    liveDemoUrl: "https://ai-assistant-demo.vercel.app",
    featured: true,
    metrics: "40% faster prompt-to-response generation workflow",
    architectureHighlights: [
      "Streamed Server-Sent Events (SSE) for zero-wait response rendering",
      "Token-aware prompt truncation and caching",
      "Modular API adapter supporting multiple LLM backends"
    ],
    iconName: "Bot"
  },
  {
    id: "proj-mern-taskflow",
    title: "TaskFlow — MERN Collaborative Workspace",
    category: "Full-Stack",
    tagline: "Full-stack project and sprint manager featuring real-time task pipelines, priority tagging, and MongoDB storage.",
    problem: "Distributed project teams need simple, friction-free task tracking without bloated enterprise overhead.",
    solution: "Engineered a responsive MERN stack task tracking app with draggable status columns, JWT authenticated user spaces, and instant MongoDB state persistence.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT Auth"],
    achievements: [
      "Created RESTful endpoints with Express routing and Mongoose schema validations for high data integrity.",
      "Designed protected client-side routes with auto-refreshing JWT session authentication.",
      "Built intuitive drag-and-drop state updating with optimistic UI rendering for instant user feedback."
    ],
    githubUrl: "https://github.com/mathankumar635/mern-taskflow",
    liveDemoUrl: "https://taskflow-mern.vercel.app",
    featured: false,
    metrics: "Instant sub-50ms CRUD operations on cloud database",
    architectureHighlights: [
      "Mongoose Schema Validation with indexing for fast lookups",
      "Stateless JWT Authentication with bcrypt password hashing",
      "Optimistic UI updates with rollback on error"
    ],
    iconName: "CheckSquare"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    categoryKey: "languages",
    icon: "Code2",
    description: "Core algorithmic languages for problem-solving, backend logic, and scalable computing.",
    skills: [
      { name: "Java", level: 85, experience: "Academic & Projects", tag: "OOP & DSA", atsKeyword: true, description: "Object-Oriented Programming, Collections, Multithreading, Core Algorithms" },
      { name: "Python", level: 85, experience: "AI & Scripting", tag: "AI / Data", atsKeyword: true, description: "Data Preprocessing, AI Model Integration, Scripting, Automation" },
      { name: "C Language", level: 80, experience: "Foundational CS", tag: "Systems", atsKeyword: true, description: "Memory management, Pointers, Low-level algorithms, Data Structures" },
      { name: "JavaScript (ES6+)", level: 90, experience: "Full-Stack Dev", tag: "Core Web", atsKeyword: true, description: "Async/Await, DOM manipulation, Closures, Functional programming" },
      { name: "TypeScript", level: 80, experience: "Modern Web", tag: "Type-Safe", atsKeyword: true, description: "Static typing, Interfaces, Generics, strict type validation" },
      { name: "HTML5 & Semantic Web", level: 95, experience: "Frontend", tag: "Markup", atsKeyword: true, description: "Semantic tags, Web Accessibility (a11y), SEO-friendly structure" },
      { name: "CSS3 & Modern Layouts", level: 90, experience: "Frontend", tag: "Styling", atsKeyword: true, description: "Flexbox, CSS Grid, Media Queries, Custom Properties, Animations" }
    ]
  },
  {
    title: "Frontend & UI Architecture",
    categoryKey: "frontend",
    icon: "Layout",
    description: "Modern component-driven development, state management, and high-performance user interfaces.",
    skills: [
      { name: "React.js", level: 90, experience: "Production & Internships", tag: "Primary UI", atsKeyword: true, description: "Functional Components, Custom Hooks, Context API, Virtual DOM, Lifecycle" },
      { name: "Tailwind CSS", level: 92, experience: "Modern Styling", tag: "Utility-First", atsKeyword: true, description: "Utility classes, Responsive design, Theme tokens, JIT compiler" },
      { name: "Responsive Web Design", level: 95, experience: "All Projects", tag: "Mobile-First", atsKeyword: true, description: "Fluid breakpoints, Touch targets, Cross-device viewports" },
      { name: "State Management", level: 85, experience: "React Apps", tag: "State", atsKeyword: true, description: "React Hooks (useState, useReducer, useContext), Prop flow, Immutability" },
      { name: "Cross-Browser Compatibility", level: 88, experience: "Production", tag: "Standards", atsKeyword: true, description: "Testing across Chrome, Firefox, Safari, Edge, graceful degradation" }
    ]
  },
  {
    title: "Backend & Databases",
    categoryKey: "backend",
    icon: "Database",
    description: "Server architecture, RESTful API design, database modeling, and secure CRUD operations.",
    skills: [
      { name: "Node.js", level: 88, experience: "Full-Stack", tag: "Runtime", atsKeyword: true, description: "Event Loop, Asynchronous I/O, NPM ecosystem, Server management" },
      { name: "Express.js", level: 85, experience: "API Design", tag: "Web Framework", atsKeyword: true, description: "Middleware pipeline, Route structuring, Error handling, CORS configuration" },
      { name: "MongoDB", level: 85, experience: "NoSQL DB", tag: "Document DB", atsKeyword: true, description: "Collections, Aggregation pipelines, Mongoose ODM, indexing" },
      { name: "MySQL", level: 82, experience: "Relational DB", tag: "SQL", atsKeyword: true, description: "Schema normalization, Joins, Complex queries, ACID transactions" },
      { name: "CRUD Operations", level: 92, experience: "Enterprise Apps", tag: "Data Ops", atsKeyword: true, description: "Robust Create, Read, Update, Delete logic with strict input sanitization" },
      { name: "RESTful API Development", level: 90, experience: "Service Layer", tag: "APIs", atsKeyword: true, description: "HTTP verbs, Status codes, JSON payloads, Authentication headers" }
    ]
  },
  {
    title: "AI & Generative Intelligence",
    categoryKey: "ai",
    icon: "Sparkles",
    description: "Exploration of large language models, prompt engineering, and AI model integration.",
    skills: [
      { name: "Generative AI Concepts", level: 85, experience: "Internship & Research", tag: "GenAI", atsKeyword: true, description: "Transformer architectures, generative pipelines, temperature & top-p tuning" },
      { name: "GPT Models & LLM Integration", level: 84, experience: "Hands-on", tag: "LLMs", atsKeyword: true, description: "OpenAI/Gemini API integration, token handling, contextual memory" },
      { name: "Prompt Engineering", level: 88, experience: "Practical AI", tag: "Prompting", atsKeyword: true, description: "Few-shot prompting, system instructions, structured output formatting" },
      { name: "Data Preprocessing", level: 80, experience: "AI Pipeline", tag: "Data Prep", atsKeyword: true, description: "Data cleaning, feature preparation, text parsing and normalization" }
    ]
  },
  {
    title: "Tools & DevOps Ecosystem",
    categoryKey: "tools",
    icon: "Wrench",
    description: "Developer tooling, version control, build workflows, and deployment platforms.",
    skills: [
      { name: "Git & Version Control", level: 90, experience: "Daily Workflow", tag: "VCS", atsKeyword: true, description: "Branching, Merging, Rebase, Pull Requests, Conflict Resolution" },
      { name: "GitHub", level: 92, experience: "Open Source & Work", tag: "Platform", atsKeyword: true, description: "Repositories, GitHub Actions CI/CD basics, Project boards, Releases" },
      { name: "VS Code", level: 95, experience: "Primary IDE", tag: "Editor", atsKeyword: false, description: "Extensions, debugging, multi-cursor workflows, integrated terminal" },
      { name: "Postman", level: 88, experience: "API Testing", tag: "Testing", atsKeyword: true, description: "API request crafting, environment variables, response status assertion" },
      { name: "Vercel / Netlify Deployment", level: 88, experience: "Cloud Hosting", tag: "Deployment", atsKeyword: true, description: "Continuous deployment from Git, environment variable configuration" }
    ]
  },
  {
    title: "Professional & Soft Skills",
    categoryKey: "soft",
    icon: "Users2",
    description: "Interpersonal qualities, collaborative mindset, and engineering ethics.",
    skills: [
      { name: "Analytical Problem Solving", level: 92, experience: "Core Trait", tag: "Analytical", atsKeyword: true, description: "Deconstructing complex technical roadblocks into systematic steps" },
      { name: "Agile Teamwork & Collaboration", level: 90, experience: "Internship", tag: "Agile", atsKeyword: true, description: "Sprint communication, constructive code feedback, peer pairing" },
      { name: "Rapid Adaptability & Fast Learning", level: 95, experience: "Continuous", tag: "Adaptability", atsKeyword: true, description: "Quickly mastering new frameworks, libraries, and architectural paradigms" },
      { name: "Attention to Detail & Code Quality", level: 92, experience: "Standard", tag: "Clean Code", atsKeyword: true, description: "Writing maintainable, self-documenting code with clear structure" }
    ]
  }
];

export const educationList: EducationItem[] = [
  {
    id: "edu-be",
    degree: "B.E. in Computer Science and Engineering",
    institution: "Muthayammal Engineering College",
    location: "Tamil Nadu, India",
    period: "2022 – 2026 (Final Year)",
    score: "7.50 CGPA",
    scoreType: "CGPA",
    scoreValue: 7.5,
    maxScore: 10.0,
    details: [
      "Maintaining consistent academic performance with hands-on focus on full-stack web software, algorithm design, and applied intelligence.",
      "Active participant in technical symposiums, departmental coding hackathons, and web project exhibitions.",
      "Led student team projects in web development and database system implementations."
    ],
    keyCourses: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/Python)",
      "Database Management Systems (DBMS & SQL)",
      "Web Technologies & Full-Stack Development",
      "Operating Systems & Distributed Architecture",
      "Computer Networks & Network Security"
    ]
  },
  {
    id: "edu-hsc",
    degree: "Higher Secondary Certificate (Class XII / HSC)",
    institution: "Veerapandiya Kattabomman Government Higher Secondary School",
    location: "Tamil Nadu, India",
    period: "2020 – 2022",
    score: "7.70 CGPA (77%)",
    scoreType: "CGPA",
    scoreValue: 7.7,
    maxScore: 10.0,
    details: [
      "Major Stream: Computer Science, Mathematics, Physics, and Chemistry.",
      "Secured 7.7 CGPA with distinction in Computer Science fundamentals and Mathematics problem-solving."
    ],
    keyCourses: ["Computer Science Fundamentals", "Advanced Mathematics", "Physics", "Chemistry"]
  },
  {
    id: "edu-sslc",
    degree: "Secondary School Leaving Certificate (Class X / SSLC)",
    institution: "RC Fathima High School",
    location: "Tamil Nadu, India",
    period: "2019 – 2020",
    score: "8.50 CGPA (85%)",
    scoreType: "CGPA",
    scoreValue: 8.5,
    maxScore: 10.0,
    details: [
      "Graduated with High Academic Distinction (8.5 CGPA).",
      "Recognized for top performance in Mathematics, Science, and leadership in school academic activities."
    ],
    keyCourses: ["Mathematics", "Science", "Social Sciences", "Languages"]
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-mern",
    title: "Full-Stack MERN Web Development Specialization",
    issuer: "Industry Certified Program",
    date: "2024",
    skillsCovered: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Security"],
    highlight: "Hands-on project certification covering full-stack authentication, CRUD architecture, and deployment."
  },
  {
    id: "cert-ai",
    title: "Generative AI & LLM Foundations",
    issuer: "Samcore Solutions AI Research Cohort",
    date: "2024",
    skillsCovered: ["Generative AI", "GPT Architecture", "Prompt Engineering", "Data Preprocessing"],
    highlight: "Practical training in transformer models, real-world LLM integration, and AI-assisted web platforms."
  },
  {
    id: "cert-java-python",
    title: "Core Programming in Java & Python",
    issuer: "Technical Training Institute",
    date: "2023",
    skillsCovered: ["Java OOP", "Python Scripting", "Data Structures", "Algorithm Optimization"],
    highlight: "Rigorous coding assessments on sorting algorithms, collections framework, and problem solving."
  }
];
