import type { PortfolioConfig } from "@/types/portfolio";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://mihirnehlani.dev";

/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Single source of truth for personal details, projects, case studies,
 * experience, skills, education, contact channels, and SEO metadata.
 */
export const portfolioConfig: PortfolioConfig = {
  brand: {
    name: "Mihir Nehlani",
    monogram: "MN",
    role: "Frontend Developer",
    tagline:
      "Crafting fast, typographic, and thoughtful web and mobile interfaces with React, Next.js, and React Native.",
    siteUrl: SITE_URL,
  },

  seo: {
    title: "Mihir Nehlani — Frontend, React.js & Next.js Developer in Ahmedabad, India",
    description:
      "Portfolio of Mihir Nehlani, a Frontend Developer in Ahmedabad, India specializing in React.js, Next.js, React Native, TypeScript, Tailwind CSS, and WordPress development.",
    keywords: [
      "Mihir Nehlani",
      "Frontend Developer Ahmedabad",
      "Next.js Developer India",
      "React.js Developer",
      "Next.js Portfolio Developer",
      "React Native Developer",
      "TypeScript",
      "Tailwind CSS",
      "WordPress",
      "UI Developer",
    ],
    ogLocale: "en_US",
  },

  navigation: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],

  navCta: {
    label: "Let’s Talk",
    href: "/#contact",
  },

  hero: {
    availabilityText: "Available for Frontend & Next.js Projects",
    isAvailable: true,
    eyebrow: "Mihir Nehlani",
    headlineLine1: "Hello, I'm Mihir.",
    headlineLine2: "Frontend Developer",
    headlineLine3: "Building Digital Experiences.",
    introduction:
      "I'm Mihir Nehlani, a Frontend Developer in Ahmedabad, India specializing in React.js, Next.js, and React Native—focused on building modern, intuitive, and high-performance digital experiences.",
    primaryCta: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Let's Talk",
      href: "#contact",
    },
    profileImage: {
      src: "/images/profile.jpg",
      alt: "Portrait of Mihir Nehlani, Frontend, React.js, and Next.js Developer in Ahmedabad, India",
      width: 768,
      height: 1024,
      caption: "Mihir Nehlani · Frontend Developer",
    },
  },

  about: {
    sectionIndex: "01",
    sectionLabel: "About",
    headline: "Engineering interfaces where clarity, structure, and usability meet.",
    leadParagraph:
      "I am Mihir Nehlani, a Frontend Developer based in Ahmedabad, India with hands-on production experience in Next.js, React.js, React Native, TypeScript, and WordPress.",
    paragraphs: [
      "My work centers on translating product requirements into clean, responsive, and maintainable user interfaces. From reusable component systems in React, Next.js, and React Native to dynamic WordPress-powered frontends, I focus on layout precision, readable typography, and dependable cross-device performance.",
      "Alongside my core frontend specialization in JavaScript, TypeScript, and Tailwind CSS, I am familiar with Python, Django, REST APIs, GraphQL, and relational as well as document databases such as MySQL, PostgreSQL, and MongoDB—allowing me to collaborate smoothly across the full stack.",
      "After completing my initial 6-month internship, I transitioned to a full-time role on 1 September 2026 as a React Native, React & Next.js Developer at Strivedge Technolabs Pvt Ltd, while continuing the MCA phase of my Integrated MCA (IMCA) program at GLS University.",
    ],
    focusAreas: [
      {
        title: "Component Architecture",
        description:
          "Structuring modular, reusable UI systems in React.js, Next.js, React Native, and TypeScript for long-term maintainability.",
      },
      {
        title: "Responsive UI Craft",
        description:
          "Building balanced layouts, clean spacing rhythms, and accessible interactions with Tailwind CSS and semantic HTML.",
      },
      {
        title: "CMS & API Integration",
        description:
          "Connecting Next.js frontends with WordPress, REST APIs, and GraphQL to deliver dynamic content cleanly.",
      },
    ],
    metaDetails: [
      { label: "Identity", value: "Frontend, React & Next.js Developer" },
      { label: "Core Stack", value: "Next.js, React.js, React Native, TypeScript" },
      { label: "Location", value: "Ahmedabad, Gujarat, India" },
      { label: "Education", value: "Integrated MCA (2023–2028) · Ongoing (8.64 UG SGPA)" },
    ],
  },

  projectsSection: {
    sectionIndex: "02",
    sectionLabel: "Selected Work",
    headline: "Featured Projects",
    description:
      "A focused selection of client websites, WordPress redesigns, headless CMS builds, and AI-powered full-stack applications—each with a dedicated case study.",
    items: [
      {
        id: "infinium-softech",
        index: "01",
        title: "Infinium Softech",
        subtitle: "Corporate Technology & Software Website",
        category: "Web Development",
        year: "2026",
        description:
          "A professional corporate website developed for a software and technology company, structured around clear product storytelling, responsive layouts, and modern React and Next.js frontend architecture.",
        technologies: ["Next.js", "React.js", "Responsive UI"],
        liveUrl: "https://infiniumsoftech.com/",
        liveUrlLabel: "Visit Live Site",
        image: {
          src: "/images/projects/infinium-softech.png",
          alt: "Infinium Softech corporate software website built with Next.js and React.js by Mihir Nehlani",
          width: 1024,
          height: 492,
        },
        caseStudy: {
          overview:
            "Infinium Softech needed a modern, credible corporate web presence capable of communicating its software engineering services and technology solutions clearly to prospective enterprise and SMB clients.",
          role: "Frontend & Next.js Developer",
          timeline: "2026 · Client Production Build",
          challenge:
            "Present technical service offerings, company credibility, and conversion pathways in a structured, mobile-responsive interface without visual clutter or slow page transitions.",
          solution:
            "Built a modular React and Next.js frontend with clean typographic hierarchy, responsive grid layouts, reusable service sections, and clear inquiry touchpoints tailored for both desktop and mobile visitors.",
          keyFeatures: [
            "Modular section architecture built with reusable React.js components.",
            "Responsive layout adaptation across desktop, tablet, and mobile viewports.",
            "Structured product and service storytelling with clear call-to-action flows.",
            "Clean asset optimization and semantic markup for discoverability.",
          ],
          architectureHighlights: [
            "Next.js page composition with reusable UI primitives.",
            "Consistent design tokens and spacing system for corporate brand alignment.",
            "Production deployment live at infiniumsoftech.com.",
          ],
          seoTitle: "Infinium Softech Case Study — Next.js Corporate Website",
          seoDescription:
            "Case study by Mihir Nehlani on building the Infinium Softech corporate software website with Next.js, React.js, and responsive UI architecture.",
        },
      },
      {
        id: "securli-wordpress-nextjs",
        index: "02",
        title: "Securli",
        subtitle: "WordPress + Next.js Cyber Resilience Platform",
        category: "Headless CMS & Frontend",
        year: "2026",
        description:
          "A headless website combining WordPress content management with a Next.js frontend, pairing editorial content flexibility with structured, fast-rendering React interface components.",
        technologies: ["WordPress", "Next.js", "React.js"],
        liveUrl: "https://52.254.85.86/",
        liveUrlLabel: "Live Preview",
        image: {
          src: "/images/projects/securli.png",
          alt: "Securli cyber resilience website built with headless WordPress and Next.js by Mihir Nehlani",
          width: 1024,
          height: 488,
        },
        caseStudy: {
          overview:
            "Securli combines a WordPress editorial backend with a custom Next.js and React.js frontend, giving content teams full publishing flexibility while delivering a structured, modern web interface.",
          role: "Frontend & Headless WordPress Developer",
          timeline: "2026 · Client Build",
          challenge:
            "Decouple editorial content updates in WordPress from frontend presentation so marketing and security content can evolve independently while preserving strict visual consistency.",
          solution:
            "Integrated WordPress content endpoints with Next.js and React.js UI templates, mapping CMS fields into clean, responsive sections with predictable layout geometry.",
          keyFeatures: [
            "Headless WordPress CMS integration feeding structured pages in Next.js.",
            "Component-driven React interface tailored for cybersecurity and resilience messaging.",
            "Responsive multi-column layouts engineered for clarity across screen sizes.",
            "Dynamic content rendering keeping editorial workflows non-technical.",
          ],
          architectureHighlights: [
            "Separation of concerns between WordPress editorial storage and Next.js presentation.",
            "Reusable React components mapped to CMS content blocks.",
            "Deployed preview environment accessible via dedicated case study and live preview.",
          ],
          seoTitle: "Securli Case Study — Headless WordPress + Next.js Website",
          seoDescription:
            "Case study by Mihir Nehlani detailing the Securli cyber resilience platform built with headless WordPress, Next.js, and React.js.",
        },
      },
      {
        id: "apexlancer-ai",
        index: "03",
        title: "ApexLancer AI",
        subtitle: "AI-Powered Freelancing Marketplace",
        category: "Full-Stack Web Application",
        year: "2026",
        description:
          "An AI-powered freelancing marketplace built with Django, Google Gemini AI, WebSockets, and WebRTC—featuring smart talent matching, AI project specifications, proposals, interview prep, and real-time video collaboration.",
        technologies: [
          "Django",
          "Python",
          "Google Gemini AI",
          "Django Channels",
          "WebRTC",
          "JavaScript",
          "ReportLab",
        ],
        image: {
          src: "/images/projects/apexlancer-ai.jpg",
          alt: "ApexLancer AI freelancing marketplace homepage screenshot built with Django and Google Gemini AI by Mihir Nehlani",
          width: 1024,
          height: 486,
        },
        caseStudy: {
          overview:
            "ApexLancer AI is a modern AI-powered freelancing marketplace designed to connect clients with skilled freelancers. The platform integrates Google Gemini AI to simplify project posting, intelligent talent recommendations, AI-generated specifications, proposal assistance, profile analysis, and interview preparation alongside real-time WebSocket and WebRTC communication.",
          role: "Full-Stack Developer",
          timeline: "2026 · Full-Stack AI Marketplace",
          challenge:
            "Traditional freelance marketplaces require heavy manual effort to write clear project specifications, screen proposals, match freelancers accurately, and coordinate real-time interviews across separate tools.",
          solution:
            "Built a unified marketplace on Python and Django integrating the Google Gemini API for AI-assisted workflows, Django Channels and WebSockets for instant messaging, WebRTC for audio/video calls and screen sharing, and ReportLab for structured PDF generation.",
          keyFeatures: [
            "User Authentication & Role Management: separate Client and Freelancer accounts with registration, login, and role-based dashboards.",
            "AI-Powered Suite (Google Gemini API): AI Project Specification Generator, AI Freelancer Matchmaker, AI Profile Analyzer, AI Proposal Generator, AI Interview Preparation, and a Floating AI Assistant.",
            "Freelance Marketplace: project creation and management, opportunity discovery, freelancer profiles and portfolios, and talent matching.",
            "Real-Time Communication: WebSocket-based live messaging via Django Channels plus WebRTC audio/video calling and screen-sharing.",
            "Dashboard & Project Management: dedicated client and freelancer dashboards, project tracking, profile management, PDF exports with ReportLab, and reviews & ratings.",
          ],
          architectureHighlights: [
            "Frontend built with HTML, CSS, and JavaScript paired with a Python and Django backend.",
            "Google Gemini API integrated across specification, matching, profile analysis, proposal, and interview workflows.",
            "Django Channels & WebSockets powering real-time chat alongside WebRTC peer-to-peer audio, video, and screen sharing.",
            "Database integration for user and project management with ReportLab PDF generation.",
          ],
          seoTitle: "ApexLancer AI Case Study — AI-Powered Freelancing Marketplace",
          seoDescription:
            "Case study by Mihir Nehlani for ApexLancer AI, an AI-powered freelancing marketplace built with Python, Django, Google Gemini AI, Django Channels, WebRTC, and ReportLab.",
        },
      },
      {
        id: "yukticare",
        index: "04",
        title: "Yukticare",
        subtitle: "Old Age Home Support & Transparent Donation Platform",
        category: "WordPress Redesign",
        year: "2026",
        description:
          "A complete WordPress website redesign for Yukticare (yukticare.org), bridging digital donors with registered old age homes through intuitive home discovery, 80G trust cues, and streamlined donation flows.",
        technologies: ["WordPress", "UI Redesign", "Responsive UI", "SEO"],
        liveUrl: "https://www.yukticare.org/",
        liveUrlLabel: "Visit Live Site",
        image: {
          src: "/images/projects/yukticare.png",
          alt: "Yukticare WordPress website redesign screenshot by Mihir Nehlani for old age home donations",
          width: 1024,
          height: 488,
        },
        caseStudy: {
          overview:
            "Yukticare bridges the gap between digital donors and offline registered old age homes so contributions directly support food, healthcare, and shelter. I redesigned the WordPress website at yukticare.org to elevate visual warmth, donor trust, navigation clarity, and responsive usability.",
          role: "WordPress & Frontend Redesign Developer",
          timeline: "2026 · Production Website Redesign",
          challenge:
            "The platform needed a clearer, warmer, and more trustworthy user experience so prospective donors can immediately search old age homes, verify 80G tax-deductible transparency, and take action without navigation friction.",
          solution:
            "Redesigned the WordPress experience with an accessible hero hierarchy, prominent old-age-home search bar, clear Donate Now and Explore Homes actions, explicit trust badges (80G Tax Benefits, 100% Transparent, Secure Payment), and an institutional supporter showcase.",
          keyFeatures: [
            "Full WordPress UI redesign centered on empathy, donor trust, and readability.",
            "Header search functionality and clear navigation across About Us, Old Age Homes, Resources, and Contact Us.",
            "Prominent Donate Now and Explore Homes call-to-actions with 80G tax-deductible transparency cues.",
            "Institutional partner strip and responsive mobile-friendly layout across devices.",
          ],
          architectureHighlights: [
            "WordPress customization and structured page templates deployed live on yukticare.org.",
            "Accessible typography, warm color contrast, and conversion-focused hero composition.",
            "Search-oriented discovery workflow connecting donors directly to registered homes.",
          ],
          seoTitle: "Yukticare Case Study — WordPress Website Redesign",
          seoDescription:
            "Case study by Mihir Nehlani on redesigning the Yukticare WordPress website (yukticare.org) connecting digital donors with registered old age homes.",
        },
      },
    ],
  },

  experienceSection: {
    sectionIndex: "03",
    sectionLabel: "Experience",
    headline: "Professional Journey",
    description:
      "Practical industry experience building mobile apps, client websites, reusable UI components, and full-stack web features.",
    items: [
      {
        id: "strivedge-technolabs-employee",
        company: "Strivedge Technolabs Pvt Ltd",
        role: "React Native, React & Next.js Developer",
        duration: "September 2026 – Present",
        type: "Full-Time",
        current: true,
        responsibilities: [
          "Transitioned to a full-time employee role on 1 September 2026 following a 6-month internship.",
          "Develop cross-platform mobile interfaces using React Native alongside web applications in React.js and Next.js.",
          "Architect reusable, responsive UI components and integrate REST APIs and headless WordPress backends.",
          "Collaborate with engineering and design teams to ship production-ready client solutions and optimize performance.",
        ],
        technologies: ["React Native", "Next.js", "React.js", "TypeScript", "WordPress"],
      },
      {
        id: "strivedge-technolabs-intern",
        company: "Strivedge Technolabs Pvt Ltd",
        role: "Full Stack Development Intern",
        duration: "6-Month Internship · Through Aug 2026",
        type: "Internship",
        responsibilities: [
          "Completed the initial 6-month internship before converting to a full-time developer role.",
          "Developed and maintained client websites using Next.js and WordPress.",
          "Built reusable, responsive, and user-friendly UI components.",
          "Integrated dynamic content and APIs to enhance website functionality.",
        ],
        technologies: ["Next.js", "WordPress", "React.js", "APIs"],
      },
      {
        id: "stathmos-group",
        company: "Stathmos Group",
        role: "Web Development Intern",
        duration: "May 2025 – June 2025",
        type: "Internship",
        responsibilities: [
          "Developed web application features using PHP, MySQL, HTML, and CSS.",
          "Assisted in database management, debugging, and performance improvements.",
          "Implemented responsive layouts to improve user experience across devices.",
          "Worked closely with the development team to deliver project requirements on schedule.",
        ],
        technologies: ["PHP", "MySQL", "HTML", "CSS"],
      },
      {
        id: "newsoft-infotech",
        company: "Newsoft Infotech",
        role: "Frontend Development Trainee",
        duration: "March 2023 – June 2023",
        type: "Training",
        responsibilities: [
          "Learned HTML, CSS, Bootstrap, and responsive web design principles.",
          "Built practice projects to strengthen frontend development skills.",
          "Gained knowledge of UI/UX concepts and modern web design practices.",
          "Improved problem-solving and debugging skills through hands-on training.",
        ],
        technologies: ["HTML", "CSS", "Bootstrap", "UI/UX"],
      },
    ],
  },

  skillsSection: {
    sectionIndex: "04",
    sectionLabel: "Capabilities",
    headline: "Skills & Technologies",
    description:
      "Core frontend and mobile engineering tools paired with backend and database fundamentals used across real projects.",
    categories: [
      {
        id: "frontend",
        index: "01",
        title: "Frontend & Mobile",
        description:
          "Primary specialization in component-driven web and mobile interfaces, semantic markup, and responsive styling.",
        items: [
          { name: "Next.js", note: "App Router, SSR & performance" },
          { name: "React.js", note: "Reusable UI & state management" },
          { name: "React Native", note: "Cross-platform mobile apps" },
          { name: "TypeScript", note: "Type-safe component architecture" },
          { name: "JavaScript", note: "ES6+ & interactive DOM logic" },
          { name: "Tailwind CSS", note: "Design tokens & utility craft" },
          { name: "HTML5 & CSS3", note: "Semantic markup & responsive layout" },
          { name: "Bootstrap", note: "Grid systems & rapid UI" },
        ],
      },
      {
        id: "backend",
        index: "02",
        title: "Backend Development",
        description:
          "Server-side application workflows, CMS architectures, and structured API communication.",
        items: [
          { name: "Python", note: "Application & backend scripting" },
          { name: "Django", note: "Full-stack web applications" },
          { name: "REST APIs", note: "Structured data integration" },
          { name: "WordPress", note: "CMS & headless integrations" },
          { name: "GraphQL", note: "Typed query-driven APIs" },
        ],
      },
      {
        id: "database",
        index: "03",
        title: "Database",
        description:
          "Relational and document data modeling for web applications and content platforms.",
        items: [
          { name: "PostgreSQL", note: "Production relational datasets" },
          { name: "MySQL", note: "Relational schema & queries" },
          { name: "MongoDB", note: "Document-based data storage" },
        ],
      },
    ],
  },

  educationSection: {
    sectionIndex: "05",
    sectionLabel: "Academic Background",
    headline: "Education",
    description:
      "Academic progression in the 5-year Integrated MCA program alongside industry development work.",
    items: [
      {
        id: "integrated-mca",
        degree: "Integrated MCA (IMCA) — Master of Computer Applications",
        institution: "GLS University",
        duration: "2023 – 2028",
        status: "Ongoing",
        grade: "Undergraduate Phase (Years 1–3) Completed · SGPA: 8.64",
        details:
          "Currently pursuing the Integrated MCA (IMCA) program at GLS University (2023–2028). Completed the first three undergraduate years of the integrated program with an SGPA of 8.64, and currently continuing with the postgraduate MCA phase.",
      },
      {
        id: "hsc-gujarat",
        degree: "Higher Secondary (12th)",
        institution: "Shree Mukatajivan School, Gujarat",
        status: "Completed",
        grade: "Percentage: 64%",
        details:
          "Completed higher secondary schooling in Gujarat before enrolling in the Integrated MCA program at GLS University.",
      },
    ],
  },

  contact: {
    sectionIndex: "06",
    sectionLabel: "Contact",
    headline: "Have a project in mind?",
    headlineEmphasis: "Let’s build something meaningful.",
    subheadline:
      "Open to frontend, React.js, Next.js, and React Native opportunities, freelance collaborations, and web projects in Ahmedabad and worldwide.",
    email: "nhelanimihir7@gmail.com",
    phone: "+91 76220 76428",
    whatsappUrl: "https://wa.me/917622076428",
    linkedinUrl: "https://www.linkedin.com/in/mihir-nehlani",
    linkedinHandle: "linkedin.com/in/mihir-nehlani",
    location: "Ahmedabad, Gujarat, India",
    responseExpectation: "Typically replies within 24 hours.",
  },

  socials: [
    {
      label: "Email",
      href: "mailto:nhelanimihir7@gmail.com",
      handle: "nhelanimihir7@gmail.com",
      platform: "email",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mihir-nehlani",
      handle: "linkedin.com/in/mihir-nehlani",
      platform: "linkedin",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/917622076428",
      handle: "+91 76220 76428",
      platform: "whatsapp",
    },
  ],

  footer: {
    copyrightHolder: "Mihir Nehlani",
    note: "Crafted with Next.js, TypeScript, Tailwind CSS & Framer Motion.",
  },
};
