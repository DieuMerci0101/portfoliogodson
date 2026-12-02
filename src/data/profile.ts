export const profile = {
  firstName: 'Godson',
  lastName: 'PATAM',
  fullName: 'Esso-wazam Godson PATAM',
  role: 'Développeur Full-Stack',
  tagline:
    "Je conçois des sites web et applications mobiles rapides, soignés et pensés pour l'utilisateur",
  bio: "Passionné par la technologie, je suis développeur Full-Stack basé à Lomé, Togo. Je maîtrise le développement d'applications web et mobiles, l'automatisation par agents IA et les solutions de vision par ordinateur. Je livre des projets robustes, scalables et bien documentés, du développement au déploiement en production",
  location: 'Lomé, Togo',
  email: 'patgodson01@gmail.com',
  phone: '+228 70 11 89 93',
  phoneRaw: '+22870118993',
  whatsappMessage:
    "Bonjour Godson, je vous contacte depuis votre portfolio. J'aimerais discuter de mon projet.",
}

export const techStack = [
  'HTML',
  'CSS',
  'JavaScript (ES6+)',
  'React.js',
  'Next.js',
  'Angular',
  'Node.js',
  'NestJS',
  'Python',
  'FastAPI',
  'Java',
  'Spring Boot',
  'PostgreSQL',
  'MySQL',
  'SQL Server',
  'SQLAlchemy',
  'Supabase',
  'Firebase',
  'Docker',
  'Vercel',
  'Netlify',
  'Git/GitHub',
  'JWT',
  'Tests unitaires',
] as const

export const skills = [
  { label: 'Développement Web (React / Next.js / Node.js)', value: 95 },
  { label: 'Développement Mobile (React Native / Expo)', value: 70 },
  { label: 'Agents IA & Automatisation', value: 75 },
  { label: 'DevOps / Gestion serveurs Linux', value: 85 },
] as const

export const socials = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/esso-wazam-godson-patam-a93326388?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    handle: 'Esso-wazam Godson PATAM',
    color: '#0A66C2',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/DieuMerci0101',
    handle: '@DieuMerci0101',
    color: '#161513',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@godsonpatam?si=028CzAGZD68_BPMD',
    handle: '@godsonpatam',
    color: '#FF0000',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/18cdHw99pG/?mibextid=wwXIfr',
    handle: '@Godson Patam',
    color: '#1877F2',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/godson_casch?utm_source=qr',
    handle: '@godson_casch',
    color: '#E4405F',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@test.unitaire?_r=1&_t=ZS-9Bt7CHRC55C',
    handle: '@test.unitaire',
    color: '#161513',
  },
] as const

export const navLinks = [
  { label: 'À propos', href: '#apropos' },
  { label: 'Projets', href: '#projets' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export type ProjectCategory = 'Full-stack' | 'Front-end'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  description: string
  tags: string[]
  image: string
  href: string
  year: string
}

export const projects: Project[] = [
  {
    id: 'togo-truck-connect',
    title: 'Togo Truck Connect',
    category: 'Full-stack',
    description:
      'Plateforme de mise en relation entre transporteurs et clients, pensée pour simplifier la logistique au Togo',
    tags: ['React', 'NestJS', 'PostgreSQL', 'API REST'],
    image: '/projects/togo-truck-connect.jpg',
    href: 'https://frontend-truck-zone-togo.vercel.app/',
    year: '2026',
  },
  {
    id: 'eventia',
    title: 'Eventia',
    category: 'Full-stack',
    description:
      "Plateforme événementielle complète : billetterie, paiements et contrôle d'accès par QR code",
    tags: ['React', 'NestJS', 'PostgreSQL', 'QR Code'],
    image: '/projects/eventia.jpg',
    href: 'https://eventia-beige.vercel.app',
    year: '2026',
  },
  {
    id: 'locomo',
    title: 'LocoMo',
    category: 'Full-stack',
    description:
      'Application de rééducation à domicile : coach IA vocal, détection de mouvement et suivi de progression',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MediaPipe Pose', 'PWA'],
    image: '/projects/locomo.jpg',
    href: 'https://locomo-app.vercel.app/',
    year: '2025',
  },
  {
    id: 'portfolio',
    title: 'Portfolio personnel',
    category: 'Front-end',
    description:
      'Portfolio sobre et rapide pour présenter mon profil, mes projets et mes services',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/portfolio-godson.jpg',
    href: 'https://portfoliogodson-jhsv.vercel.app/',
    year: '2025',
  },
  {
    id: 'gestion-projet',
    title: 'Gestion de projets & tâches',
    category: 'Full-stack',
    description:
      'Application web de pilotage de projets et de tâches, avec une interface claire et une API performante',
    tags: ['React', 'FastAPI', 'Python', 'API REST'],
    image: '/projects/gestion-projet.jpg',
    href: 'https://frontend-gestion-projet.vercel.app/',
    year: '2025',
  },
  {
    id: 'gestion-produit',
    title: 'Gestion de produits',
    category: 'Full-stack',
    description:
      'Interface d’administration et API pour gérer un catalogue produits de bout en bout',
    tags: ['React', 'API REST', 'CRUD'],
    image: '/projects/gestion-produit.jpg',
    href: 'https://frontend-produit.vercel.app/',
    year: '2025',
  },
]

export type TimelineEntry = {
  date: string
  title: string
  company: string
  description: string
}

export const experiences: TimelineEntry[] = [
  {
    date: 'Juin – Septembre 2026',
    title: 'Développeur Full-Stack',
    company: 'Numerum Dev Center, Adidogomé — Lomé',
    description:
      "Développement de Togo Truck Connect, plateforme de mise en relation entre transporteurs et clients, et d'Eventia, plateforme événementielle avec billetterie, paiements et contrôle d'accès par QR code",
  },
  {
    date: 'Juin 2025 – Août 2025',
    title: 'Développeur Full-Stack',
    company: 'KofCorporation, Agoè Minamadou — Lomé',
    description:
      "Conception de LocoMo, plateforme de rééducation intelligente, et d'applications web de gestion de projets, de tâches et de produits, ainsi que de mon portfolio personnel",
  },
]

export const education: TimelineEntry[] = [
  {
    date: '2023 – 2026',
    title: 'Licence en Génie Logiciel',
    company: 'Institut Polytechnique Defitech — Lomé, Togo',
    description:
      "Formation en génie logiciel couvrant l'algorithmique, les bases de données, les réseaux et le développement d'applications web et mobiles",
  },
  {
    date: 'Décembre 2025',
    title: 'Attestation de participant',
    company: 'Compassion International Togo, CFDEPT — Adakapké (Kpélé)',
    description:
      'Formation intensive de 7 jours axée sur le leadership, la discipline personnelle, le travail en équipe, la solidarité et la résilience',
  },
  {
    date: 'Novembre 2025',
    title: 'Certifications Coursera',
    company: 'Coursera, en ligne',
    description: 'Gestion de projet, cloud computing et cybersécurité',
  },
]

export const services = [
  {
    title: 'Sites & applications web',
    description:
      'Des sites et applications sur mesure, du premier écran à la mise en production',
    icon: 'code',
  },
  {
    title: 'API & back-end',
    description:
      'Des API solides et des bases de données bien pensées pour faire tourner votre produit',
    icon: 'server',
  },
  {
    title: 'Design & contenus',
    description:
      'Des interfaces claires, des identités visuelles et des contenus qui donnent envie',
    icon: 'palette',
  },
  {
    title: 'Maintenance & suivi',
    description:
      'Un produit qui reste rapide, fiable et à jour, même après la mise en ligne',
    icon: 'wrench',
  },
] as const
