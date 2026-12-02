export const portfolioData = {
  personal: {
    name: "Aditya Kumar",
    role: "Full Stack Web, Mobile (Flutter), React & Cloud (AWS) Developer",
    tagline: "Engineering Scalable Web, Mobile & Cloud Systems",
    subtitle:
      "Full Stack Developer with hands-on experience in government (NIC) and private organizations, building production Web Apps (React, Angular, ASP.NET Core MVC), Mobile Apps (Flutter on Play Store & App Store), and Cloud Architectures (AWS, GCP, Docker).",
    email: "aadiverma4206@gmail.com",
    phone: "+91 9754313585",
    github: "https://github.com/aadiverma4206",
    githubUsername: "aadiverma4206",
    linkedin: "https://linkedin.com",
    location: "Raipur, Chhattisgarh, India",
    status: "Available for Full Stack, Flutter, React & Cloud Roles",
    distinction: "M.Sc. IT (83.59% Distinction)",
    avatarEdited: "/assets/aditya_stark_portrait.jpg",
    avatarOriginal: "/assets/aditya_original.png",
    resumePdf: "/assets/Aditya_Kumar_Resume.pdf"
  },
  stats: [
    { label: "M.Sc. IT Score", value: "83.59%", detail: "PRSU Distinction" },
    { label: "Live Apps & Systems", value: "10+", detail: "App Store, Play Store & Web" },
    { label: "Cloud & DevOps", value: "AWS / GCP", detail: "Docker, Render, Vercel" },
    { label: "Core Stack", value: "Full Stack", detail: "React, Flutter, .NET, Node" }
  ],
  experiences: [
    {
      id: "post-matric-scholarship",
      role: "Full Stack Developer",
      company: "Enterprise GovTech Project",
      period: "2026",
      location: "Raipur, India",
      tag: "ASP.NET CORE MVC",
      description:
        "Architected and developed the Post Matric Scholarship System using ASP.NET Core MVC, Razor Views, Entity Framework Core, and MySQL.",
      highlights: [
        "Built secure JWT authentication and granular role-based access control (RBAC) for Admin and Student portals.",
        "Implemented database-driven scholarship verification, approval workflows, and LINQ-optimized MySQL queries.",
        "Designed clean, responsive Razor Views with server-side validation and structured audit tracking."
      ],
      tech: ["ASP.NET Core MVC", "C#", "Razor Views", "Entity Framework Core", "MySQL", "JWT"]
    },
    {
      id: "botivate-frog-planner",
      role: "Full Stack Developer",
      company: "Botivate Services LLP",
      period: "2026 - Present",
      location: "India",
      tag: "LIVE ON APP STORE, PLAY STORE & WEB",
      description:
        "Developed Frog Planner, a cross-platform productivity and task management application live across Apple App Store, Google Play Store, and Web.",
      highlights: [
        "Engineered unified cross-platform experiences using Flutter for iOS/Android alongside React for Web.",
        "Built scalable Node.js REST APIs backed by PostgreSQL for real-time task synchronization and scheduling.",
        "Delivered responsive UI components, smooth state updates, and production store deployments."
      ],
      tech: ["Flutter", "React.js", "Node.js", "PostgreSQL", "REST APIs"]
    },
    {
      id: "botivate-zold",
      role: "Full Stack Developer",
      company: "Botivate Services LLP",
      period: "June 2026",
      location: "India",
      tag: "LIVE ON PLAY STORE & WEB",
      description:
        "Built the Zold Gold fintech application (live on Play Store & Web) for digital gold trading, secure payments, and physical delivery.",
      highlights: [
        "Developed mobile & web interfaces using Flutter, React, TypeScript, Prisma ORM, and Supabase.",
        "Implemented real-time Socket.IO integration, OTP authentication, and secure role-based access control.",
        "Integrated payment gateways, interactive home modules, and location-based map tracking."
      ],
      tech: ["Flutter", "React.js", "TypeScript", "Prisma", "Supabase", "Socket.IO"]
    },
    {
      id: "botivate-football",
      role: "Full Stack Developer",
      company: "Botivate Services LLP",
      period: "July 2026",
      location: "India",
      tag: "3D WEB & .NET SYSTEMS",
      description:
        "Built FIFA All Stars, Leather Development System, Pickle Play, and Rigga Rewards across React 19, Three.js, ASP.NET Core MVC, and Flutter.",
      highlights: [
        "Integrated Three.js, React Three Fiber, Framer Motion, Zustand, and React Router v7 for interactive club management.",
        "Developed role-based dashboards for Players, Managers, Admins, and Super Admins in both React and ASP.NET Core MVC.",
        "Delivered court booking workflows (Pickle Play) and mobile rewards systems (Rigga Rewards) with Node.js & MySQL."
      ],
      tech: ["React 19", "Three.js", "ASP.NET Core MVC", "Flutter", "Node.js", "MySQL"]
    },
    {
      id: "nic-drug-tracking",
      role: "Mobile Application Developer",
      company: "State Centre (NIC), Raipur, C.G.",
      period: "May 2026",
      location: "Raipur, CG",
      tag: "GOVERNMENT LIVE SYSTEM",
      description:
        "Developed the live Drug Tracking System (Mobile App & Website) for state healthcare logistics at the National Informatics Centre (NIC).",
      highlights: [
        "Built production Flutter mobile client and Node.js / Express.js / MySQL backend for inventory, stock, invoices, sales, and inspections.",
        "Implemented JWT-based authentication and hardened API communication across field and admin roles.",
        "Managed testing, Swagger documentation, and cloud deployment using Docker, Railway, and Render."
      ],
      tech: ["Flutter", "Node.js", "Express.js", "MySQL", "JWT", "Swagger", "Docker"]
    },
    {
      id: "nic-comment-mgmt",
      role: "Web Developer",
      company: "State Centre (NIC), Raipur, C.G.",
      period: "January 2026",
      location: "Raipur, CG",
      tag: "GOVTECH WEB PLATFORM",
      description:
        "Developed the Database Description & Comment Management System for NIC Chhattisgarh.",
      highlights: [
        "Built database-driven workflows using Angular, Ionic, Node.js, and MySQL.",
        "Implemented RESTful API integrations, structured database operations, and responsive frontend components."
      ],
      tech: ["Angular", "Ionic", "Node.js", "MySQL", "REST APIs"]
    }
  ],
  projects: [
    {
      id: "frog-planner",
      title: "Frog Planner — Cross-Platform App",
      subtitle: "Live on Apple App Store, Play Store & Web",
      description:
        "Cross-platform To-Do & productivity ecosystem built with Flutter, React, Node.js, and PostgreSQL featuring real-time task management and REST API sync.",
      category: "Mobile & Fintech",
      tech: ["Flutter", "React.js", "Node.js", "PostgreSQL", "REST APIs"],
      badge: "APP STORE & PLAY STORE",
      featured: true,
      github: "https://github.com/aadiverma4206",
      demo: "#"
    },
    {
      id: "zold-gold-platform",
      title: "Zold Gold App & Web Platform",
      subtitle: "Live on Play Store & Web",
      description:
        "Production digital gold mobile & web application built with Flutter, React, TypeScript, Prisma, and Supabase featuring Socket.IO updates, OTP auth, payments, and maps.",
      category: "Mobile & Fintech",
      tech: ["Flutter", "React.js", "TypeScript", "Prisma", "Supabase"],
      badge: "LIVE FINTECH",
      featured: true,
      github: "https://github.com/aadiverma4206",
      demo: "#"
    },
    {
      id: "post-matric-scholarship-proj",
      title: "Post Matric Scholarship Portal",
      subtitle: "ASP.NET Core MVC & Role-Based System",
      description:
        "Full-stack scholarship management platform engineered with ASP.NET Core MVC, Razor Views, Entity Framework Core, MySQL, and JWT authentication for Admin & Student workflows.",
      category: "GovTech & Security",
      tech: ["ASP.NET Core MVC", "C#", "Razor", "MySQL", "JWT"],
      badge: "ENTERPRISE .NET",
      featured: true,
      github: "https://github.com/aadiverma4206",
      demo: "#"
    },
    {
      id: "fifa-all-stars",
      title: "FIFA All Stars & Football 3D",
      subtitle: "Live Interactive Sports Management Platform",
      description:
        "Next-gen football management web application built with React 19, Three.js, React Three Fiber, Framer Motion, and Zustand with multi-tier RBAC dashboards.",
      category: "Full Stack & 3D Web",
      tech: ["React 19", "Three.js", "R3F", "Framer Motion", "Zustand"],
      badge: "LIVE 3D WEB",
      featured: true,
      github: "https://github.com/aadiverma4206",
      demo: "#"
    },
    {
      id: "nic-pharma-track",
      title: "NIC Drug Tracking System",
      subtitle: "Live State-Wide Mobile App & Website",
      description:
        "Government healthcare logistics platform built with Flutter, Node.js, Express.js, and MySQL for inventory, stock, invoices, sales, and field inspection with JWT security.",
      category: "GovTech & Security",
      tech: ["Flutter", "Node.js", "Express.js", "MySQL", "Docker"],
      badge: "NIC GOVTECH",
      featured: true,
      github: "https://github.com/aadiverma4206",
      demo: "#"
    },
    {
      id: "pickle-rigga-suite",
      title: "Pickle Play & Rigga Rewards",
      subtitle: "Court Booking Web & Rewards Mobile Apps",
      description:
        "Production React + Node.js + MySQL court scheduling platform (Pickle Play) alongside a Flutter + Node.js rewards & loyalty mobile application (Rigga Rewards).",
      category: "Full Stack & 3D Web",
      tech: ["React.js", "Flutter", "Node.js", "MySQL", "REST APIs"],
      badge: "PRODUCTION SUITE",
      featured: false,
      github: "https://github.com/aadiverma4206",
      demo: "#"
    }
  ],
  skills: [
    {
      category: "Frontend & Mobile Apps",
      icon: "Layers",
      color: "#3b82f6",
      items: [
        { name: "React.js / React 19", level: 95 },
        { name: "Flutter & Dart (iOS / Android)", level: 95 },
        { name: "Angular & Ionic", level: 88 },
        { name: "Razor Views & Tailwind CSS", level: 92 },
        { name: "Three.js / React Three Fiber", level: 90 }
      ]
    },
    {
      category: "Backend, .NET & APIs",
      icon: "Cpu",
      color: "#38bdf8",
      items: [
        { name: "Node.js & Express.js", level: 94 },
        { name: "ASP.NET Core MVC (C#)", level: 88 },
        { name: "TypeScript / JavaScript / Python", level: 94 },
        { name: "REST APIs, JWT & Swagger", level: 96 },
        { name: "Entity Framework, Prisma & LINQ", level: 90 }
      ]
    },
    {
      category: "Databases & Storage",
      icon: "Database",
      color: "#d97706",
      items: [
        { name: "MySQL & MariaDB", level: 94 },
        { name: "PostgreSQL (PgSql) & Supabase", level: 92 },
        { name: "Firebase & Firestore", level: 90 },
        { name: "MongoDB", level: 86 },
        { name: "Redis Caching", level: 84 }
      ]
    },
    {
      category: "Cloud (AWS/GCP) & DevOps",
      icon: "Terminal",
      color: "#10b981",
      items: [
        { name: "AWS & Google Cloud (GCP)", level: 88 },
        { name: "Docker & Containerization", level: 86 },
        { name: "Vercel, Render & Railway", level: 92 },
        { name: "Git, GitHub & Postman", level: 95 },
        { name: "AI Tools (Claude, Gemini, Codex)", level: 94 }
      ]
    }
  ],
  education: [
    {
      degree: "M.Sc. in Information Technology",
      institution: "PRSU, School of Studies in Computer Science and IT",
      period: "2024 - 2026",
      score: "83.59%",
      status: "First Class with Distinction",
      focus: "Distributed Systems, Cloud Architecture, Full Stack Engineering"
    },
    {
      degree: "B.Sc. in Information Technology",
      institution: "PRSU, GNSCR",
      period: "2021 - 2024",
      score: "74.22%",
      status: "First Class",
      focus: "Programming, Database Management, Computer Networks, Software Engineering"
    }
  ],
  certifications: [
    { title: "Botivate Services LLP", duration: "5 Months", issuer: "Full Stack & Mobile" },
    { title: "NIC Chhattisgarh Internship", duration: "6 Months", issuer: "National Informatics Centre" },
    { title: "Adyant Softech Internship", duration: "3 Months", issuer: "Enterprise Web" },
    { title: "Flutter Development", duration: "Certified", issuer: "Tutedude & Swayam" }
  ]
};
