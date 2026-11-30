export const portfolioData = {
  personal: {
    name: "Dineth Sanjula",
    fullName: "Dineth Sanjula Weerakkody",
    title: "Web & Mobile Developer",
    subRoles: [
      "Full-Stack Engineer",
      "Mobile App Specialist",
      "IT Undergraduate",
      "Tech Project Manager"
    ],
    tagline: "I build high-quality apps with clean code and modern designs.",
    pitch: "Specializing in React, Next.js, React Native, Kotlin, and scalable MERN backends. Dedicated to pixel-perfect UI and rock-solid system architecture.",
    bio: "Dineth Sanjula — I'm an IT undergraduate with deep expertise in full-stack development and project management. Currently working as a Project Manager at AASL IT Division, where I lead cross-functional teams, coordinate complex projects, and deliver high-impact solutions. I combine technical proficiency with strong leadership skills, focusing on building scalable applications and well-organized systems that drive real business value.",
    currentRole: "Project Manager",
    currentCompany: "Airport & Aviation Services (AASL) – IT Division",
    location: "Kuliyapitiya, Sri Lanka",
    educationInstitution: "SLIIT KANDY UNI",
    educationDegree: "BSc (Hons) in Information Technology (Reading) • HND in IT (2025)",
    email: "dinethsanjula647@gmail.com",
    gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=dinethsanjula647@gmail.com",
    whatsapp: "0711424377",
    whatsappUrl: "https://wa.me/94711424377",
    github: "https://github.com/Dineth111",
    linkedin: "https://linkedin.com/in/dineth-sanjula",
    resumeUrl: "/resume.pdf",
    profilePhoto: "/profile.jpg",
    availabilityStatus: "Open for Opportunities",
    workingHours: "Mon - Fri • 09:00 AM - 06:00 PM",
    responseTime: "Within 24 Hours",
    stats: {
      projectsCompleted: "15+",
      yearsCoding: "4+",
      commitment: "100%",
      availability: "24/7 Support",
    },
  },

  navigation: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ],

  skills: [
    // Mobile
    {
      name: "Kotlin",
      category: "Mobile",
      level: "Advanced",
      details: "Native Android development, Jetpack Compose, XML layouts, and MVVM Architecture.",
      iconName: "smartphone"
    },
    {
      name: "React Native",
      category: "Mobile",
      level: "Advanced",
      details: "Cross-platform mobile apps with Expo, Redux state, and native modules integration.",
      iconName: "smartphone"
    },
    {
      name: "Dart / Flutter",
      category: "Mobile",
      level: "Advanced",
      details: "Flutter cross-platform apps, Riverpod and Provider reactive state management.",
      iconName: "smartphone"
    },
    // Frontend
    {
      name: "React",
      category: "Frontend",
      level: "Expert",
      details: "Enterprise-grade web apps, custom hooks, Framer Motion, and Tailwind CSS excellence.",
      iconName: "layout"
    },
    {
      name: "Next.js",
      category: "Frontend",
      level: "Advanced",
      details: "App Router, Server Actions, Server Components, SSR/SSG, and SEO optimization.",
      iconName: "globe"
    },
    {
      name: "TypeScript",
      category: "Frontend",
      level: "Advanced",
      details: "Strict type systems, clean interface contracts, generics, and refactoring safety.",
      iconName: "code"
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      level: "Expert",
      details: "Utility-first design systems, responsive grids, dark/light themes, and glassmorphism.",
      iconName: "layout"
    },
    // Backend
    {
      name: "Node.js",
      category: "Backend",
      level: "Intermediate",
      details: "Scalable REST APIs, Express framework, asynchronous runtimes, and microservices.",
      iconName: "terminal"
    },
    {
      name: "Java & Spring Boot",
      category: "Backend",
      level: "Advanced",
      details: "Spring Boot mastery, Object-Oriented patterns, dependency injection, and multithreading.",
      iconName: "cpu"
    },
    {
      name: "Python",
      category: "Backend",
      level: "Intermediate",
      details: "Automated test scripts, NLTK phonetic parsing tools, and Flask backend development.",
      iconName: "terminal"
    },
    {
      name: "PHP",
      category: "Backend",
      level: "Intermediate",
      details: "Server-side web scripting, dynamic data endpoints, and MySQL database integration.",
      iconName: "code"
    },
    // Database & Cloud
    {
      name: "MongoDB (MERN)",
      category: "Database & Cloud",
      level: "Expert",
      details: "Schema modeling, aggregation pipelines, real-time data sync, and Mongoose ORM.",
      iconName: "database"
    },
    {
      name: "MySQL / SQL",
      category: "Database & Cloud",
      level: "Advanced",
      details: "Relational database design, ACID compliance, complex queries, and index tuning.",
      iconName: "database"
    },
    {
      name: "Supabase & Firebase",
      category: "Database & Cloud",
      level: "Advanced",
      details: "BaaS architecture, Firestore, real-time authentication, storage, and row-level security.",
      iconName: "cloud"
    },
    {
      name: "AWS & Cloud Deployments",
      category: "Database & Cloud",
      level: "Intermediate",
      details: "Cloud infrastructure fundamentals, EC2 instances, Vercel deployments, and CI/CD.",
      iconName: "cloud"
    },
    // Tools & Methods
    {
      name: "Git & GitHub",
      category: "Tools & Methods",
      level: "Expert",
      details: "Git flow, code reviews, semantic versioning, and collaborative repository management.",
      iconName: "code"
    },
    {
      name: "Agile & Project Leadership",
      category: "Tools & Methods",
      level: "Advanced",
      details: "Cross-functional team coordination, requirement analysis, and delivery milestone tracking.",
      iconName: "briefcase"
    }
  ],

  projects: [
    {
      slug: "jarvis-lite",
      title: "J.A.R.V.I.S. DEV (jarvis-lite)",
      category: "Gen AI",
      description: "Voice-first local developer command center & holographic cockpit AI assistant built with Python, Google GenAI SDK, Streamlit, SQLite, and neural voice synthesis supporting English, Sinhala, and Singlish.",
      longDescription: "A futuristic, Iron Man-inspired Holographic Cockpit AI Assistant engineered specifically for developers. Built with Python 3.11+, Google GenAI SDK (with automatic model fallback), Streamlit, SQLite, edge-tts neural voice, and yt-dlp, J.A.R.V.I.S. DEV lets you speak, attach error screenshots or code files, or type in English, Sinhala, or Singlish to control local Git repos, scaffold starter projects into VS Code, inspect active localhost dev ports, launch apps, and manage persistent sprint tasks and long-term developer memory.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200",
      tags: ["Python", "Google GenAI", "Streamlit", "SQLite", "edge-tts"],
      github: "https://github.com/Dineth111/jarvis-lite",
      liveUrl: undefined,
      highlights: [
        "Cinematic 3-column hologram cockpit UI with 17-bar voice waveform equalizer and live subtitles",
        "Two-way voice & multimodal debugging in English, Sinhala, and Singlish with British/Sinhala neural TTS",
        "17 developer tools covering Git voice copilot, VS Code project scaffolding, port inspection, and app launching",
        "SQLite persistence for sprint tasks, snippet/note vault, long-term developer memory, and saved chat history"
      ],
      featured: true,
    },
    {
      slug: "govigana-mobileapp",
      title: "GoviGana Mobile App",
      category: "Mobile App",
      description: "Vegetable and fruit price tracking mobile app for Sri Lankan farmers. Features real-time price monitoring, offline caching, and direct market analytics.",
      longDescription: "A dedicated mobile platform engineered to empower Sri Lankan agricultural communities. GoviGana tracks real-time market price movements across vegetable and fruit distributions, caches critical price indices for offline access in rural areas, and displays actionable price trends to help farmers optimize harvesting and sales timing.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200",
      tags: ["React Native", "Expo", "Supabase", "TypeScript"],
      github: "https://github.com/Dineth111/govigana-mobileapp",
      liveUrl: undefined,
      highlights: [
        "Real-time wholesale and retail market price tracking",
        "Offline-first local caching for low-connectivity rural regions",
        "Visual analytics showing weekly commodity price trends",
        "Tailored UI designed for simplicity and ease of use in local dialects"
      ],
      featured: true,
    },
    {
      slug: "ai-fashion-ecommerce-app",
      title: "E-Commerce Mobile App",
      category: "Mobile App",
      description: "AI-powered fashion e-commerce mobile app built with React Native (Expo). Features personalized outfit recommendations, visual search, AI stylist chat, and smart size suggestions powered by Claude API.",
      longDescription: "Next-generation retail experience combining high-performance mobile UI with intelligent fashion advisory. Built on React Native and Expo, the app integrates Claude API to deliver conversational styling advice, contextual wardrobe pairing, visual search parsing, and automated size recommendation.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200",
      tags: ["React Native", "Expo", "TypeScript", "Claude API"],
      github: "https://github.com/Dineth111/E-commerce-Mobile-app",
      liveUrl: undefined,
      highlights: [
        "Conversational AI Stylist chat powered by Claude API",
        "Personalized outfit recommendations and visual outfit pairing",
        "Smart sizing advisory algorithms reducing return rates",
        "Smooth mobile gestures and checkout animations"
      ],
      featured: true,
    },
    {
      slug: "mern-campus-hub",
      title: "MERN Campus Hub",
      category: "MERN Stack",
      description: "An all-in-one university student portal built with MongoDB, Express, React, and Node.js. It streamlines campus life by integrating library reservations, hostel management, student club activities, and academic resources.",
      longDescription: "A centralized digital ecosystem tailored for university operations. Unifies disparate administrative modules—hostel room assignments, library seat/book reservations, student club event calendars, and academic repository access—under a cohesive role-based authentication framework.",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/Dineth111/MERN-campus-hub",
      liveUrl: undefined,
      highlights: [
        "Role-based authentication for Students, Faculty, and Administrators",
        "Automated library seat and book lending reservation system",
        "Hostel allotment and room status management",
        "Centralized student clubs and event bulletin board"
      ],
      featured: true,
    },
    {
      slug: "customer-care-management-system",
      title: "Customer Care Management System",
      category: "Enterprise Web",
      description: "Web-based system with authentication and full CRUD operations for managing customer inquiries efficiently.",
      longDescription: "Enterprise inquiry routing system built with Java servlets, JSP, and MySQL. Enables customer service agents to register, categorize, escalate, and resolve customer support tickets with complete audit logs and status tracking.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
      tags: ["Java", "JSP", "Servlets", "MySQL"],
      github: "https://github.com/Dineth111/Group-Project-Y2.S1-",
      liveUrl: undefined,
      highlights: [
        "Multi-role user authentication with permission tiers",
        "Full CRUD ticket handling lifecycle from creation to resolution",
        "Normalized relational database architecture with MySQL",
        "Searchable support query archive and operational reports"
      ],
      featured: false,
    },
    {
      slug: "personal-finance-tracker",
      title: "Personal Finance Tracker",
      category: "Mobile App",
      description: "Mobile app to manage income, expenses, budgets, and generate financial reports for real-world tracking use cases.",
      longDescription: "Native Android application built in Kotlin utilizing local SQLite storage for privacy-first expense management. Supports category-based budget caps, recurring transactions, expense distribution charts, and PDF export.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200",
      tags: ["Android", "Kotlin", "Local Database", "MVVM"],
      github: "https://github.com/Dineth111/financeapp",
      liveUrl: undefined,
      highlights: [
        "100% offline, privacy-focused storage using local database",
        "Category-wise monthly spending caps and threshold notifications",
        "Dynamic financial charts and income-versus-expense metrics",
        "Clean Material Design UI with MVVM architecture"
      ],
      featured: true,
    },
    {
      slug: "food-ordering-app",
      title: "Food Ordering App",
      category: "Mobile App",
      description: "Android application enabling menu browsing, cart management, and order tracking with seamless user experience.",
      longDescription: "Real-time food ordering mobile app with Firebase backend. Features dynamic restaurant menus, cart state synchronization, order status updates, and interactive user reviews.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200",
      tags: ["Android", "Kotlin", "Firebase"],
      github: "https://github.com/Dineth111/FoddOrdering_App",
      liveUrl: undefined,
      highlights: [
        "Real-time menu catalog and live price updates via Firebase",
        "Smooth shopping cart calculations with taxes and delivery fees",
        "Interactive order delivery status tracker",
        "User profile with order history and saved delivery addresses"
      ],
      featured: false,
    },
    {
      slug: "income-expense-management",
      title: "Income & Expense Management",
      category: "MERN Stack",
      description: "Full-stack web application featuring financial reports, interactive charts, and comprehensive expense tracking.",
      longDescription: "A comprehensive financial dashboard providing deep visibility into personal or small business cash flows. Implements JWT authentication, dynamic data visualization, monthly budget goals, and CSV export.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/Dineth111/Income-and-Expense-management-system",
      liveUrl: undefined,
      highlights: [
        "Interactive analytics charts for revenue and operational costs",
        "JWT-secured REST endpoints with granular authorization",
        "Filterable ledger with instant transaction searching",
        "Downloadable reports and data export capabilities"
      ],
      featured: false,
    },
    {
      slug: "tournament-management-system",
      title: "Tournament Management System",
      category: "Logic Engine",
      description: "Advanced tournament management engine with automated scheduling and real-time ranking algorithms.",
      longDescription: "Backend-heavy sports and esports tournament platform built on Java Spring Boot. Automates single-elimination, double-elimination, and round-robin tournament brackets, tie-breaking rules, and live leaderboard calculations.",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200",
      tags: ["Java", "Spring Boot", "MySQL"],
      github: "https://github.com/Dineth111/Tournament-Management-system",
      liveUrl: undefined,
      highlights: [
        "Automated bracket generation algorithm with seeding logic",
        "Dynamic score calculation and tie-breaker algorithms",
        "Team and player roster validation system",
        "High-throughput Spring Boot REST API architecture"
      ],
      featured: true,
    },
    {
      slug: "singlish-translator",
      title: "Singlish Translator",
      category: "NLP/AI",
      description: "Sophisticated phonetical conversion engine for Singlish to Sinhala automated translation testing.",
      longDescription: "An NLP pipeline built with Python and Flask that maps colloquial romanized Sinhala ('Singlish') into proper Sinhala Unicode text. Employs grammar pattern rules, test automation harnesses, and dictionary lookups.",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200",
      tags: ["Python", "NLTK", "Flask"],
      github: "https://github.com/Dineth111/Singlish-Sinhala-Automated-Translator-Testing",
      liveUrl: undefined,
      highlights: [
        "Phonetic sound mapping rules for Sinhala consonant-vowel combinations",
        "Automated regression test suite validating translation accuracy",
        "Lightweight microservice architecture with Flask",
        "Instant keystroke transliteration capabilities"
      ],
      featured: false,
    },
    {
      slug: "srilanka-airport-website",
      title: "Airport Web Core",
      category: "Enterprise Web",
      description: "High-performance national airport portal with flight tracking and secure terminal systems.",
      longDescription: "Official-grade airport web presence prototype featuring live arrival/departure flight schedules, terminal facility guides, passenger assistance portals, and airport service booking interfaces.",
      image: "https://images.unsplash.com/photo-1464013778555-8e723c2f01f8?auto=format&fit=crop&q=80&w=1200",
      tags: ["React", "Node.js", "Express"],
      github: "https://github.com/Dineth111/srilanka-airport-website",
      liveUrl: undefined,
      highlights: [
        "Real-time flight status tracker with terminal gates and delays",
        "Comprehensive passenger guide for customs, baggage, and parking",
        "High-accessibility design for international travelers",
        "Optimized client-side rendering with Express backend"
      ],
      featured: false,
    },
    {
      slug: "inventory-management-system",
      title: "Inventory Management System",
      category: "MERN Stack",
      description: "Cross-modular inventory system integrated with employee performance analytics and real-time tracking.",
      longDescription: "Enterprise warehouse and stock monitoring application developed with MERN stack and Redux. Tracks stock replenishment levels, supplier contracts, dispatch logs, and staff productivity metrics.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
      tags: ["MERN", "Redux", "JWT"],
      github: "https://github.com/Dineth111/Inventory_Management_System-MERN-STAC-Project",
      liveUrl: undefined,
      highlights: [
        "Real-time inventory thresholds with reorder alerts",
        "Employee performance tracking and task logs",
        "Redux centralized state for synchronized warehouse operations",
        "Full audit trail for incoming and outgoing stock dispatches"
      ],
      featured: false,
    },
    {
      slug: "ai-image-generator",
      title: "AI Image Generator",
      category: "Gen AI",
      description: "Cloud-based visual generation platform using advanced AI transformers for creative asset generation.",
      longDescription: "Creative tool connecting prompt engineers and designers with generative image APIs. Supports custom aspect ratios, style presets, history gallery, and high-resolution asset downloads.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
      tags: ["OpenAI API", "Node.js", "React"],
      github: "https://github.com/Dineth111/AI-Image-Genarator",
      liveUrl: undefined,
      highlights: [
        "Integration with modern AI diffusion and transformer models",
        "Dynamic aspect ratio and visual aesthetic presets",
        "Image history gallery with persistent cloud URLs",
        "Instant asset download with metadata preservation"
      ],
      featured: false,
    }
  ],

  experiences: [
    {
      title: "Project Manager",
      company: "Airport & Aviation Services (AASL) – IT Division",
      period: "2025 - 2026",
      type: "PROFESSIONAL",
      details: "Managing and coordinating IT projects across multiple stakeholders while tracking progress, documenting requirements, and supporting delivery planning.",
      achievements: [
        "Manage planning and coordination of IT projects across multiple stakeholders",
        "Track project progress, timelines, and deliverables using structured documentation",
        "Support requirement gathering and translate business needs into delivery tasks",
        "Coordinate with technical teams and supervisors to ensure smooth execution"
      ],
      tech: ["Project Management", "Documentation", "Stakeholder Coordination", "Team Collaboration"],
      iconType: "briefcase"
    },
    {
      title: "Intern Web & Mobile Developer",
      company: "Freelance / Academic Projects",
      period: "2023 - PRESENT",
      type: "COMPLETED",
      details: "Developed full-stack web applications and mobile apps while applying UI/UX principles to create clean, responsive interfaces.",
      achievements: [
        "Developed full-stack web applications using the MERN stack",
        "Built Android applications using Kotlin and XML in Android Studio",
        "Designed and implemented backend systems using PHP & MySQL",
        "Applied UI/UX principles to create clean, responsive interfaces"
      ],
      tech: ["MERN Stack", "Kotlin", "PHP", "MySQL", "React", "Node.js"],
      iconType: "cpu"
    },
    {
      title: "IT Undergraduate & Student",
      company: "SLIIT KANDY UNI",
      period: "2023 - PRESENT (Reading)",
      type: "ACADEMIC",
      details: "Pursuing BSc (Hons) in Information Technology while completing hands-on projects and building comprehensive technical expertise.",
      achievements: [
        "Completed Higher National Diploma (HND) in Information Technology (2025)",
        "Developed multiple team-based projects from planning to delivery phases",
        "Contributed to group projects with focus on planning, development, and testing",
        "Building expertise across frontend, backend, and mobile development domains"
      ],
      tech: ["Java", "Python", "C++", "Git", "Firebase", "MongoDB"],
      iconType: "zap"
    },
    {
      title: "Software Developer & Project Builder",
      company: "Personal & Group Projects",
      period: "2021 - PRESENT",
      type: "PROJECT BASED",
      details: "Building diverse projects spanning web, mobile, and backend system development with focus on code quality and user experience.",
      achievements: [
        "Delivered 15+ projects across multiple technology stacks",
        "Created enterprise-grade customer management and financial tracking systems",
        "Built cross-platform mobile applications with intuitive interfaces",
        "Implemented full CRUD operations and complex business logic"
      ],
      tech: ["Full-Stack", "Android", "Kotlin", "Express.js", "MongoDB", "MySQL"],
      iconType: "code"
    }
  ],

  certifications: [
    // Academic & Training (6)
    {
      id: "sliit-hnd-it",
      title: "Higher Diploma in Information Technology",
      issuer: "Sri Lanka Institute of Information Technology (SLIIT)",
      date: "July 2025",
      category: "Academic & Training",
      credentialId: "HDPIT 9315",
      summary: "Awarded the Higher Diploma in Information Technology upon successful completion of the prescribed academic program at SLIIT.",
      fileUrl: "/Sliit-Hnd.pdf",
      featured: true,
    },
    {
      id: "aasl-it-training",
      title: "Industrial Training – IT Division (Intern Trainee)",
      issuer: "Airport & Aviation Services (Sri Lanka) (Pvt) Ltd",
      date: "Oct 2025 – Mar 2026",
      category: "Academic & Training",
      summary: "Completed 6-month industrial training in the AASL IT Division covering SRS/FRS documentation, ER diagrams, user manuals, and ERP Leave Management project coordination.",
      fileUrl: "/Avation Training(IT Devition).pdf",
      featured: true,
    },
    {
      id: "aasl-hr-training",
      title: "Industrial Training Certificate – HR & Aviation Academy",
      issuer: "Airport & Aviation Services (Sri Lanka) (Pvt) Ltd",
      date: "Oct 2025 – Mar 2026",
      category: "Academic & Training",
      summary: "Official HR Division certification for completing 6 months of IT Industrial Training plus 1 week of practical training in Airport Operations.",
      fileUrl: "/Avation training(HR).pdf",
      featured: false,
    },
    {
      id: "esoft-diploma-it",
      title: "Diploma in IT (International) – DITEC",
      issuer: "ESOFT Metro Campus (Pearson Assured)",
      date: "August 2019",
      category: "Academic & Training",
      summary: "Completed the Pearson Assured International Diploma in Information Technology covering core computing and software fundamentals.",
      fileUrl: "/Esoft Diploma.pdf",
      featured: false,
    },
    {
      id: "cambridge-english-a2",
      title: "Cambridge English Entry Level Certificate (Level A2)",
      issuer: "Cambridge Assessment English",
      date: "December 2022",
      category: "Academic & Training",
      credentialId: "C1046329",
      summary: "Achieved Council of Europe Level A2 in ESOL International (Overall Score: 128 across Reading, Writing, Listening, and Speaking).",
      fileUrl: "/English course.pdf",
      featured: false,
    },
    {
      id: "esoft-career-workshop",
      title: "Career Guidance Workshop",
      issuer: "ESOFT Metro Campus, Kurunegala",
      date: "January 2019",
      category: "Academic & Training",
      summary: "Participated in the ESOFT Metro Campus Career Guidance workshop focused on IT career planning and professional readiness.",
      fileUrl: "/Esoft workshop.pdf",
      featured: false,
    },

    // AWS Cloud (8)
    {
      id: "aws-academy-cloud-foundations",
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "Amazon Web Services (AWS Academy)",
      date: "September 2026",
      category: "AWS Cloud",
      credentialId: "20 Hours",
      verifyUrl: "https://www.credly.com/go/4Ew2XRu7",
      summary: "20-hour AWS Academy Cloud Foundations training badge covering cloud architecture, core AWS services, security, and cloud economics.",
      fileUrl: "/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260922-20-wyyvsv.pdf",
      featured: true,
    },
    {
      id: "aws-simulearn-cloud-first-steps",
      title: "AWS SimuLearn: Cloud First Steps",
      issuer: "AWS Training & Certification",
      date: "September 2026",
      category: "AWS Cloud",
      summary: "Hands-on AWS SimuLearn lab covering foundational cloud provisioning and core AWS service workflows.",
      fileUrl: "/573e9da6-7833-44c1-ae72-07ded1f2b413.pdf",
      featured: false,
    },
    {
      id: "aws-simulearn-cloud-computing-essentials",
      title: "AWS SimuLearn: Cloud Computing Essentials",
      issuer: "AWS Training & Certification",
      date: "September 2026",
      category: "AWS Cloud",
      summary: "Scenario-based AWS cloud training on essential cloud computing architecture, scalability, and deployment models.",
      fileUrl: "/e7d54bc8-5d00-4cb4-b784-d92735ef6810.pdf",
      featured: false,
    },
    {
      id: "aws-simulearn-first-nosql",
      title: "AWS SimuLearn: First NoSQL Database",
      issuer: "AWS Training & Certification",
      date: "August 2026",
      category: "AWS Cloud",
      summary: "Practical cloud database modeling and deployment using AWS NoSQL (DynamoDB) architecture.",
      fileUrl: "/cbe2539f-6e42-488d-9ef5-d3796a804b51.pdf",
      featured: false,
    },
    {
      id: "aws-simulearn-highly-available-web",
      title: "AWS SimuLearn: Highly Available Web Applications",
      issuer: "AWS Training & Certification",
      date: "August 2026",
      category: "AWS Cloud",
      summary: "Designing fault-tolerant, load-balanced, and highly available web applications on AWS cloud infrastructure.",
      fileUrl: "/2624afd6-32b6-4f31-8317-79263e1c9011.pdf",
      featured: false,
    },
    {
      id: "aws-simulearn-networking-concepts",
      title: "AWS SimuLearn: Networking Concepts",
      issuer: "AWS Training & Certification",
      date: "August 2026",
      category: "AWS Cloud",
      summary: "Cloud networking fundamentals including VPC design, subnets, route tables, and secure connectivity on AWS.",
      fileUrl: "/AWS Networking Concepts.pdf",
      featured: false,
    },
    {
      id: "aws-simulearn-file-systems",
      title: "AWS SimuLearn: File Systems in the Cloud",
      issuer: "AWS Training & Certification",
      date: "August 2026",
      category: "AWS Cloud",
      summary: "Implementing scalable shared cloud file storage solutions and access controls in AWS environments.",
      fileUrl: "/certificat  aws (1).pdf",
      featured: false,
    },
    {
      id: "aws-simulearn-computing-solutions",
      title: "AWS SimuLearn: Computing Solutions",
      issuer: "AWS Training & Certification",
      date: "August 2026",
      category: "AWS Cloud",
      summary: "Architecting and deploying cloud compute workloads using EC2 instances and elastic scaling principles.",
      fileUrl: "/IT23165120 AWS.pdf",
      featured: false,
    },

    // Microsoft Azure (3)
    {
      id: "azure-load-balancer",
      title: "Introduction to Azure Load Balancer",
      issuer: "Microsoft Learn",
      date: "August 2026",
      category: "Microsoft Azure",
      verifyUrl: "https://learn.microsoft.com/en-us/users/it23165120-3688/achievements/print/3zb4cr8h",
      summary: "Traffic distribution, high availability, and load-balancing configuration across Microsoft Azure virtual networks.",
      fileUrl: "/Achievements - it23165120-3688 _ Microsoft Learn.pdf",
      featured: true,
    },
    {
      id: "azure-virtual-networks",
      title: "Configure Virtual Networks (Azure)",
      issuer: "Microsoft Learn",
      date: "August 2026",
      category: "Microsoft Azure",
      verifyUrl: "https://learn.microsoft.com/en-us/users/it23165120-3688/achievements/print/k9xwfcjb",
      summary: "Designing and configuring Azure Virtual Networks (VNets), IP addressing, subnets, and network connectivity.",
      fileUrl: "/Configure virtual networks Azure.pdf",
      featured: false,
    },
    {
      id: "azure-vm-disks",
      title: "Add and Size Disks in Azure Virtual Machines",
      issuer: "Microsoft Learn",
      date: "August 2026",
      category: "Microsoft Azure",
      verifyUrl: "https://learn.microsoft.com/en-us/users/it23165120-3688/achievements/print/xpsbqjcy",
      summary: "Provisioning, attaching, and sizing managed storage disks for Microsoft Azure Virtual Machines.",
      fileUrl: "/certificat  azure.pdf",
      featured: false,
    },

    // AI & Security (3)
    {
      id: "sliit-aiml-stage-1",
      title: "AI/ML Engineer – Stage 1",
      issuer: "SLIIT – Centre for Open and Distance Education",
      date: "June 2026",
      category: "AI & Security",
      credentialId: "54ykudqdbf",
      summary: "Completed Stage 1 of the SLIIT Faculty of Computing AI/ML Engineer certification program covering machine learning foundations.",
      fileUrl: "/Dineth Sanjula - 2026-06-19.pdf",
      featured: true,
    },
    {
      id: "cisco-modern-ai",
      title: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      date: "June 2026",
      category: "AI & Security",
      summary: "Fundamentals of AI, Machine Learning, LLMs, multimodal prompting, computer vision, and AI-enabled chatbot workflows.",
      fileUrl: "/IntrotoModernAIUpdate20260625-31-akvmoh.pdf",
      featured: true,
    },
    {
      id: "cisco-cybersecurity",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      date: "June 2026",
      category: "AI & Security",
      summary: "Core cybersecurity principles, common cyber threats and vulnerabilities, online protection, and organizational defense strategies.",
      fileUrl: "/Introduction to cybersecurity.pdf",
      featured: false,
    },
  ]
};
