export const profile = {
    name: 'Joey Thompson',
    fullName: 'Joseph Thompson',
    title: 'Senior Software Engineer | Tech Enthusiast | Fraud Technology',
    location: 'Charlotte, NC',
};

export const experiences = [
    {
        company: 'Wells Fargo',
        location: 'Charlotte, NC',
        totalPeriod: 'January 2022 - Present',
        positions: [
            {
                id: 'senior-software-engineer',
                title: 'Senior Software Engineer - SAVP',
                period: 'February 2026 - Present',
                tags: ['Java', 'Spring Boot', 'Cloud', 'Generative AI', 'GitHub Copilot', 'AI agents'],
                highlights: [
                    'Mentored interns and junior developers through hands-on code reviews, pair programming sessions, and tailored skill-building workshops on Java, Spring Boot, and cloud technologies; conducted technical interviews to assess candidates, and fostered a collaborative environment that accelerated team onboarding, reduced knowledge gaps, and contributed to delivering high-performing, resilient enterprise applications.',
                    'Led critical Business Continuity Planning (BCP) by successfully executing failover exercises, ensuring zero service interruption while seamlessly routing live traffic across multiple data centers.',
                    'Spearheaded complex, enterprise-wide migration initiatives (DCMS/DC Exit), including architecting and executing database migrations from on-prem heritage systems to modern cloud environments (NGDC).',
                    'Drove advanced Generative AI adoption by building and maintaining a centralized knowledge hub, standardizing usage guidelines, and accelerating organizational AI literacy across multiple development teams.',
                    'Provided technical leadership for critical production deployments and modernization efforts, proactively owning deployment lifecycles—including acting as lead in the absence of Principal Engineers—to guarantee on-schedule, continuous service delivery.',
                    'Maintained exceptional operational discipline across all supported migration and deployment activities, resulting in zero Sev-1 or Sev-2 incidents attributable to work, demonstrating expert risk management and stability assurance.',
                    'Elevated development efficiency by integrating advanced AI tooling (GitHub Copilot Agent/Edit modes) into workflows, accelerating code generation and review processes while ensuring 100% test coverage.',
                    'Served as a key subject matter expert (SME) across multiple Scrum teams on modernization initiatives, resolving complex technical impediments and establishing alignment through the initial and continuous delivery phases.',
                    'Developed custom AI agents for core business processes—such as streamlining fraud remediation—and implementing automated pre-commit checks to enforce organizational security standards at the code level.',
                    'Cultivated deep cross-functional relationships by participating in mentoring programs and leading internal awareness forums, translating complex technical concepts into actionable knowledge for broad engineering adoption.',
                ],
            },
            {
                id: 'software-engineer',
                title: 'Software Engineer - AVP',
                period: 'February 2023 - January 2026',
                tags: [
                    'Java',
                    'Java 8',
                    'Java 17',
                    'React',
                    'React.js',
                    'Spring Boot',
                    'Spring 6',
                    'JSP',
                    'Kubernetes',
                    'OpenShift',
                    'Pivotal Cloud Foundry',
                    'Helm',
                    'Jenkins',
                    'SonarQube',
                    'Threadfix',
                    'ElasticAPM',
                    'Splunk Observability Cloud',
                    'GitHub Copilot',
                ],
                highlights: [
                    'Spearheaded multiple high-impact cloud migrations, seamlessly transitioning from on-premises VMs to Pivotal Cloud Foundry (PCF) and later pivoting to a robust Kubernetes-based architecture on OpenShift Container Platform (OCP). Directed the seamless relocation of Java and React components while expertly configuring Helm charts to streamline environment-specific deployments and enhance operational efficiency.',
                    'Pioneered the modernization of a monolithic Java 8 Spring Boot application with legacy JSP architecture into a scalable microservices architecture leveraging Java 17, Spring 6, and React.js micro frontends; conducted extensive research on migration best practices, troubleshot complex compatibility and integration issues, and optimized configurations to enhance performance and maintainability for enterprise fraud and claims systems.',
                    'Architected CI/CD pipelines using Jenkins, SonarQube, and Threadfix while migrating microservices monitoring from ElasticAPM to Splunk Observability Cloud, automating deployments, enforcing code quality, and enhancing alerting for enterprise fraud and claims applications.',
                    'Provided ongoing support to multiple Scrum teams during application modernization, resolving impediments and facilitating knowledge sharing to ensure smooth development and integration of modernized components.',
                    'Supported Business Continuity Planning (BCP) exercises, ensuring successful data center failover and return, and validated Clean Rebuild Functional exercises to maintain operational resilience.',
                    'Leveraged GitHub Copilot to generate test cases, refactor code for runtime efficiency, identify and mitigate security vulnerabilities (e.g., SQL injection, XSS, CSRF, insecure authentication, data exposure), and resolve errors rapidly reducing development/testing time, minimizing debugging, accelerating cycles, and enhancing security for Java and React -based applications.',
                    'Mentored interns and junior developers through hands-on code reviews, pair programming sessions, and tailored skill-building workshops on Java, Spring Boot, and cloud technologies; conducted technical interviews to assess candidates, and fostered a collaborative environment that accelerated team onboarding, reduced knowledge gaps, and contributed to delivering high-performing, resilient enterprise applications.',
                ],
            },
            {
                id: 'technology-analyst',
                title: 'Technology Analyst - Analyst',
                period: 'January 2022 - January 2023',
                tags: ['Spring Boot', 'Splunk'],
                highlights: [
                    'Applied Agile and Scrum methodologies, participating in daily stand-ups, sprint planning, and retrospectives to support on-time software delivery.',
                    'Managed and completed Jira user stories, consistently meeting sprint goals and delivery commitments.',
                    'Enhanced Spring Boot application codebases, improving functionality and performance to streamline fraud claim processing workflows.',
                    'Developed and executed test scripts to validate application functionality, performance, and conformance to technical requirements.',
                    'Authored and maintained technical documentation in code repositories to support maintainability, usability, and team knowledge transfer.',
                    'Supported pilot and production deployments, ensuring stable releases and smooth operational transitions.',
                    'Collaborated with cross-functional team members to expand software development skills while delivering business requirements.',
                    'Utilized Splunk for application monitoring and troubleshooting, resolving user-reported issues and improving system reliability.',
                ],
            },
        ],
    },
    {
        company: 'Greenway Chemical Systems & Services',
        location: 'Charlotte, NC',
        totalPeriod: '2012 - 2022',
        positions: [
            {
                id: 'it-systems-administrator',
                title: 'IT Systems Administrator',
                period: '2012 - 2022',
                tags: ['WordPress'],
                highlights: [
                    'Drove company growth from startup to multi-state operation by redesigning and developing client-facing websites, migrating to WordPress for enhanced flexibility, and attracting new clients through improved online presence.',
                    'Engineered custom record-keeping programs and integrated security systems, collaborating with operations to streamline workflows and boost office productivity.',
                    'Managed network infrastructure and security protocols, ensuring secure, efficient operations while programming controllers and providing client support to maintain system reliability.',
                    'Led customer seminars on technology operations and conducted routine check-ins, enhancing client relations and resolving issues proactively.',
                ],
            },
        ],
    },
];

export const GITHUB_OWNER = 'jlthompson96';

export const projects = [
    {
        id: 'atlas',
        name: 'ATLAS',
        description: "A single-user, privacy-first voice assistant with a cinematic HUD. A Raspberry Pi 5 holds all secrets while a Windows desktop runs a local LLM over WireGuard, with no cloud speech, hosted LLM, or telemetry.",
        technologies: ['Python 3.13', 'Svelte', 'TypeScript', 'Vite', 'Raspberry Pi 5', 'WireGuard', 'LM Studio', 'SQLite'],
        skillTags: ['Python 3.13', 'Svelte', 'TypeScript', 'Vite', 'Raspberry Pi 5', 'WireGuard', 'LM Studio', 'SQLite', 'Generative AI', 'LLM'],
        github: 'https://github.com/jlthompson96/ATLAS',
        repo: 'ATLAS',
        live: null,
        deepDive: {
            overview: "ATLAS is a single-user, privacy-first voice assistant with a cinematic HUD. A Raspberry Pi 5 stays on and holds every secret. A Windows desktop runs the local language model and is reached over WireGuard. Speech stays local: there is no cloud speech, hosted LLM, or telemetry.",
            highlights: [
                'Raspberry Pi 5 is the always-on trust anchor and holds credentials for each service.',
                'Windows desktop runs LM Studio and atlas-hostd; the Pi can wake it on demand.',
                'Svelte, TypeScript, and Vite power the paired HUD served from the Pi.',
                'Tap-to-talk voice uses the browser microphone; transcription and speech run on the Pi.',
                'SQLite stores durable local memory on the Pi.',
                'Default-deny egress: only the allowlisted egress service is meant to reach the internet.',
            ],
            architecture: [
                'Browser HUD connects to atlas-ui on the Pi over TLS with a paired device token.',
                'atlas-core orchestrates policy, queues, and the LM Studio link over WireGuard.',
                'LM Studio on the Windows desktop is bound to the WireGuard interface.',
                'Reader services handle untrusted content; approved writes go through a separate executor.',
            ],
        },
    },
    {
        id: 'holocronai',
        name: 'HolocronAI',
        description: "A Star Wars–themed chat client for locally hosted LLMs that runs entirely in the browser with no backend.",
        technologies: ['React 19', 'TypeScript', 'Vite', 'CSS', 'LM Studio', 'Ollama'],
        skillTags: ['React 19', 'TypeScript', 'Vite', 'CSS', 'LM Studio', 'Ollama', 'Generative AI', 'LLM'],
        github: 'https://github.com/jlthompson96/HolocronAI',
        repo: 'HolocronAI',
        live: null,
        deepDive: {
            overview: "HolocronAI is a Star Wars–themed chat client for locally hosted LLMs. It talks to an OpenAI-compatible server such as LM Studio or Ollama and runs entirely in the browser. There is no backend; chats, personas, and settings stay in localStorage.",
            highlights: [
                'Built-in personas include Oracle, Yoda, Obi-Wan, Vader, and R2-D2, each with its own system prompt.',
                'Custom personas can be created, edited, and deleted, including a generated system prompt from the local model.',
                'Replies stream token by token and render as Markdown, with time-to-first-token and tokens-per-second stats.',
                'Faction themes restyle the UI as the Jedi Order, Sith Empire, Rebel Alliance, or Galactic Republic.',
                'Debate Arena lets two personas argue a topic; Missions is a text adventure with the model as Game Master.',
                'The Holocron Archive saves conversations for later restore.',
            ],
            architecture: [
                'The React 19 + TypeScript + Vite app runs only in the browser.',
                'Chat uses POST /v1/chat/completions with streaming SSE against the local model server.',
                'GET /v1/models fills the per-persona model picker.',
                'In development, Vite proxies /v1 so LM Studio can be used without extra CORS setup.',
            ],
        },
    },
    {
        id: 'space-exploration',
        name: 'Space Exploration',
        description: "A web app to show various data provided by NASA's various publicly available APIs.",
        technologies: ['React', 'Node.js', 'Axios', 'NASA API', 'Material UI'],
        skillTags: ['React', 'Node.js', 'Axios', 'NASA API', 'Material UI'],
        github: 'https://github.com/jlthompson96/Space_Exploration',
        repo: 'Space_Exploration',
        live: 'https://space-exploration-roan.vercel.app/',
        deepDive: {
            overview: "Space Exploration is a web app that brings NASA's publicly available data into one place: the Astronomy Picture of the Day, Curiosity rover photos from Mars, and NASA news releases.",
            highlights: [
                'Astronomy Picture of the Day shows NASA\'s daily image or inline video, with title, date, and explanation.',
                'Mars Rover Photos displays a grid of Curiosity images labeled with camera and Earth date.',
                'NASA News lists recent news releases from the official RSS feed, with links to the full story.',
                'The UI uses a dark Material UI theme and collapses navigation into a drawer on small screens.',
            ],
            architecture: [
                'The browser app requests planetary/apod and Mars rover photo data from api.nasa.gov.',
                'NASA news is read from the nasa.gov news-release RSS feed and rendered as cards.',
                'Axios is used for HTTP requests; Material UI provides the layout and theme.',
            ],
        },
    },
    {
        id: '9erpark',
        name: '9erPark',
        description: "An iOS app that allows users to view live parking deck availability on the UNC Charlotte Campus.",
        technologies: ['Swift', 'SwiftUI'],
        skillTags: ['Swift', 'SwiftUI'],
        github: 'https://github.com/jlthompson96/9erPark',
        repo: '9erPark',
        live: null,
        deepDive: {
            overview: "9erPark is an iOS app for UNC Charlotte that shows live parking deck availability and helps students find a deck. It was the Computer Science capstone project: a Swift app using real-time APIs, SwiftUI, and RESTful web services, refined with user testing.",
            highlights: [
                'Shows live parking deck availability on the UNC Charlotte campus.',
                'Lets a student pick a building and be directed to a parking deck using current availability.',
                'Displays live parking stats for campus decks.',
                'Uses Swift and SwiftUI, with RESTful web services for live data retrieval.',
                'Campus parking data access required a middleware server to handle the school feed.',
            ],
            architecture: [
                'The iOS client is written in Swift with a SwiftUI interface.',
                'Live occupancy comes from UNC Charlotte parking data through RESTful services.',
                'A middleware server was used so the app could reach the campus parking feed.',
            ],
        },
    },
    {
        id: 'bullrun',
        name: 'BullRun',
        description: "A full stack application to manage financial portfolios and provide financial literacy to users.",
        technologies: ['React', 'Node.js', 'Axios', 'Material UI', 'MongoDB', 'Polygon.io API', 'Spring Boot'],
        skillTags: ['React', 'Node.js', 'Axios', 'Material UI', 'MongoDB', 'Polygon.io API', 'Spring Boot'],
        github: 'https://github.com/jlthompson96/BullRun_Frontend',
        repo: 'BullRun_Frontend',
        live: 'https://bull-run-frontend.vercel.app',
        deepDive: {
            overview: "BullRun is a full-stack app for managing a financial portfolio and building financial literacy. The React frontend talks to a Spring Boot backend that stores portfolio data in MongoDB and loads market data from providers including Polygon.io.",
            highlights: [
                'Stock Search looks up a ticker for price, daily change, previous close, and company profile details.',
                'Portfolio lists holdings with shares owned and current value, and supports add, update, and remove.',
                'Learning Center covers stock market basics, compound interest, P/E ratio, dividend yield, fair value, and future value.',
                'News loads recent headlines for a ticker.',
                'A dashboard ties the portfolio, search, learning, and news views together.',
            ],
            architecture: [
                'The React + Material UI frontend calls backend routes for stock data and users.',
                'The Spring Boot backend stores the portfolio in MongoDB.',
                'Market data comes from providers including Polygon.io; Axios handles HTTP from the client.',
            ],
        },
    },
    // Add more projects
];

export const PORTFOLIO_GITHUB_REPOS = projects.map((project) => project.repo);

export const contactLinks = {
    email: 'joeythompson1014@gmail.com',
    linkedin: 'https://www.linkedin.com/in/joseph-l-thompson/',
    github: 'https://github.com/jlthompson96',
};

export const education = [
    {
        degree: 'B.A. in Computer Science',
        institution: 'University of North Carolina at Charlotte',
        period: '2019 - 2021',
        highlights: [
            'Capstone Project: Developed and deployed "9erPark," a Swift-based iOS application utilizing real-time APIs to display parking deck availability across UNC Charlotte\'s campus. Implemented SwiftUI for responsive user interface design, integrated RESTful web services for live data retrieval, and conducted user testing to optimize functionality and user experience.',
            'Academic Excellence: Maintained strong academic performance while mastering core computer science fundamentals including Data Structures & Algorithms (optimal time/space complexity analysis), Object-Oriented Programming in Java, Full-Stack Web Development (HTML5, CSS3, JavaScript, responsive design), and Database Management Systems (SQL, relational database design, query optimization).',
            'Technical Foundation: Built comprehensive programming expertise through hands-on projects in software engineering principles, version control with Git, software testing methodologies, and collaborative development practices that directly translate to enterprise software development environments.',
            'Leadership & Collaboration: Participated in team-based projects requiring cross-functional collaboration, code reviews, and agile development methodologies, developing essential soft skills for modern software engineering roles.',
        ],
    }
];

export const certifications = [
    {
        name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
        issuer: 'Microsoft',
        credentialUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/',
    },
];

export const skills = [
    {
        name: 'Java',
        category: 'Languages',
        url: 'https://docs.oracle.com/en/java/javase/17/docs/api/',
        tooltip: 'Advanced Java programming with modern features',
    },
    {
        name: 'React.js',
        category: 'Languages',
        url: 'https://reactjs.org/docs/getting-started.html',
        tooltip: 'Building dynamic UIs with React',
    },
    {
        name: 'Spring Framework',
        category: 'Backend',
        url: 'https://docs.spring.io/spring-framework/docs/6.0.x/reference/html/',
        tooltip: 'Enterprise-grade backend development',
    },
    {
        name: 'Oracle DB',
        category: 'Data',
        url: 'https://docs.oracle.com/en/database/',
        tooltip: 'Enterprise database management expertise',
    },
    {
        name: 'MongoDB',
        category: 'Data',
        url: 'https://docs.mongodb.com/',
        tooltip: 'NoSQL database expertise',
    },
    {
        name: 'Kubernetes',
        category: 'Cloud',
        url: 'https://kubernetes.io/docs/home/',
        tooltip: 'Container orchestration expertise',
    },
    {
        name: 'OpenShift',
        category: 'Cloud',
        url: 'https://docs.openshift.com/',
        tooltip: 'Cloud-native development with OpenShift',
    },
    {
        name: 'Jenkins',
        category: 'Delivery',
        url: 'https://www.jenkins.io/doc/',
        tooltip: 'CI/CD pipeline automation',
    },
    {
        name: 'GitHub Actions',
        category: 'Delivery',
        url: 'https://docs.github.com/en/actions',
        tooltip: 'Automated workflows with GitHub Actions',
    },
    {
        name: 'Harness',
        category: 'Delivery',
        url: 'https://docs.harness.io/',
        tooltip: 'Continuous delivery with Harness',
    },
    {
        name: 'Splunk',
        category: 'Observability',
        url: 'https://docs.splunk.com/Documentation',
        tooltip: 'Log analysis and monitoring',
    },
    {
        name: 'Generative AI',
        category: 'AI',
        url: 'https://openai.com/research/generative-models',
        tooltip: 'Exploring AI-driven development',
    },
];
