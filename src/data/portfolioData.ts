import type { TechIconKey } from '../components/TechIcons';

export type Language = 'fr' | 'en';

export type ProjectCategory = 'All' | 'Front-End UI' | 'Full Stack' | 'Web App';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  stack: string[];
  liveUrl: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  challenge: Record<Language, string>;
  solution: Record<Language, string>;
  highlights: Record<Language, Array<{ label: string; value: string }>>;
  deliverables: Record<Language, string[]>;
  role: Record<Language, string>;
}

export interface ProfileConfig {
  fullName: string;
  studioBrand: string;
  roleTitle: Record<Language, string>;
  location: string;
  availability: Record<Language, string>;
  headline: Record<Language, string>;
  intro: Record<Language, string>;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  cvPdfUrl: string;
}

export const PROFILE_DATA: ProfileConfig = {
  fullName: 'Aymane El Abid-Ejjemmani',
  studioBrand: 'Aymane.dev',
  roleTitle: {
    fr: 'Développeur Web Full Stack & Front-End',
    en: 'Full Stack & Front-End Web Developer',
  },
  location: 'Casablanca, Maroc',
  availability: {
    fr: 'Disponible pour un stage PFE en développement web (2026)',
    en: 'Available for a final-year Web Development internship (PFE 2026)',
  },
  headline: {
    fr: 'PORTFOLIO',
    en: 'PORTFOLIO',
  },
  intro: {
    fr: 'Étudiant en deuxième année de Développement Digital, option Web Full Stack à l’ISTA Roches Noires, je recherche un stage de fin d’études (PFE). Je possède des connaissances en HTML, CSS, JavaScript, React, PHP et Laravel. Autonome et organisé, je souhaite développer mes compétences à travers des projets concrets.',
    en: 'Second-year Digital Development student specializing in Full Stack Web at ISTA Roches Noires, seeking a final-year internship (PFE). Skilled in HTML, CSS, JavaScript, React, PHP, and Laravel. Self-driven and organized, I aim to sharpen my engineering skills through real-world projects.',
  },
  email: 'aymanejemani@gmail.com',
  phone: '06 95 28 33 35',
  githubUrl: 'https://github.com/ayman-EJM',
  githubHandle: 'github.com/ayman-EJM',
  cvPdfUrl: '/assets/aistudio/CV_Aymane_Jemani_Canva.pptx_4abd16e1.pdf',
};

export const PORTFOLIO_METRICS: Record<
  Language,
  Array<{ value: string; label: string; context: string }>
> = {
  fr: [
    { value: '03', label: 'Projets Web Déployés', context: 'Stayora · LifeOS · MotoElite' },
    { value: 'React.js', label: 'Cœur Front-End', context: 'HTML5 · CSS3 · JavaScript ES6+' },
    { value: 'Laravel', label: 'Back-End & Données', context: 'PHP · MySQL · Architecture SQL' },
    { value: 'PFE 2026', label: 'Objectif Actuel', context: 'Stage Développement Web' },
  ],
  en: [
    { value: '03', label: 'Live Deployed Projects', context: 'Stayora · LifeOS · MotoElite' },
    { value: 'React.js', label: 'Front-End Core', context: 'HTML5 · CSS3 · JavaScript ES6+' },
    { value: 'Laravel', label: 'Back-End & Data', context: 'PHP · MySQL · SQL Schema' },
    { value: 'PFE 2026', label: 'Current Availability', context: 'Web Development Internship' },
  ],
};

export const TECH_TOOLKIT: Array<{
  icon: TechIconKey;
  name: string;
  role: Record<Language, string>;
}> = [
  { icon: 'html5', name: 'HTML5', role: { fr: 'Structure Sémantique', en: 'Semantic Markup' } },
  { icon: 'css3', name: 'CSS3', role: { fr: 'Layout & Responsive', en: 'Layout & Responsive' } },
  { icon: 'javascript', name: 'JavaScript', role: { fr: 'Logique ES6+ & DOM', en: 'ES6+ & Interactivity' } },
  { icon: 'react', name: 'React.js', role: { fr: 'Interfaces Réactives', en: 'Component UI' } },
  { icon: 'php', name: 'PHP', role: { fr: 'Logique Serveur', en: 'Server-Side Logic' } },
  { icon: 'laravel', name: 'Laravel', role: { fr: 'Architecture MVC & API', en: 'MVC & REST APIs' } },
  { icon: 'mysql', name: 'MySQL / SQL', role: { fr: 'Bases Relationnelles', en: 'Relational Databases' } },
  { icon: 'git', name: 'Git & GitHub', role: { fr: 'Versioning & Workflow', en: 'Version Control' } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stayora',
    title: 'Stayora',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    stack: ['React.js', 'CSS3', 'PHP', 'Laravel', 'MySQL'],
    liveUrl: 'https://stayora-git-stayora-mouse-parallax-ayman-dev3.vercel.app/',
    image: '/assets/aistudio/image_813747ab.png',
    imageAlt: 'Interface web de Stayora présentant la réservation de séjours et hôtels au Maroc',
    role: {
      fr: 'Concepteur & Développeur Full Stack',
      en: 'Full Stack Designer & Developer',
    },
    subtitle: {
      fr: "Plateforme de réservation d'hôtels et de séjours au Maroc",
      en: 'Hotel and curated stay booking platform across Morocco',
    },
    summary: {
      fr: "Conception et développement d'une plateforme web permettant de découvrir des établissements hôteliers à travers 12 villes du Maroc, consulter les chambres et comparer les offres disponibles.",
      en: 'Design and development of a hotel booking web platform allowing travelers to browse properties across 12 Moroccan cities, inspect room details, and explore availability.',
    },
    challenge: {
      fr: "Offrir une expérience de recherche multicritère fluide (ville, dates d'arrivée et de départ, nombre de chambres et voyageurs) tout en valorisant l'identité architecturale des établissements.",
      en: 'Deliver a frictionless multi-criteria search experience (destination, check-in/out dates, rooms, guests) while preserving a refined editorial hospitality presentation.',
    },
    solution: {
      fr: "Réalisation d'un hero plein écran avec effet parallax à la souris, barre de recherche interactive intégrée, composants front-end modulaires et gestion relationnelle sous Laravel et MySQL.",
      en: 'Built a full-bleed editorial hero with mouse parallax motion, an integrated booking search bar, modular front-end components, and relational property data modeling.',
    },
    highlights: {
      fr: [
        { label: 'Couverture', value: '12 Villes · Maroc' },
        { label: 'Recherche', value: 'Dates & Voyageurs' },
        { label: 'Architecture', value: 'React + Laravel' },
      ],
      en: [
        { label: 'Coverage', value: '12 Cities · Morocco' },
        { label: 'Search Flow', value: 'Dates & Guest Picker' },
        { label: 'Architecture', value: 'React + Laravel' },
      ],
    },
    deliverables: {
      fr: ['Interface Éditoriale', 'Barre de Réservation', 'Mouse Parallax', 'Responsive Desktop/Mobile'],
      en: ['Editorial UI', 'Booking Search Bar', 'Mouse Parallax', 'Responsive Layout'],
    },
  },
  {
    id: 'lifeos',
    title: 'LifeOS',
    category: 'Web App',
    year: '2026',
    stack: ['React.js', 'JavaScript', 'CSS3', 'State Management'],
    liveUrl: 'https://lifeos-black-kappa.vercel.app/',
    image: '/assets/aistudio/image_849e8279.png',
    imageAlt: 'Tableau de bord LifeOS affichant les tâches, habitudes, objectifs et suivi quotidien',
    role: {
      fr: 'Développeur Front-End & Architecture UI',
      en: 'Front-End Developer & UI Architect',
    },
    subtitle: {
      fr: 'Application web de gestion personnelle : tâches, habitudes, objectifs et budget',
      en: 'Personal operating system web app for tasks, habits, goals, and finance',
    },
    summary: {
      fr: "Développement d'un espace de productivité complet regroupant la planification de tâches, le suivi quotidien des habitudes, la progression des objectifs et la gestion budgétaire.",
      en: 'Built a unified personal productivity workspace combining daily task planning, habit tracking, goal milestones, mood check-ins, and personal finance management.',
    },
    challenge: {
      fr: "Rassembler plusieurs modules métier (tableau de bord, calendrier hebdomadaire, habitudes, finances, mode focus) dans une interface sombre lisible et sans surcharge cognitive.",
      en: 'Consolidate multiple productivity workflows (dashboard, weekly planner, habits, finance, focus mode) into a calm dark-mode workspace without visual clutter.',
    },
    solution: {
      fr: "Mise en place d'une navigation latérale structurée, de cartes de synthèse en temps réel (rythme sur 7 jours, échéances, check-in énergie/humeur) et d'une recherche rapide par raccourci clavier.",
      en: 'Engineered a structured sidebar workspace, real-time summary cards (7-day completion rhythm, upcoming deadlines, energy/mood sliders), and keyboard-first quick search.',
    },
    highlights: {
      fr: [
        { label: 'Modules', value: 'Tâches · Habitudes · Budget' },
        { label: 'Suivi', value: 'Rythme 7 Jours' },
        { label: 'Ergonomie', value: 'Dark UI & Raccourcis' },
      ],
      en: [
        { label: 'Modules', value: 'Tasks · Habits · Finance' },
        { label: 'Tracking', value: '7-Day Rhythm' },
        { label: 'UX', value: 'Dark UI & Shortcuts' },
      ],
    },
    deliverables: {
      fr: ['Dashboard Modulaire', 'Suivi Habitudes & Budget', 'Navigation Clavier', 'Design Dark Mode'],
      en: ['Modular Dashboard', 'Habit & Budget Tracker', 'Keyboard Navigation', 'Dark Mode UI'],
    },
  },
  {
    id: 'motoelite',
    title: 'MotoElite',
    category: 'Front-End UI',
    year: '2025',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    liveUrl: 'https://velocity-bikes-jade.vercel.app/',
    image: '/assets/aistudio/image_b061c34e.png',
    imageAlt: 'Interface web du catalogue interactif de motos MotoElite sur fond sombre',
    role: {
      fr: 'Développeur Front-End',
      en: 'Front-End Developer',
    },
    subtitle: {
      fr: 'Catalogue web interactif de motos sportives et offres promotionnelles',
      en: 'Interactive motorcycle catalog and promotional showcase interface',
    },
    summary: {
      fr: "Développement d'un catalogue web interactif permettant aux passionnés d'explorer différents modèles de motos, comparer leurs fiches techniques et consulter les offres du moment.",
      en: 'Developed an interactive motorcycle showroom allowing riders to browse sportbike models, inspect technical specifications, and explore special dealer offers.',
    },
    challenge: {
      fr: "Créer une vitrine à fort impact visuel qui mette en scène les modèles tout en gardant un accès rapide aux catégories, aux caractéristiques techniques et aux garanties.",
      en: 'Craft a high-impact visual showcase for performance motorcycles while maintaining fast access to model filtering, specs, and warranty assurances.',
    },
    solution: {
      fr: "Intégration d'une mise en page responsive à contraste élevé, navigation claire par sections (Shop, Offers, About, Contact), fiches détaillées interactives et hiérarchie d'appels à l'action contrastés.",
      en: 'Implemented a high-contrast responsive layout with clear section navigation (Shop, Offers, About, Contact), interactive model cards, and focused conversion actions.',
    },
    highlights: {
      fr: [
        { label: 'Interface', value: 'Catalogue Interactif' },
        { label: 'Compatibilité', value: '100% Responsive' },
        { label: 'Fiches', value: 'Specs & Offres Live' },
      ],
      en: [
        { label: 'Interface', value: 'Interactive Catalog' },
        { label: 'Compatibility', value: '100% Responsive' },
        { label: 'Catalog', value: 'Specs & Live Offers' },
      ],
    },
    deliverables: {
      fr: ['Intégration HTML5/CSS3', 'Filtrage JavaScript', 'Fiches Techniques', 'Design Sombre Contrasté'],
      en: ['HTML5/CSS3 Integration', 'JavaScript Filtering', 'Spec Views', 'High-Contrast UI'],
    },
  },
];

export const TECHNICAL_STACK: Record<
  Language,
  Array<{
    index: string;
    title: string;
    description: string;
    items: string[];
  }>
> = {
  fr: [
    {
      index: '01',
      title: 'Développement Front-End',
      description:
        'Intégration fidèle de maquettes, architecture par composants réactifs et interfaces responsives accessibles sur tous les écrans.',
      items: ['HTML5 & Sémantique Web', 'CSS3 · Flexbox · Grid · Responsive', 'JavaScript Moderne (ES6+)', 'React.js & Composants UI'],
    },
    {
      index: '02',
      title: 'Back-End & Bases de Données',
      description:
        'Structuration de données relationnelles et logique serveur pour alimenter des applications web complètes et fiables.',
      items: ['PHP Orienté Objet', 'Framework Laravel', 'Modélisation MySQL', 'Requêtes & Architecture SQL'],
    },
    {
      index: '03',
      title: 'Outils & Méthode de Travail',
      description:
        'Gestion de versions rigoureuse, collaboration fluide en équipe technique et sens aigu de l’organisation projet.',
      items: ['Git & Gestion de Branches', 'Collaboration GitHub', 'Autonomie & Rigueur', 'Esprit d’équipe & Adaptation'],
    },
  ],
  en: [
    {
      index: '01',
      title: 'Front-End Engineering',
      description:
        'Faithful maquette-to-code integration, reactive component architecture, and responsive interfaces across desktop and mobile.',
      items: ['Semantic HTML5', 'CSS3 · Flexbox · Grid · Responsive', 'Modern JavaScript (ES6+)', 'React.js Component Architecture'],
    },
    {
      index: '02',
      title: 'Back-End & Databases',
      description:
        'Structured relational data modeling and server-side business logic to power complete full-stack web applications.',
      items: ['Object-Oriented PHP', 'Laravel Framework', 'MySQL Database Design', 'SQL Query Optimization'],
    },
    {
      index: '03',
      title: 'Workflow & Collaboration',
      description:
        'Disciplined version control, clean team collaboration, and strong organizational ownership on technical deliverables.',
      items: ['Git Version Control', 'GitHub Workflows', 'Autonomy & Reliability', 'Teamwork & Adaptability'],
    },
  ],
};

export const EDUCATION_AND_PROFILE: Record<
  Language,
  {
    education: Array<{ period: string; title: string; institution: string; detail: string }>;
    languages: Array<{ name: string; level: string }>;
    softSkills: string[];
    interests: string[];
  }
> = {
  fr: {
    education: [
      {
        period: '2025 – 2026 (en cours)',
        title: 'Technicien Spécialisé – Développement Digital',
        institution: 'Option Web Full Stack · ISTA Roches Noires, Casablanca',
        detail:
          '2ème année de spécialisation couvrant le développement Front-End (React.js), le Back-End (PHP / Laravel), la gestion de bases de données MySQL et la réalisation de projets web concrets.',
      },
      {
        period: '2024 – 2025',
        title: 'Baccalauréat en Sciences Physiques',
        institution: 'Casablanca, Maroc',
        detail:
          'Formation scientifique rigoureuse ayant renforcé les capacités d’analyse logique, de résolution de problèmes et de structuration mathématique.',
      },
    ],
    languages: [
      { name: 'Arabe', level: 'Langue maternelle' },
      { name: 'Anglais', level: 'Intermédiaire' },
      { name: 'Français', level: 'Débutant' },
    ],
    softSkills: [
      'Sens de l’organisation',
      'Esprit d’équipe',
      'Capacité d’adaptation',
      'Sens des responsabilités',
    ],
    interests: ['Développement web', 'Technologie', 'Football', 'Jeux vidéo'],
  },
  en: {
    education: [
      {
        period: '2025 – 2026 (Ongoing)',
        title: 'Specialized Technician – Digital Development',
        institution: 'Full Stack Web Track · ISTA Roches Noires, Casablanca',
        detail:
          'Second-year specialization focused on Front-End development (React.js), Back-End engineering (PHP / Laravel), MySQL database architecture, and practical web applications.',
      },
      {
        period: '2024 – 2025',
        title: 'Baccalaureate in Physical Sciences',
        institution: 'Casablanca, Morocco',
        detail:
          'Scientific track strengthening analytical reasoning, structured problem-solving, and mathematical rigor.',
      },
    ],
    languages: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Intermediate' },
      { name: 'French', level: 'Beginner' },
    ],
    softSkills: ['Organization', 'Team Spirit', 'Adaptability', 'Accountability'],
    interests: ['Web Development', 'Technology', 'Football', 'Video Games'],
  },
};
