import { assetUrl } from '../utilities/site.js';

const resumeAssetPath = 'resume/Sai-Prasad-Komuroju-Resume.pdf';

export const siteConfig = {
    name: 'Sai Prasad Komuroju',
    shortName: 'SPK',
    title: 'Full Stack + Applied AI Engineer building secure enterprise systems and production-grade intelligent workflows.',
    heroHeadline:
        'Full Stack Developer building secure enterprise systems, AI-powered workflows, and production-grade web applications.',
    heroDescription:
        'I design and ship software across frontend, backend, authentication, data, and deployment layers, with current work centered on airline operations, practical RAG systems, and enterprise reliability at scale.',
    email: 'saiprasadkomuroju@gmail.com',
    linkedin: 'https://www.linkedin.com/in/saiprasadkomuroju/',
    github: 'https://github.com/saiprasadchary',
    currentSite: 'https://saiprasadkomuroju.netlify.app/',
    heroPortrait: assetUrl('portraits/headshot-suit-framed.png'),
    resumeAssetPath,
    resumeUrl: assetUrl(resumeAssetPath),
    resumeAvailable: true,
    roleTargets: [
        'Software Engineer',
        'Full Stack Engineer',
        'Backend Engineer',
        'Platform Engineer',
        'Applied AI Engineer',
        'RAG Engineer',
    ],
    jobSignals: [
        {
            title: 'Enterprise full-stack delivery',
            detail:
                'Angular, React, Spring Boot, SQL, and cross-layer debugging in production environments.',
        },
        {
            title: 'Applied AI builder',
            detail:
                'RAG systems, embeddings, vector search, grounded answers, and business-facing AI workflows.',
        },
        {
            title: 'Cloud and reliability mindset',
            detail:
                'CI/CD, auth, routing, observability, and incident response across distributed systems.',
        },
    ],
    heroStats: [
        {
            value: '20,000+',
            label: 'enterprise users supported through secure authentication modernization',
        },
        {
            value: '1.23x',
            label: 'API latency improvement validated through HikariCP tuning and indexing',
        },
        {
            value: '300-500',
            label: 'page airline agreement documents turned into source-backed RAG workflows',
        },
    ],
};

export const aboutHighlights = [
    {
        title: 'Enterprise full-stack delivery',
        description:
            'Production experience across Angular, React, Spring Boot, Java, SQL, and distributed troubleshooting in business-critical environments.',
    },
    {
        title: 'Applied AI and RAG systems',
        description:
            'Built practical knowledge-retrieval systems using LangChain, embeddings, FAISS, prompt engineering, and source-grounded responses.',
    },
    {
        title: 'Cloud and deployment fluency',
        description:
            'Comfortable with Azure DevOps, Jenkins, CloudBees, PCF/Cloud Foundry, Docker, Kubernetes, and observability workflows.',
    },
    {
        title: 'Authentication and reliability',
        description:
            'Hands-on with Okta OIDC, JWT, cookies, session flow debugging, role-based routing, and reducing access failures in distributed systems.',
    },
];

export const impactMetrics = [
    {
        value: '20,000+',
        label: 'users',
        detail: 'Supported enterprise access through Okta OIDC rollout and production auth stabilization.',
    },
    {
        value: '1.23x',
        label: 'API speedup',
        detail: 'Reduced latency from 380ms to 310ms through HikariCP tuning and composite database indexing.',
    },
    {
        value: '15%',
        label: 'fewer access failures',
        detail: 'Cut post-login issues by tracing authorization race conditions and session synchronization gaps.',
    },
    {
        value: '20%',
        label: 'faster incident resolution',
        detail: 'Improved cross-layer troubleshooting across frontend, backend, auth, routing, and deployment systems.',
    },
    {
        value: '50+',
        label: 'defects resolved',
        detail: 'Handled high-priority functional and production issues on a commercial auto insurance platform.',
    },
    {
        value: '15+',
        label: 'releases supported',
        detail: 'Contributed across INT, SIT, UAT, and PROD delivery cycles with deployment and validation support.',
    },
    {
        value: '4.0',
        label: 'M.S. GPA',
        detail: 'Master of Science in Computer Science at Georgia State University.',
    },
];

export const experiences = [
    {
        company: 'FedEx Corporation',
        role: 'Full Stack Developer II',
        timeline: 'Current role',
        domain: 'Airline technology and flight operations systems',
        summary:
            'Building and supporting enterprise applications used by pilots, operations teams, and internal users, with ownership spanning secure authentication, performance optimization, CI/CD, observability, and AI-assisted troubleshooting workflows.',
        highlights: [
            'Modernized access flows with Okta OIDC across Angular and Spring Boot applications serving 20,000+ enterprise users.',
            'Improved API performance from 380ms to 310ms by tuning HikariCP and introducing composite database indexes.',
            'Reduced post-login access failures by 15% through distributed session and authorization debugging across legacy and modern systems.',
            'Worked through DNS, Apache reverse proxy, PCF route, redirect URI, and cookie/header issues in production-style authentication incidents.',
            'Validated performance and reliability improvements with Azure Application Insights and cross-team operational troubleshooting.',
            'Contributed to AI troubleshooting platforms and RAG-based airline contract intelligence workflows for business-facing support use cases.',
        ],
        stack: [
            'Java',
            'Spring Boot',
            'Angular',
            'Okta OIDC',
            'Azure DevOps',
            'Jenkins',
            'CloudBees',
            'PCF/Cloud Foundry',
            'Docker',
            'Kubernetes',
            'Azure App Insights',
        ],
    },
    {
        company: 'Accenture',
        role: 'Software Engineer / Custom Software Engineering Analyst',
        timeline: 'September 2021 - December 2023',
        domain: 'Commercial auto insurance platform for Progressive',
        summary:
            'Delivered enterprise software and release support across development, testing, debugging, and deployment for policy, premium, and manuscript-driven workflows in a large insurance platform.',
        highlights: [
            'Resolved 50+ production and functional defects spanning premium calculation, manuscript logic, and business workflow behavior.',
            'Supported 15+ releases across INT, SIT, UAT, and PROD with validation, deployment coordination, and issue triage.',
            'Worked across .NET, SQL Server, Duck Creek, Spring Boot, and Azure DevOps in a high-accountability enterprise delivery model.',
            'Built a reputation for production support, release readiness, and rapid debugging across application and data layers.',
        ],
        stack: [
            '.NET',
            'SQL Server',
            'Duck Creek',
            'Spring Boot',
            'Azure DevOps',
            'Release Management',
            'Production Support',
        ],
    },
    {
        company: 'Georgia State University',
        role: 'Graduate Research Assistant',
        timeline: 'During M.S. studies',
        domain: 'Collaborative Human-AI Research Center',
        summary:
            'Built and supported a research-facing full-stack platform that showcased human-AI interaction, robotics, trustworthy AI, and AR/VR work while making research content easier to navigate and access.',
        highlights: [
            'Developed the CHAI research center platform with React, Node.js, MongoDB, responsive UI, and JWT-based authentication.',
            'Integrated a Dialogflow-powered chatbot to handle repetitive questions and improve accessibility to research information.',
            'Focused on secure UX patterns, clear information architecture, and a credible technical presentation for research audiences.',
        ],
        stack: [
            'React',
            'Node.js',
            'MongoDB',
            'Dialogflow',
            'JWT',
            'Responsive UI/UX',
        ],
    },
    {
        company: 'Apollo TeleHealth',
        role: 'Software Engineering Intern',
        timeline: 'December 2020 - August 2021',
        domain: 'Healthcare applications and accessibility tooling',
        summary:
            'Worked on healthcare workflows including Covid care, doctor booking, messaging, and accessible communication features.',
        highlights: [
            'Built application features around REST APIs, Firebase authentication, speech-to-text, and video-call accessibility support.',
            'Contributed to message parser and booking workflows in a healthcare product setting with real user-facing needs.',
        ],
        stack: [
            'Angular',
            'Spring Boot',
            'Firebase',
            'REST APIs',
            'Accessibility',
        ],
    },
];

export const featuredProjects = [
    {
        title: 'CBA Expert Chatbot',
        category: 'Applied AI / RAG',
        summary:
            'A source-backed retrieval chatbot for 300-500 page BA/CBA documents used in airline operations and contract interpretation.',
        detail:
            'Designed section-aware chunking, FAISS vector search, Azure/OpenAI embeddings, and LangChain retrieval flows to produce grounded answers with citations and a clear alpha-phase verification disclaimer.',
        stack: ['Python', 'LangChain', 'FAISS', 'Azure OpenAI', 'Embeddings', 'Streamlit / Web UI'],
        spotlight: 'Enterprise knowledge retrieval for high-context operational documents.',
    },
    {
        title: 'AI Troubleshooting Platform for Airline Operations',
        category: 'Full Stack + AI Systems',
        summary:
            'A business-facing troubleshooting platform built around real operational support records to help teams diagnose issues faster.',
        detail:
            'Combined full-stack application patterns with retrieval, search, and LLM-assisted analysis to turn historical troubleshooting data into practical decision support.',
        stack: ['Angular / React', 'Spring Boot / FastAPI', 'Python', 'RAG', 'Embeddings', 'Cloud Deployment'],
        spotlight: 'Practical AI for operational reliability rather than demo-only AI.',
    },
    {
        title: 'PFC Okta Authentication Platform',
        category: 'Enterprise Auth Modernization',
        summary:
            'A secure authentication bridge between legacy flight operations content and modern identity flows using Angular, Spring Boot, Okta OIDC, Apache, and PCF.',
        detail:
            'Handled reverse proxying, role-based routing, secure cookie/session flow, redirect troubleshooting, and legacy-to-modern integration for flight operations access.',
        stack: ['Angular', 'Spring Boot', 'Okta OIDC', 'Apache', 'PCF/Cloud Foundry', 'Role-Based Routing'],
        spotlight: 'Modernized authentication without losing compatibility with legacy operational systems.',
    },
    {
        title: 'CHAI Research Center Website',
        category: 'Research Infrastructure',
        summary:
            'A full-stack research platform showcasing human-AI work with strong UX, secure access, and chatbot-assisted discovery.',
        detail:
            'Built the experience with React, Node.js, MongoDB, Dialogflow, and JWT authentication to make research projects easier to discover and explore.',
        stack: ['React', 'Node.js', 'MongoDB', 'Dialogflow', 'JWT', 'Responsive Design'],
        spotlight: 'A research platform designed to feel credible, accessible, and technically grounded.',
    },
    {
        title: 'FocusFetch',
        category: 'Productivity + ML',
        summary:
            'An intelligent content curation product focused on reducing information overload through personalized filtering and recommendation logic.',
        detail:
            'Built as a full-stack discovery app with multi-source search, ranking, preference signals, and a cleaner workflow for technical and professional reading.',
        stack: ['Next.js', 'Flask', 'TypeScript', 'MongoDB', 'Ranking Logic', 'Docker'],
        spotlight: 'An applied recommendation system with a clear user productivity angle.',
        repoUrl: 'https://github.com/saiprasadchary/FocusFetch',
        ctaLabel: 'View GitHub Repo',
    },
    {
        title: 'CareerOps Job Search Command Center',
        category: 'AI Workflow System',
        summary:
            'A human-in-the-loop operating system for role evaluation, tailored resumes, application tracking, and interview preparation.',
        detail:
            'Structured the system around role matching, ATS-friendly output generation, workflow visibility, and AI assistance that augments instead of replacing judgment.',
        stack: ['AI Workflow Design', 'Resume Tailoring', 'Role Filtering', 'Tracking Systems', 'Human-in-the-Loop'],
        spotlight: 'Operationalizing job search work with the discipline of a software product.',
    },
];

export const additionalProjects = [
    'ScholarPulse / Modular Knowledge Assistant',
    'JBevents Flutter App',
    'Intrusion Detection ML Model',
    'CHAI Chatbot Feedback ML Pipeline',
];

export const githubShowcaseProjects = [
    {
        title: 'FocusFetch',
        repoName: 'saiprasadchary/FocusFetch',
        repoUrl: 'https://github.com/saiprasadchary/FocusFetch',
        summary:
            'A full-stack content discovery app for technical and professional reading with multi-source search, explainable ranking, and lightweight preference learning.',
        detail:
            'The public repository shows real product structure across a Next.js frontend, Flask backend, MongoDB fallback strategy, and Docker-based local deployment.',
        stack: ['Next.js 14', 'React 18', 'TypeScript', 'Flask', 'MongoDB', 'Docker'],
    },
    {
        title: 'ScholarPulse / Modular Knowledge Assistant',
        repoName: 'saiprasadchary/ModularKA',
        repoUrl: 'https://github.com/saiprasadchary/ModularKA',
        summary:
            'A Streamlit-based research assistant for paper ingestion, local vector indexing, paper-grounded Q&A, summarization, and code-oriented explanations.',
        detail:
            'It strengthens your applied AI story with real RAG plumbing, local-model awareness, configurable inference paths, and privacy-conscious workflow design.',
        stack: ['Streamlit', 'Python', 'Chroma', 'Sentence Transformers', 'Ollama', 'RAG'],
    },
    {
        title: 'More Public Work',
        repoName: 'GitHub Profile',
        repoUrl: 'https://github.com/saiprasadchary?tab=repositories',
        summary:
            'Your GitHub profile provides additional evidence of active project work beyond the enterprise projects that cannot be shared publicly.',
        detail:
            'This gives recruiters a direct path to inspect code, repo structure, and the balance between AI, full-stack, and experimentation work.',
        stack: ['GitHub', 'Open Repositories', 'Project Evidence'],
    },
];

export const skillGroups = [
    {
        title: 'Languages',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C#', 'Dart'],
    },
    {
        title: 'Frontend',
        items: ['React', 'Angular', 'HTML', 'CSS', 'Bootstrap', 'Tailwind'],
    },
    {
        title: 'Backend',
        items: ['Spring Boot', 'Node.js', 'Express', '.NET Core', 'FastAPI'],
    },
    {
        title: 'AI / ML',
        items: [
            'LLMs',
            'RAG',
            'LangChain',
            'LangGraph',
            'FAISS',
            'Embeddings',
            'Azure OpenAI',
            'OpenAI APIs',
            'TensorFlow',
            'scikit-learn',
        ],
    },
    {
        title: 'Cloud / DevOps',
        items: [
            'Azure DevOps',
            'Jenkins',
            'CloudBees',
            'PCF / Cloud Foundry',
            'Docker',
            'Kubernetes',
            'AWS',
            'Azure App Insights',
        ],
    },
    {
        title: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'SQL Server', 'OracleDB', 'MongoDB'],
    },
    {
        title: 'Security / Auth',
        items: [
            'Okta OIDC',
            'JWT',
            'OAuth / OIDC',
            'Role-Based Access',
            'Secure Session Handling',
        ],
    },
];

export const education = [
    {
        degree: 'Master of Science in Computer Science',
        school: 'Georgia State University',
        detail: 'GPA: 4.0',
        coursework: [
            'Secure and Private AI',
            'Advanced Machine Learning',
            'Advanced Text Processing',
            'LLMs',
            'Advanced Database Systems',
            'Web Technologies',
            'Parallel Algorithms',
        ],
    },
    {
        degree: 'Bachelor of Technology in Computer Science and Engineering',
        school: 'J.B. Institute of Engineering and Technology / JNTUH',
        detail: 'Core foundation in software engineering, systems, and computer science fundamentals.',
        coursework: [],
    },
];

export const certifications = [
    'Microsoft Azure Fundamentals (AZ-900)',
    'Microsoft Security, Compliance, and Identity Fundamentals (SC-900)',
    'Microsoft Power Platform Fundamentals (PL-900)',
    'Cloud Core',
    'Cybersecurity Fundamentals',
];

export const recognition = [
    'Junior Developer of the Year',
    'Special client recognition',
    'Promoted from Associate to Analyst within 1.2 years at Accenture',
    'A+ in Fundamentals of Cybersecurity at Georgia State University',
];
