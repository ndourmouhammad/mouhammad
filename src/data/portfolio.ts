export type Locale = "fr" | "en";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://mouhammad-psi.vercel.app";

export interface FeaturedProject {
  id: string;
  name: string;
  status: string;
  problem: string;
  role: string;
  technologies: string[];
  link: string;
  linkKind: "live" | "repo";
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface OtherProject {
  id: string;
  name: string;
  description?: string;
  technologies: string[];
  link: string;
  linkKind: "live" | "repo";
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    surface?: "light" | "dark";
  };
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  period: string;
  distinction?: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContactLink {
  id: "email" | "phone" | "whatsapp1" | "whatsapp2" | "github" | "linkedin";
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    label: string;
    projects: string;
    experience: string;
    education: string;
    skills: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    switchLangLabel: string;
    switchLangText: string;
    switchLangHref: string;
    themeToDark: string;
    themeToLight: string;
  };
  hero: {
    name: string;
    role: string;
    location: string;
    summary: string;
    ctaProjects: string;
    ctaCv: string;
    portraitAlt: string;
  };
  projects: {
    featuredTitle: string;
    otherTitle: string;
    labels: {
      status: string;
      role: string;
      technologies: string;
      liveSite: string;
      sourceCode: string;
    };
    featured: FeaturedProject[];
    others: OtherProject[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
  };
  education: {
    title: string;
    items: EducationItem[];
  };
  skills: {
    title: string;
    groups: SkillGroup[];
  };
  contact: {
    title: string;
    links: ContactLink[];
  };
  footer: {
    copyright: string;
    location: string;
  };
}

const commonContacts: Record<
  ContactLink["id"],
  Pick<ContactLink, "href" | "value" | "external">
> = {
  email: {
    value: "ndourmouhammad15@gmail.com",
    href: "mailto:ndourmouhammad15@gmail.com",
  },
  phone: {
    value: "+221 78 103 35 01",
    href: "tel:+221781033501",
  },
  whatsapp1: {
    value: "+221 78 103 35 01",
    href: "https://wa.me/221781033501",
    external: true,
  },
  whatsapp2: {
    value: "+221 76 487 74 85",
    href: "https://wa.me/221764877485",
    external: true,
  },
  github: {
    value: "github.com/ndourmouhammad",
    href: "https://github.com/ndourmouhammad",
    external: true,
  },
  linkedin: {
    value: "Mouhammad Ndour",
    href: "https://www.linkedin.com/in/mouhammad-ndour-20aa0120b/",
    external: true,
  },
};

export const portfolioData: Record<Locale, PortfolioContent> = {
  fr: {
    meta: {
      title: "Mouhammad Ndour — Développeur Full-Stack",
      description:
        "Je conçois et déploie des applications web avec Spring Boot, Angular, Next.js et Laravel. Disponible pour un emploi ou des missions freelance.",
    },
    skipToContent: "Aller au contenu principal",
    nav: {
      label: "Navigation principale",
      projects: "Projets",
      experience: "Expériences",
      education: "Formation",
      skills: "Compétences",
      contact: "Contact",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
      switchLangLabel: "Passer le site en anglais",
      switchLangText: "EN",
      switchLangHref: "/en",
      themeToDark: "Activer le thème sombre",
      themeToLight: "Activer le thème clair",
    },
    hero: {
      name: "Mouhammad Ndour",
      role: "Développeur Full-Stack",
      location: "Rufisque (Sénégal)",
      summary:
        "Je conçois et déploie des applications web avec Spring Boot, Angular, Next.js et Laravel. Disponible pour un emploi ou des missions freelance.",
      ctaProjects: "Voir les projets",
      ctaCv: "Télécharger le CV",
      portraitAlt: "Portrait de Mouhammad Ndour",
    },
    projects: {
      featuredTitle: "Projets phares",
      otherTitle: "Autres projets",
      labels: {
        status: "Statut",
        role: "Mon rôle",
        technologies: "Technologies",
        liveSite: "Voir le site",
        sourceCode: "Code source",
      },
      featured: [
        {
          id: "terangaguide",
          name: "TerangaGuide",
          status: "SaaS en production, en équipe",
          problem:
            "Met les voyageurs en relation avec des guides locaux au Sénégal.",
          role: "Choix des technos, analyse, conception, base de données, GitHub, déploiement, paiements PayTech (mode test).",
          technologies: ["PWA", "Next.js", "Supabase", "Resend", "Vercel"],
          link: "https://terangaguide.pro",
          linkKind: "live",
        },
        {
          id: "baol-market",
          name: "Baol Market",
          status: "En production",
          problem:
            "Marketplace de produits vérifiés avec livraison au Sénégal.",
          role: "Développement, déploiement, paiement avec l'API Wave.",
          technologies: ["PWA", "Next.js", "Supabase", "Vercel"],
          link: "https://www.baolmarket.boutique",
          linkKind: "live",
        },
        {
          id: "kolisgo",
          name: "KolisGo",
          status: "Projet de soutenance (démo)",
          problem:
            "Gestion logistique : expéditions, véhicules, chauffeurs, hubs, relais.",
          role: "API Spring Boot, interface Angular, JWT, PayTech (mode test).",
          technologies: [
            "PWA",
            "PostgreSQL",
            "GitHub Actions",
            "SonarCloud",
            "AWS",
            "Vercel",
          ],
          link: "https://kolisgo.vercel.app/accueil",
          linkKind: "live",
        },
      ],
      others: [
        {
          id: "aws-infra",
          name: "Infrastructure cloud AWS",
          description:
            "Infrastructure AWS automatisée : conteneurisation Docker + Docker Compose (Nginx, PostgreSQL), CI/CD GitHub Actions, Watchtower pour déploiements continus.",
          technologies: [
            "AWS EC2",
            "Docker",
            "Docker Compose",
            "GitHub Actions",
            "Watchtower",
            "Linux",
            "Nginx",
            "PostgreSQL",
          ],
          link: "https://github.com/ndourmouhammad/CI-CD-Pipeline-AWS-Cloud-Infrastructure",
          linkKind: "repo",
          image: {
            src: "/images/projects/cicd-aws.webp",
            alt: "Aperçu du projet Infrastructure cloud AWS",
            width: 1200,
            height: 654,
          },
        },
        {
          id: "calculator-backend",
          name: "Calculator Backend",
          description:
            "Service backend pour une calculatrice, exposant des endpoints REST pour gérer les opérations arithmétiques et la logique métier côté serveur.",
          technologies: [
            "Spring Boot",
            "API REST",
            "Docker",
            "Jenkins",
            "SonarQube",
            "Nexus",
            "Git",
            "GitHub",
          ],
          link: "https://github.com/ndourmouhammad/calculator-backend-spring",
          linkKind: "repo",
          image: {
            src: "/images/projects/calculator-backend.webp",
            alt: "Aperçu du projet Calculator Backend",
            width: 1024,
            height: 344,
          },
        },
        {
          id: "mini-systeme-bancaire",
          name: "Mini système bancaire",
          description:
            "Mini système bancaire pédagogique explorant les concepts de comptes, transactions et soldes, avec un focus sur une logique métier propre.",
          technologies: [
            "Java",
            "JavaFX",
            "JPA/Hibernate",
            "PostgreSQL",
            "SceneBuilder",
            "Git",
            "GitHub",
          ],
          link: "https://github.com/ndourmouhammad/mini-systeme-bancaire",
          linkKind: "repo",
          image: {
            src: "/images/projects/mini-systeme-bancaire.webp",
            alt: "Aperçu du projet Mini système bancaire",
            width: 1024,
            height: 346,
          },
        },
        {
          id: "j-chat",
          name: "J-Chat",
          description:
            "Application de chat avec JavaFX, Socket pour messagerie temps réel, authentification utilisateur et UI responsive.",
          technologies: [
            "Java",
            "JavaFX",
            "Hibernate",
            "Socket",
            "CSS",
            "GitHub",
            "PostgreSQL",
          ],
          link: "https://github.com/ndourmouhammad/J-Chat",
          linkKind: "repo",
          image: {
            src: "/images/projects/jchat.webp",
            alt: "Aperçu du projet J-Chat",
            width: 1200,
            height: 654,
          },
        },
        {
          id: "kaay-entreprendre",
          name: "KaayEntreprendre",
          description:
            "Développé en équipe avec Laravel, puis repris par mes soins en Spring Boot. Frontend Angular.",
          technologies: ["Laravel", "Spring Boot", "Angular"],
          link: "https://kaay-entreprendre.vercel.app",
          linkKind: "live",
          image: {
            src: "/images/projects/kaay-entreprendre.webp",
            alt: "Logo de KaayEntreprendre",
            width: 267,
            height: 116,
          },
        },
        {
          id: "gestion-dahira",
          name: "Gestion de dahira",
          description:
            "Application de gestion réalisée avec JEE, Spring MVC et Spring Boot.",
          technologies: ["JEE", "Spring MVC", "Spring Boot"],
          link: "https://github.com/ndourmouhammad/gestion-dahira-spring-boot",
          linkKind: "repo",
        },
      ],
    },
    experience: {
      title: "Expériences",
      items: [
        {
          id: "baobab-connect",
          role: "Développeur Full-Stack freelance",
          company: "Baobab Connect",
          period: "Mars à novembre 2025",
          description:
            "Contribution au site de Baobab Connect, au site de l'école GSM Thienty et au démarrage de Sénégal en Vue. Analyse, UML, API REST Laravel, composants Angular et Vue.js, bases de données, Docker.",
          logo: {
            src: "/images/logos/baobab-connect.svg",
            alt: "Logo Baobab Connect",
            width: 235,
            height: 172,
            surface: "light",
          },
        },
        {
          id: "codesria",
          role: "Stagiaire en intégration web",
          company: "CODESRIA",
          period: "Février à août 2023",
          description:
            "Maintenance et refonte de sites web, contenus WordPress.",
          logo: {
            src: "/images/logos/codesria.webp",
            alt: "Logo CODESRIA",
            width: 283,
            height: 54,
            surface: "dark",
          },
        },
      ],
    },
    education: {
      title: "Formation",
      items: [
        {
          id: "isi",
          degree: "Licence en Génie Logiciel",
          school: "ISI Dakar",
          period: "2026",
          logo: {
            src: "/images/logos/isi.webp",
            alt: "Logo ISI Dakar",
            width: 256,
            height: 152,
          },
        },
        {
          id: "simplon",
          degree: "CPS Développeur Web et Web Mobile",
          school: "Simplon Sénégal",
          period: "2023-2024",
          logo: {
            src: "/images/logos/simplon.webp",
            alt: "Logo Simplon Sénégal",
            width: 256,
            height: 112,
          },
        },
        {
          id: "isep",
          degree: "DISEP Réseaux, sécurité et IoT",
          school: "ISEP de Diamniadio",
          period: "2022",
          distinction: "Mention Bien",
          logo: {
            src: "/images/logos/isep.webp",
            alt: "Logo ISEP de Diamniadio",
            width: 256,
            height: 180,
          },
        },
      ],
    },
    skills: {
      title: "Compétences",
      groups: [
        {
          category: "Backend",
          items: [
            "Java",
            "Spring Boot",
            "JEE",
            "Hibernate",
            "PHP",
            "Laravel",
            "API REST",
            "JWT",
          ],
        },
        {
          category: "Frontend",
          items: [
            "Angular",
            "Next.js",
            "Vue.js",
            "Tailwind CSS",
            "Bootstrap",
            "PWA",
          ],
        },
        {
          category: "Données",
          items: ["PostgreSQL", "MySQL", "Supabase"],
        },
        {
          category: "DevOps",
          items: [
            "Docker",
            "Docker Compose",
            "GitHub Actions",
            "Jenkins",
            "SonarQube",
            "SonarCloud",
            "Nexus",
            "AWS",
            "Linux",
            "Nginx",
          ],
        },
        {
          category: "Conception",
          items: ["UML", "Figma"],
        },
      ],
    },
    contact: {
      title: "Contact",
      links: [
        { id: "email", label: "E-mail", ...commonContacts.email },
        { id: "phone", label: "Téléphone", ...commonContacts.phone },
        { id: "whatsapp1", label: "WhatsApp 1", ...commonContacts.whatsapp1 },
        { id: "whatsapp2", label: "WhatsApp 2", ...commonContacts.whatsapp2 },
        { id: "github", label: "GitHub", ...commonContacts.github },
        { id: "linkedin", label: "LinkedIn", ...commonContacts.linkedin },
      ],
    },
    footer: {
      copyright: "Mouhammad Ndour",
      location: "Rufisque (Sénégal)",
    },
  },
  en: {
    meta: {
      title: "Mouhammad Ndour — Full-Stack Developer",
      description:
        "I design and deploy web applications with Spring Boot, Angular, Next.js and Laravel. Available for a full-time role or freelance work.",
    },
    skipToContent: "Skip to main content",
    nav: {
      label: "Main navigation",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      switchLangLabel: "Switch site to French",
      switchLangText: "FR",
      switchLangHref: "/",
      themeToDark: "Enable dark theme",
      themeToLight: "Enable light theme",
    },
    hero: {
      name: "Mouhammad Ndour",
      role: "Full-Stack Developer",
      location: "Rufisque (Senegal)",
      summary:
        "I design and deploy web applications with Spring Boot, Angular, Next.js and Laravel. Available for a full-time role or freelance work.",
      ctaProjects: "View projects",
      ctaCv: "Download CV",
      portraitAlt: "Portrait of Mouhammad Ndour",
    },
    projects: {
      featuredTitle: "Featured Projects",
      otherTitle: "Other Projects",
      labels: {
        status: "Status",
        role: "My role",
        technologies: "Technologies",
        liveSite: "Live site",
        sourceCode: "Source code",
      },
      featured: [
        {
          id: "terangaguide",
          name: "TerangaGuide",
          status: "SaaS in production, team project",
          problem: "Connects travelers with local guides in Senegal.",
          role: "Tech stack selection, analysis, design, database, GitHub, deployment, PayTech payments (test mode).",
          technologies: ["PWA", "Next.js", "Supabase", "Resend", "Vercel"],
          link: "https://terangaguide.pro",
          linkKind: "live",
        },
        {
          id: "baol-market",
          name: "Baol Market",
          status: "In production",
          problem:
            "Marketplace for verified products with delivery in Senegal.",
          role: "Development, deployment, payment integration with the Wave API.",
          technologies: ["PWA", "Next.js", "Supabase", "Vercel"],
          link: "https://www.baolmarket.boutique",
          linkKind: "live",
        },
        {
          id: "kolisgo",
          name: "KolisGo",
          status: "Capstone project (demo)",
          problem:
            "Logistics management: shipments, vehicles, drivers, hubs, relay points.",
          role: "Spring Boot API, Angular frontend, JWT, PayTech (test mode).",
          technologies: [
            "PWA",
            "PostgreSQL",
            "GitHub Actions",
            "SonarCloud",
            "AWS",
            "Vercel",
          ],
          link: "https://kolisgo.vercel.app/accueil",
          linkKind: "live",
        },
      ],
      others: [
        {
          id: "aws-infra",
          name: "AWS Cloud Infrastructure",
          description:
            "Automated AWS infrastructure: Docker containerization + Docker Compose (Nginx, PostgreSQL), CI/CD with GitHub Actions, Watchtower for continuous deployments.",
          technologies: [
            "AWS EC2",
            "Docker",
            "Docker Compose",
            "GitHub Actions",
            "Watchtower",
            "Linux",
            "Nginx",
            "PostgreSQL",
          ],
          link: "https://github.com/ndourmouhammad/CI-CD-Pipeline-AWS-Cloud-Infrastructure",
          linkKind: "repo",
          image: {
            src: "/images/projects/cicd-aws.webp",
            alt: "Preview of AWS Cloud Infrastructure project",
            width: 1200,
            height: 654,
          },
        },
        {
          id: "calculator-backend",
          name: "Calculator Backend",
          description:
            "Backend service for a calculator application, exposing REST endpoints to handle arithmetic operations and business logic on the server side.",
          technologies: [
            "Spring Boot",
            "REST API",
            "Docker",
            "Jenkins",
            "SonarQube",
            "Nexus",
            "Git",
            "GitHub",
          ],
          link: "https://github.com/ndourmouhammad/calculator-backend-spring",
          linkKind: "repo",
          image: {
            src: "/images/projects/calculator-backend.webp",
            alt: "Preview of Calculator Backend project",
            width: 1024,
            height: 344,
          },
        },
        {
          id: "mini-systeme-bancaire",
          name: "Mini Banking System",
          description:
            "Educational mini banking system exploring core banking concepts like accounts, transactions and balances, with a focus on clean domain logic.",
          technologies: [
            "Java",
            "JavaFX",
            "JPA/Hibernate",
            "PostgreSQL",
            "SceneBuilder",
            "Git",
            "GitHub",
          ],
          link: "https://github.com/ndourmouhammad/mini-systeme-bancaire",
          linkKind: "repo",
          image: {
            src: "/images/projects/mini-systeme-bancaire.webp",
            alt: "Preview of Mini Banking System project",
            width: 1024,
            height: 346,
          },
        },
        {
          id: "j-chat",
          name: "J-Chat",
          description:
            "Chat application with JavaFX, Socket for real-time messaging, user authentication, and responsive UI.",
          technologies: [
            "Java",
            "JavaFX",
            "Hibernate",
            "Socket",
            "CSS",
            "GitHub",
            "PostgreSQL",
          ],
          link: "https://github.com/ndourmouhammad/J-Chat",
          linkKind: "repo",
          image: {
            src: "/images/projects/jchat.webp",
            alt: "Preview of J-Chat project",
            width: 1200,
            height: 654,
          },
        },
        {
          id: "kaay-entreprendre",
          name: "KaayEntreprendre",
          description:
            "Built as a team with Laravel. I later rebuilt it with Spring Boot. Angular frontend.",
          technologies: ["Laravel", "Spring Boot", "Angular"],
          link: "https://kaay-entreprendre.vercel.app",
          linkKind: "live",
          image: {
            src: "/images/projects/kaay-entreprendre.webp",
            alt: "KaayEntreprendre logo",
            width: 267,
            height: 116,
          },
        },
        {
          id: "gestion-dahira",
          name: "Dahira Management",
          description:
            "Management application built with JEE, Spring MVC and Spring Boot.",
          technologies: ["JEE", "Spring MVC", "Spring Boot"],
          link: "https://github.com/ndourmouhammad/gestion-dahira-spring-boot",
          linkKind: "repo",
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          id: "baobab-connect",
          role: "Freelance Full-Stack Developer",
          company: "Baobab Connect",
          period: "March to November 2025",
          description:
            "Contributed to the Baobab Connect website, the GSM Thienty school website, and the initial setup of Sénégal en Vue. Analysis, UML, Laravel REST API, Angular and Vue.js components, databases, Docker.",
          logo: {
            src: "/images/logos/baobab-connect.svg",
            alt: "Baobab Connect logo",
            width: 235,
            height: 172,
            surface: "light",
          },
        },
        {
          id: "codesria",
          role: "Web Integration Intern",
          company: "CODESRIA",
          period: "February to August 2023",
          description:
            "Website maintenance and redesign, WordPress content management.",
          logo: {
            src: "/images/logos/codesria.webp",
            alt: "CODESRIA logo",
            width: 283,
            height: 54,
            surface: "dark",
          },
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          id: "isi",
          degree: "Bachelor's Degree in Software Engineering",
          school: "ISI Dakar",
          period: "2026",
          logo: {
            src: "/images/logos/isi.webp",
            alt: "ISI Dakar logo",
            width: 256,
            height: 152,
          },
        },
        {
          id: "simplon",
          degree: "CPS Web and Mobile Web Developer",
          school: "Simplon Sénégal",
          period: "2023-2024",
          logo: {
            src: "/images/logos/simplon.webp",
            alt: "Simplon Sénégal logo",
            width: 256,
            height: 112,
          },
        },
        {
          id: "isep",
          degree: "DISEP Networks, Security and IoT",
          school: "ISEP de Diamniadio",
          period: "2022",
          distinction: "Honors (Mention Bien)",
          logo: {
            src: "/images/logos/isep.webp",
            alt: "ISEP de Diamniadio logo",
            width: 256,
            height: 180,
          },
        },
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        {
          category: "Backend",
          items: [
            "Java",
            "Spring Boot",
            "JEE",
            "Hibernate",
            "PHP",
            "Laravel",
            "REST API",
            "JWT",
          ],
        },
        {
          category: "Frontend",
          items: [
            "Angular",
            "Next.js",
            "Vue.js",
            "Tailwind CSS",
            "Bootstrap",
            "PWA",
          ],
        },
        {
          category: "Data",
          items: ["PostgreSQL", "MySQL", "Supabase"],
        },
        {
          category: "DevOps",
          items: [
            "Docker",
            "Docker Compose",
            "GitHub Actions",
            "Jenkins",
            "SonarQube",
            "SonarCloud",
            "Nexus",
            "AWS",
            "Linux",
            "Nginx",
          ],
        },
        {
          category: "Design",
          items: ["UML", "Figma"],
        },
      ],
    },
    contact: {
      title: "Contact",
      links: [
        { id: "email", label: "Email", ...commonContacts.email },
        { id: "phone", label: "Phone", ...commonContacts.phone },
        { id: "whatsapp1", label: "WhatsApp 1", ...commonContacts.whatsapp1 },
        { id: "whatsapp2", label: "WhatsApp 2", ...commonContacts.whatsapp2 },
        { id: "github", label: "GitHub", ...commonContacts.github },
        { id: "linkedin", label: "LinkedIn", ...commonContacts.linkedin },
      ],
    },
    footer: {
      copyright: "Mouhammad Ndour",
      location: "Rufisque (Senegal)",
    },
  },
};
