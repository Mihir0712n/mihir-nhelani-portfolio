import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Update this single file to customize all personal details, projects,
 * experience, skills, education, contact channels, and SEO metadata.
 * Designed for clean separation between content and UI components.
 */
export const portfolioConfig: PortfolioConfig = {
  brand: {
    name: "Mihir Nehlani",
    monogram: "MN",
    role: "Frontend Developer",
    tagline:
      "Crafting fast, typographic, and thoughtful web interfaces with React, Next.js, and modern frontend craft.",
    siteUrl: "https://mihirnehlani.dev",
  },

  seo: {
    title: "Mihir Nehlani — Frontend Developer",
    description:
      "Portfolio of Mihir Nehlani, a Frontend Developer specializing in React.js, Next.js, TypeScript, Tailwind CSS, and WordPress development.",
    keywords: [
      "Mihir Nehlani",
      "Frontend Developer",
      "React.js Developer",
      "Next.js Developer",
      "TypeScript",
      "Tailwind CSS",
      "WordPress",
      "UI Developer",
      "Web Developer Portfolio",
    ],
    ogLocale: "en_US",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  navCta: {
    label: "Let’s Talk",
    href: "#contact",
  },

  hero: {
    availabilityText: "Available for Frontend Roles & Projects",
    isAvailable: true,
    eyebrow: "Mihir Nehlani",
    headlineLine1: "Hello, I'm Mihir.",
    headlineLine2: "Frontend Developer",
    headlineLine3: "Building Digital Experiences.",
    introduction:
      "I'm a Frontend Developer specializing in React.js and Next.js, passionate about creating modern, intuitive, and high-performance digital experiences.",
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
      alt: "Mihir Nehlani — Frontend Developer",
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
      "I am Mihir Nehlani, a Frontend Developer and BCA graduate with hands-on experience in Next.js, React.js, WordPress, and modern web technologies.",
    paragraphs: [
      "My work centers on translating product requirements into clean, responsive, and maintainable user interfaces. From reusable component systems in React and Next.js to dynamic WordPress-powered frontends, I focus on layout precision, readable typography, and dependable cross-device performance.",
      "Alongside my core frontend specialization in JavaScript, TypeScript, and Tailwind CSS, I am familiar with Python, Django, REST APIs, GraphQL, and relational as well as document databases such as MySQL and MongoDB—allowing me to collaborate smoothly across the full web stack.",
      "Currently contributing as a Full Stack Development Intern at Strivedge Technolabs Pvt Ltd while pursuing my ongoing Integrated MCA studies, I am focused on growing as a frontend engineer who ships thoughtful, production-ready web applications.",
    ],
    focusAreas: [
      {
        title: "Component Architecture",
        description:
          "Structuring modular, reusable UI systems in React.js, Next.js, and TypeScript for long-term maintainability.",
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
      { label: "Identity", value: "Frontend Developer" },
      { label: "Core Stack", value: "Next.js, React, TypeScript, Tailwind" },
      { label: "Location", value: "Gujarat, India" },
      { label: "Education", value: "BCA (8.46 CGPA) · Integrated MCA (Ongoing)" },
    ],
  },

  projectsSection: {
    sectionIndex: "02",
    sectionLabel: "Selected Work",
    headline: "Featured Projects",
    description:
      "A focused selection of client websites, headless WordPress builds, and full-stack web applications.",
    items: [
      {
        id: "infinium-softech",
        index: "01",
        title: "Infinium Softech",
        subtitle: "Corporate Technology & Software Website",
        category: "Web Development",
        description:
          "A professional corporate website developed for a software and technology company, structured around clear product storytelling, responsive layouts, and modern React and Next.js frontend architecture.",
        technologies: ["Next.js", "React.js", "Responsive UI"],
        liveUrl: "https://infiniumsoftech.com/",
        liveUrlLabel: "View Project",
        image: {
          src: "/images/projects/infinium-softech.jpg",
          alt: "Infinium Softech corporate website homepage screenshot",
          width: 1024,
          height: 576,
        },
      },
      {
        id: "securli-wordpress-nextjs",
        index: "02",
        title: "WordPress + Next.js Project",
        subtitle: "Securli — Cyber Resilience Platform",
        category: "Headless CMS & Frontend",
        description:
          "A website project combining WordPress content management with a Next.js frontend, pairing editorial content flexibility with structured, fast-rendering React interface components.",
        technologies: ["WordPress", "Next.js", "React.js"],
        liveUrl: "https://52.254.85.86/",
        liveUrlLabel: "View Project",
        image: {
          src: "/images/projects/securli.jpg",
          alt: "Securli WordPress and Next.js website screenshot",
          width: 1024,
          height: 576,
        },
      },
      {
        id: "apexlancer-ai",
        index: "03",
        title: "ApexLancer AI",
        subtitle: "AI-powered Freelance Marketplace",
        category: "Full-Stack Web Application",
        description:
          "A freelance marketplace featuring freelancer and client workflows, AI-powered project assistance, proposals, talent matching, dashboards, and communication features.",
        technologies: ["Django", "Python", "PostgreSQL", "AI Integrations"],
        image: null,
        emptyStateLabel: "Visual Preview Pending",
        emptyStateNote:
          "Screenshot slot reserved for ApexLancer AI case study media.",
      },
    ],
  },

  experienceSection: {
    sectionIndex: "03",
    sectionLabel: "Experience",
    headline: "Professional Journey",
    description:
      "Practical industry experience building client websites, reusable UI components, and full-stack web features.",
    items: [
      {
        id: "strivedge-technolabs",
        company: "Strivedge Technolabs Pvt Ltd",
        role: "Full Stack Development Intern",
        duration: "May 2026 – Present",
        type: "Internship",
        current: true,
        responsibilities: [
          "Developed and maintained client websites using Next.js and WordPress.",
          "Built reusable, responsive, and user-friendly UI components.",
          "Integrated dynamic content and APIs to enhance website functionality.",
          "Collaborated with developers to deliver high-quality solutions and optimize performance.",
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
      "Core frontend engineering tools paired with backend and database fundamentals used across real projects.",
    categories: [
      {
        id: "frontend",
        index: "01",
        title: "Frontend Development",
        description:
          "Primary specialization in component-driven interfaces, semantic markup, and responsive styling.",
        items: [
          { name: "HTML5", note: "Semantic markup & accessibility" },
          { name: "CSS3", note: "Modern layout & responsive systems" },
          { name: "JavaScript", note: "ES6+ & interactive DOM logic" },
          { name: "TypeScript", note: "Type-safe component architecture" },
          { name: "React.js", note: "Reusable UI & state management" },
          { name: "Next.js", note: "App Router, SSR & performance" },
          { name: "Tailwind CSS", note: "Design tokens & utility craft" },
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
          { name: "MySQL", note: "Relational schema & queries" },
          { name: "MongoDB", note: "Document-based data storage" },
          { name: "PostgreSQL", note: "Production relational datasets" },
        ],
      },
    ],
  },

  educationSection: {
    sectionIndex: "05",
    sectionLabel: "Academic Background",
    headline: "Education",
    description:
      "Academic foundation in computer applications and ongoing postgraduate study.",
    items: [
      {
        id: "integrated-mca",
        degree: "Integrated MCA (Master of Computer Applications)",
        status: "Ongoing",
        details:
          "Currently pursuing an ongoing Integrated MCA course alongside practical frontend and full-stack web development work.",
      },
      {
        id: "bca-gls",
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "GLS University",
        duration: "2023 – 2026",
        status: "Completed",
        grade: "Final CGPA: 8.46",
        details:
          "Completed undergraduate studies in computer applications, software engineering fundamentals, web development, and database systems.",
      },
      {
        id: "hsc-gujarat",
        degree: "Higher Secondary (12th)",
        institution: "Shree Mukatajivan School, Gujarat",
        status: "Completed",
        grade: "Percentage: 64%",
        details:
          "Completed higher secondary schooling in Gujarat before pursuing undergraduate studies in computer applications.",
      },
    ],
  },

  contact: {
    sectionIndex: "06",
    sectionLabel: "Contact",
    headline: "Have a project in mind?",
    headlineEmphasis: "Let’s build something meaningful.",
    subheadline:
      "Open to frontend developer roles, internships, freelance collaborations, and Next.js / React.js web projects.",
    email: "nhelanimihir7@gmail.com",
    phone: "+91 76220 76428",
    whatsappUrl: "https://wa.me/917622076428",
    linkedinUrl: "https://www.linkedin.com/in/mihir-nehlani",
    linkedinHandle: "linkedin.com/in/mihir-nehlani",
    location: "Gujarat, India",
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
