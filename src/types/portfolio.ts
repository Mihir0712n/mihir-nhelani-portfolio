export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "email" | "linkedin" | "whatsapp" | "github" | "x" | "website";
}

export interface HeroConfig {
  availabilityText: string;
  isAvailable: boolean;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  headlineLine3: string;
  introduction: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  profileImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
}

export interface AboutConfig {
  sectionIndex: string;
  sectionLabel: string;
  headline: string;
  leadParagraph: string;
  paragraphs: string[];
  focusAreas: {
    title: string;
    description: string;
  }[];
  metaDetails: {
    label: string;
    value: string;
  }[];
}

export interface ProjectCaseStudy {
  overview: string;
  role: string;
  timeline: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  architectureHighlights: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year?: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  liveUrl?: string;
  liveUrlLabel?: string;
  repoUrl?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  emptyStateLabel?: string;
  emptyStateNote?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: string;
  current?: boolean;
  responsibilities: string[];
  technologies?: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution?: string;
  duration?: string;
  status: "Ongoing" | "Completed";
  grade?: string;
  details: string;
}

export interface ContactConfig {
  sectionIndex: string;
  sectionLabel: string;
  headline: string;
  headlineEmphasis: string;
  subheadline: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  linkedinUrl: string;
  linkedinHandle: string;
  location: string;
  responseExpectation: string;
}

export interface PortfolioConfig {
  brand: {
    name: string;
    monogram: string;
    role: string;
    tagline: string;
    siteUrl: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
  };
  navigation: NavItem[];
  navCta: NavItem;
  hero: HeroConfig;
  about: AboutConfig;
  projectsSection: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    description: string;
    items: ProjectItem[];
  };
  experienceSection: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    description: string;
    items: ExperienceItem[];
  };
  skillsSection: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    description: string;
    categories: SkillCategory[];
  };
  educationSection: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    description: string;
    items: EducationItem[];
  };
  contact: ContactConfig;
  socials: SocialLink[];
  footer: {
    copyrightHolder: string;
    note: string;
  };
}
