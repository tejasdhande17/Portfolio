export interface SkillItem {
  name: string;
  symbolKey: string;
  level: string;
  isCore?: boolean;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university?: string;
  year: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  highlights: string[];
  badge: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: { name: string; symbolKey: string }[];
  features: string[];
  liveUrl: string;
  githubUrl?: string;
  role: string;
  category: string;
  gradient: string;
}

export const PERSONAL_INFO = {
  fullName: "Tejas Dhande",
  initials: "TD",
  title: "Java Full Stack Developer",
  experienceLevel: "Fresher",
  location: "Pune, Maharashtra, India",
  shortLocation: "Pune, Maharashtra, India",
  phone: "+91 8007350155",
  phoneHref: "tel:+918007350155",
  email: "tejasdhande1703@gmail.com",
  emailHref: "mailto:tejasdhande1703@gmail.com",
  github: "https://github.com/tejasdhande17",
  githubHandle: "github.com/tejasdhande17",
  linkedin: "https://www.linkedin.com/in/tejas-dhande-193ab3268/",
  linkedinHandle: "linkedin.com/in/tejas-dhande-193ab3268/",
  leetcode: "https://leetcode.com/u/tejasdhande17/",
  leetcodeHandle: "leetcode.com/u/tejasdhande17",
  resumeFile: "Tejas_Dhande_CV.pdf",
};

export const PROFILE_HIGHLIGHTS = [
  "Results-driven Java Full Stack Developer specializing in Java 21, Spring Boot, Spring Data JPA, Hibernate, and ReactJS to engineer resilient, production-grade web applications.",
  "Adept at architecting stateless RESTful APIs, enforcing secure JWT authentication, and designing normalized relational schemas in MySQL alongside NoSQL models in MongoDB.",
  "Grounded in Object-Oriented Design (OOP), SOLID principles, and Data Structures & Algorithms (DSA) to deliver clean, modular, and complexity-optimized codebases.",
  "Proficient across SDLC and STLC lifecycles—combining automated unit testing (JUnit & Mockito) with contract and endpoint verification using Postman and Swagger / OpenAPI.",
  "Proven capability to translate complex business workflows—from automated interview scheduling to real-time billing ledgers—into responsive, intuitive ReactJS interfaces.",
  "Actively advancing in modern AI engineering, integrating Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Vector Embeddings, and Spring AI.",
];

export const BRANDING_ATTRIBUTES = [
  { label: "Current Role", value: "Java Full Stack Developer" },
  { label: "Experience Level", value: "Fresher" },
  { label: "Primary Language", value: "Java" },
  { label: "Backend Focus", value: "Spring Boot" },
  { label: "Frontend Focus", value: "ReactJS" },
  { label: "Database", value: "MySQL" },
  { label: "Academic Background", value: "Computer Engineering" },
  { label: "Research Interest", value: "Deep Learning & Medical Image Analysis" },
  { label: "Coding Practice", value: "LeetCode" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Strong foundation in strongly-typed, object-oriented, and scripting languages",
    accent: "from-orange-500/20 to-amber-500/5",
    skills: [
      {
        name: "Java",
        symbolKey: "java",
        level: "Primary",
        isCore: true,
        description: "Core OOP, Collections, Streams, Exception Handling & enterprise backend logic",
      },
      {
        name: "Java 21",
        symbolKey: "java21",
        level: "Modern LTS",
        description: "Records, Pattern Matching, Virtual Threads & modern LTS language features",
      },
      {
        name: "C++",
        symbolKey: "cpp",
        level: "Proficient",
        isCore: true,
        description: "STL, memory management, and competitive programming problem solving",
      },
      {
        name: "JavaScript",
        symbolKey: "javascript",
        level: "Proficient",
        isCore: true,
        description: "ES6+, async/await, DOM manipulation, and modern frontend logic",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & API Engineering",
    subtitle: "Scalable RESTful microservices, security, ORM persistence & testing",
    accent: "from-emerald-500/20 to-teal-500/5",
    skills: [
      {
        name: "Spring Boot",
        symbolKey: "springboot",
        level: "Specialization",
        isCore: true,
        description: "Production-ready REST APIs, layered architecture, and auto-configuration",
      },
      {
        name: "Spring MVC",
        symbolKey: "springmvc",
        level: "Proficient",
        description: "Controllers, request mapping, validation, and exception handling",
      },
      {
        name: "REST APIs",
        symbolKey: "restapi",
        level: "Core",
        isCore: true,
        description: "Stateless CRUD endpoints, HTTP semantics, DTO patterns & status handling",
      },
      {
        name: "Hibernate",
        symbolKey: "hibernate",
        level: "Proficient",
        description: "ORM entity mapping, relationships, lazy/eager loading & caching",
      },
      {
        name: "Spring Data JPA",
        symbolKey: "jpa",
        level: "Proficient",
        description: "Repository abstractions, JPQL queries, pagination & auditing",
      },
      {
        name: "JWT Authentication",
        symbolKey: "jwt",
        level: "Security",
        description: "Stateless token-based auth, role guards & API route protection",
      },
      {
        name: "Node.js",
        symbolKey: "nodejs",
        level: "Familiar",
        description: "JavaScript runtime, Express tooling & package ecosystem",
      },
      {
        name: "Maven",
        symbolKey: "maven",
        level: "Build Tool",
        description: "Dependency management, lifecycle builds & multi-module packaging",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Responsive, component-driven interfaces with modern React workflows",
    accent: "from-sky-500/20 to-indigo-500/5",
    skills: [
      {
        name: "ReactJS",
        symbolKey: "react",
        level: "Specialization",
        isCore: true,
        description: "Hooks, component composition, routing, state & API integration",
      },
      {
        name: "HTML5",
        symbolKey: "html5",
        level: "Core",
        isCore: true,
        description: "Semantic markup, accessibility, forms & SEO-friendly structure",
      },
      {
        name: "CSS3",
        symbolKey: "css3",
        level: "Core",
        isCore: true,
        description: "Flexbox, Grid, responsive layouts, transitions & keyframe animations",
      },
      {
        name: "Bootstrap",
        symbolKey: "bootstrap",
        level: "Core",
        isCore: true,
        description: "Rapid responsive grid layouts and accessible UI components",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases & Storage",
    subtitle: "Relational schema design, querying, and vector/NoSQL data modeling",
    accent: "from-blue-500/20 to-cyan-500/5",
    skills: [
      {
        name: "MySQL",
        symbolKey: "mysql",
        level: "Primary DB",
        isCore: true,
        description: "Normalized schemas, joins, indexing, constraints & transactional integrity",
      },
      {
        name: "MongoDB",
        symbolKey: "mongodb",
        level: "NoSQL",
        isCore: true,
        description: "Document modeling, flexible schemas & aggregation queries",
      },
      {
        name: "Vector DBs & Embeddings",
        symbolKey: "vectordb",
        level: "AI Storage",
        description: "Semantic similarity search & dense vector indexing for RAG pipelines",
      },
    ],
  },
  {
    id: "testing",
    title: "Software Testing & QA",
    subtitle: "Structured testing lifecycles, API verification, Swagger docs & automated unit tests",
    accent: "from-amber-500/20 to-emerald-500/5",
    skills: [
      {
        name: "SDLC",
        symbolKey: "sdlc",
        level: "Methodology",
        isCore: true,
        description: "Requirement analysis, design, implementation, testing, deployment & maintenance phases",
      },
      {
        name: "STLC",
        symbolKey: "stlc",
        level: "QA Process",
        isCore: true,
        description: "Test planning, test case design, execution, defect tracking & test closure",
      },
      {
        name: "Postman",
        symbolKey: "postman",
        level: "API Tool",
        isCore: true,
        description: "REST collections, environment variables, auth headers & request/response validation",
      },
      {
        name: "Swagger / OpenAPI",
        symbolKey: "swagger",
        level: "API Docs & Testing",
        isCore: true,
        description: "Interactive REST endpoint documentation, schema inspection & live API testing",
      },
      {
        name: "API Testing",
        symbolKey: "apitesting",
        level: "Verification",
        isCore: true,
        description: "Status codes, JSON payload validation, error handling & integration verification",
      },
      {
        name: "JUnit & Mockito",
        symbolKey: "junit",
        level: "Unit Testing",
        description: "Unit testing Java services, mocking dependencies & verifying edge cases",
      },
    ],
  },
  {
    id: "core_ai_tools",
    title: "Core CS, AI & Developer Tools",
    subtitle: "Problem solving, version control & modern AI integration",
    accent: "from-violet-500/20 to-fuchsia-500/5",
    skills: [
      {
        name: "DSA",
        symbolKey: "dsa",
        level: "Core CS",
        isCore: true,
        description: "Arrays, trees, graphs, recursion, DP & algorithmic complexity",
      },
      {
        name: "OOP",
        symbolKey: "oop",
        level: "Core CS",
        isCore: true,
        description: "Encapsulation, inheritance, polymorphism, abstraction & SOLID design",
      },
      {
        name: "AI, LLM, RAG & Spring AI",
        symbolKey: "springai",
        level: "Emerging",
        description: "Integrating LLMs and Retrieval-Augmented Generation into Java backends",
      },
      {
        name: "Git",
        symbolKey: "git",
        level: "Tool",
        isCore: true,
        description: "Branching, merging, rebasing & clean commit workflows",
      },
      {
        name: "GitHub",
        symbolKey: "github",
        level: "Tool",
        isCore: true,
        description: "Repositories, pull requests, code collaboration & open-source hosting",
      },
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: "pgdac",
    badge: "Post Graduate Diploma",
    degree: "PG-DAC (Post Graduate Diploma in Advanced Computing)",
    institution: "Institute for Advanced Computing and Software Development (IACSD), Pune",
    year: "2025 – 2026",
    scoreLabel: "Score",
    scoreValue: "70%",
    location: "Pune, Maharashtra",
    highlights: [
      "Intensive full-stack software engineering training centered on Java, Spring Boot, ReactJS, and Databases.",
      "Built end-to-end industry-style web applications using RESTful APIs and MySQL.",
      "Strengthened Data Structures, Algorithms, and software design practices.",
    ],
  },
  {
    id: "be",
    badge: "Bachelor of Engineering",
    degree: "B.E. in Computer Engineering",
    institution: "Indira College of Engineering and Management, Pune",
    university: "Savitribai Phule Pune University (SPPU)",
    year: "2022 – 2025",
    scoreLabel: "CGPA",
    scoreValue: "8.43",
    location: "Pune, Maharashtra",
    highlights: [
      "Graduated with 8.43 CGPA under Savitribai Phule Pune University (SPPU).",
      "Co-authored and published an international conference research paper on Deep Learning in April 2025.",
      "Focused on Object-Oriented Programming, DBMS, Web Engineering, and AI.",
    ],
  },
  {
    id: "diploma",
    badge: "Engineering Diploma",
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic, Amravati",
    year: "2019 – 2022",
    scoreLabel: "Percentage",
    scoreValue: "88.11%",
    location: "Amravati, Maharashtra",
    highlights: [
      "Achieved 88.11% distinction in Computer Engineering fundamentals.",
      "Built strong practical foundation in C++, Java, SQL, and computer networks.",
    ],
  },
  {
    id: "ssc",
    badge: "Secondary School",
    degree: "SSC (10th Standard)",
    institution: "The New Era High School, Jalgaon Jamod",
    year: "2018 – 2019",
    scoreLabel: "Percentage",
    scoreValue: "80%",
    location: "Jalgaon Jamod, Buldhana",
    highlights: [
      "Completed secondary schooling with 80% aggregate score.",
    ],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "hireflow",
    title: "HireFlow",
    tagline: "Interview Scheduling & Recruitment Workflow Platform",
    category: "Full Stack HR Tech",
    role: "Full Stack Developer",
    description:
      "HireFlow is a web-based interview scheduling platform designed to manage students, interviewers, and interview schedules efficiently in a single unified workflow.",
    stack: [
      { name: "ReactJS", symbolKey: "react" },
      { name: "Spring Boot", symbolKey: "springboot" },
      { name: "Java", symbolKey: "java" },
      { name: "REST APIs", symbolKey: "restapi" },
      { name: "MySQL", symbolKey: "mysql" },
    ],
    features: [
      "Developed a web-based system to manage students, interviewers, and interview schedules.",
      "Maintains organized records of candidates and interviewer availability & details.",
      "Enables easy scheduling and real-time tracking of interviews in one centralized platform.",
      "Reduced manual coordination work by automating the interview management process.",
      "Provides a clear end-to-end overview of the complete hiring workflow.",
    ],
    liveUrl: "https://hire-flow-interview-scheduling-plat.vercel.app/",
    githubUrl: "https://github.com/tejasdhande17/HireFlow-Interview-Scheduling-Platform",
    gradient: "from-indigo-500 via-sky-500 to-cyan-400",
  },
  {
    id: "smartkhata",
    title: "SmartKhata",
    tagline: "Billing & Credit Tracking System for Businesses",
    category: "Full Stack FinTech / Billing",
    role: "Full Stack Developer",
    description:
      "SmartKhata is a lightweight billing and credit tracking system engineered to simplify invoice generation, product-wise billing, and customer payment ledger management.",
    stack: [
      { name: "ReactJS", symbolKey: "react" },
      { name: "Spring Boot", symbolKey: "springboot" },
      { name: "Java", symbolKey: "java" },
      { name: "REST APIs", symbolKey: "restapi" },
      { name: "MySQL", symbolKey: "mysql" },
    ],
    features: [
      "Developed a lightweight billing system for fast, seamless invoice generation.",
      "Implemented product-wise billing calculations to ensure high accuracy and minimize manual errors.",
      "Designed automated real-time tracking of customer dues and outstanding credit balances.",
      "Integrated support for both partial and full payments to speed up transaction processing.",
    ],
    liveUrl: "https://smart-khata-ochre.vercel.app/",
    githubUrl: "https://github.com/tejasdhande17/Smart_Khata",
    gradient: "from-emerald-500 via-teal-500 to-cyan-400",
  },
];

export const PUBLICATION_DATA = {
  title: "Cervical Spine Fracture Detection Using Deep Learning",
  date: "April 2025",
  role: "Co-Author",
  type: "International Conference Publication",
  venue: "International Conference, Indira College of Engineering and Management, Pune",
  domain: ["Artificial Intelligence", "Deep Learning", "Medical Image Analysis", "Computer Vision"],
  summary:
    "Published a research paper presenting an automated deep learning approach for detecting cervical spine fractures from medical imaging scans to assist faster and more reliable clinical screening.",
  contributions: [
    "Published a peer-reviewed research paper on cervical spine fracture detection using deep learning techniques.",
    "Collaborated as a Co-Author in an International Conference publication hosted at ICEM, Pune.",
    "Presented an innovative AI-based medical image analysis workflow demonstrating deep neural network evaluation.",
  ],
};
