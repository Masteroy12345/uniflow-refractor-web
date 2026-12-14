/**
 * Logique pure de la page Équipe (testée sous `node --test`), sans React ni
 * Appwrite : ordre d'affichage, liens d'un membre, présence d'une photo.
 */

export interface TeamMemberLike {
  $id: string
  slug: string
  name: string
  role: string
  team: string
  subTeam?: string
  bio?: string
  github?: string
  email?: string
  linkedin?: string
  website?: string
  avatarFileId?: string
  displayOrder: number
  stacks?: string
}

export function parseStacks(stacks?: string): string[] {
  if (!stacks || typeof stacks !== 'string') return []
  return stacks
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
}

export interface TeamLink {
  kind: 'github' | 'linkedin' | 'website' | 'email'
  href: string
  label: string
}

/** `displayOrder` croissant ; à égalité, ordre alphabétique pour rester stable d'un rendu à l'autre. */
export function sortTeamMembers<T extends TeamMemberLike>(members: readonly T[]): T[] {
  return [...members].sort((a, b) => (Number(a.displayOrder) || 0) - (Number(b.displayOrder) || 0) || a.name.localeCompare(b.name, 'fr'))
}

export function hasPhoto(member: Pick<TeamMemberLike, 'avatarFileId'>): boolean {
  return typeof member.avatarFileId === 'string' && member.avatarFileId.trim().length > 0
}

export function teamMemberLinks(member: TeamMemberLike): TeamLink[] {
  const links: TeamLink[] = []
  if (member.github) links.push({ kind: 'github', href: `https://github.com/${member.github.replace(/^@/, '')}`, label: 'GitHub' })
  if (member.linkedin) links.push({ kind: 'linkedin', href: member.linkedin, label: 'LinkedIn' })
  if (member.website) links.push({ kind: 'website', href: member.website, label: 'Site web' })
  if (member.email) links.push({ kind: 'email', href: `mailto:${member.email}`, label: 'E-mail' })
  return links
}

/** Texte de la carte : la bio si elle existe, sinon le poste et la sous-équipe. */
export function teamMemberBlurb(member: TeamMemberLike): string {
  const bio = member.bio?.trim()
  if (bio) return bio
  return [member.role, member.subTeam].filter((part) => part && part.trim()).join(' · ')
}

/**
 * Décalage vertical d'une carte pour la grille « en escalier » de la référence
 * visuelle : la colonne centrale descend sur trois colonnes, une carte sur
 * deux sur deux colonnes, aucun décalage sur une colonne.
 */
export function staggerOffsetClass(index: number): string {
  const three = index % 3 === 1 ? 'lg:translate-y-12' : 'lg:translate-y-0'
  const two = index % 2 === 1 ? 'md:translate-y-8' : 'md:translate-y-0'
  return `${two} ${three}`
}

/** Pôles officiels de Kernel Forge (alignés sur https://kernelforge.codes/team). */
export const KERNEL_FORGE_POLES = [
  {
    id: 'Direction & CEO',
    label: 'Direction & CEO',
    description: 'Vision produit, direction technique, architecture et coordination du collectif.',
  },
  {
    id: 'Design, Produit & Marketing',
    label: 'Design, Produit & Marketing',
    description: 'Design UI/UX, identité visuelle, marketing digital et expérience utilisateur.',
  },
  {
    id: 'Développeurs & Produits',
    label: 'Développeurs & Produits',
    description: 'Conception et développement d’applications web, mobiles et full-stack.',
  },
  {
    id: 'Sécurité, Cloud & Infrastructure',
    label: 'Sécurité, Cloud & Infrastructure',
    description: 'Cybersécurité applicative, DevSecOps, systèmes distribués et APIs durcies.',
  },
] as const

/** Roster officiel complet de KERNEL FORGE (12 membres, 4 pôles — source: https://kernelforge.codes/team). */
export const DEFAULT_TEAM_ROSTER = [
  {
    $id: 'ravel',
    slug: 'ravel',
    name: 'Nghomsi Feukouo Ravel',
    github: 'Archlord12345',
    email: 'ravelnghomsi@kernelforge.codes',
    team: 'Direction & CEO',
    subTeam: 'Direction & CEO',
    role: 'Fondateur & CEO · Architecte logiciel',
    badge: 'Direction & CEO',
    accent: 'cyan' as const,
    avatarFileId: '/team/ravel.jpg',
    displayOrder: 0,
    website: 'https://kernelforge.codes/team/ravel',
    linkedin: 'https://www.linkedin.com/in/kernelforge',
    bio: 'Vision produit, architecture full-stack (web, mobile, desktop) & agents IA.',
    stacks: 'Architecture, React, TypeScript, Flutter, .NET, Agents IA, Cloud',
  },
  {
    $id: 'aliya',
    slug: 'aliya',
    name: 'Aliyatou Rachid Oumou Tourab',
    github: 'aliya-nadi',
    email: 'oumou.aliyatou@facsciences-uy1.cm',
    team: 'Design, Produit & Marketing',
    subTeam: 'Design, Produit & Marketing',
    role: 'UI/UX Designer, Marketing & Full-Stack',
    badge: 'Design & Marketing',
    accent: 'purple' as const,
    avatarFileId: '/team/aliya.webp',
    displayOrder: 1,
    website: 'https://kernelforge.codes/team/aliya',
    linkedin: 'https://www.linkedin.com/in/oumou-tourab-aliyatou-rachid-a2b548358',
    bio: 'Design UI/UX, graphisme, marketing & frontend Flutter.',
    stacks: 'UI/UX, Figma, Graphisme, Marketing, Flutter, React',
  },
  {
    $id: 'judith',
    slug: 'judith',
    name: 'Mandeng Judith Oceanne',
    github: 'oceannemj',
    email: 'judithoceanne12@gmail.com',
    team: 'Design, Produit & Marketing',
    subTeam: 'Design, Produit & Marketing',
    role: 'Design, Produit & Développeuse mobile',
    badge: 'Design & Mobile',
    accent: 'emerald' as const,
    avatarFileId: '/team/judith.jpg',
    displayOrder: 2,
    website: 'https://kernelforge.codes/team/judith',
    bio: 'Design produit, interfaces & applications mobiles.',
    stacks: 'Design Produit, UI/UX, Flutter, Dart, Mobile',
  },
  {
    $id: 'william',
    slug: 'william',
    name: 'Meli William',
    github: 'WilliamMeli27',
    email: 'meliwilliam74@gmail.com',
    team: 'Développeurs & Produits',
    subTeam: 'Développeurs & Produits',
    role: 'Développeur mobile & backend',
    badge: 'Mobile & Backend',
    accent: 'amber' as const,
    avatarFileId: '/team/william.jpg',
    displayOrder: 3,
    website: 'https://kernelforge.codes/team/william',
    bio: 'Applications React Native, Java & Dart.',
    stacks: 'React Native, Java, Dart, Backend, APIs',
  },
  {
    $id: 'sandra',
    slug: 'sandra',
    name: 'Febnchak M. Borelle Sandra',
    github: 'FEBNCHAK',
    email: 'sandraborelle0@gmail.com',
    team: 'Développeurs & Produits',
    subTeam: 'Développeurs & Produits',
    role: 'Développeuse full-stack · Mobile & Web',
    badge: 'Mobile & Web',
    accent: 'emerald' as const,
    avatarFileId: '/team/sandra.jpg',
    displayOrder: 4,
    website: 'https://kernelforge.codes/team/sandra',
    bio: 'Applications mobiles & web, de la maquette au déploiement.',
    stacks: 'Flutter, React, Dart, Tailwind CSS, UI/UX',
  },
  {
    $id: 'hassane',
    slug: 'hassane',
    name: 'Hassane Youssouf Oumar',
    github: 'Hawadja',
    email: 'h.hawadja1@gmail.com',
    team: 'Développeurs & Produits',
    subTeam: 'Développeurs & Produits',
    role: 'Développeur full-stack · Backend & Réseaux',
    badge: 'Backend & Réseaux',
    accent: 'rose' as const,
    avatarFileId: '/team/hassane.webp',
    displayOrder: 5,
    website: 'https://kernelforge.codes/team/hassane',
    linkedin: 'https://www.linkedin.com/in/hawadja-yusuf-9a7565406',
    bio: 'APIs NestJS, bases de données, mobile & réseaux.',
    stacks: 'NestJS, Node.js, PostgreSQL, Mobile, Réseaux',
  },
  {
    $id: 'aristide',
    slug: 'aristide',
    name: 'Emctheu Aristide Bienvenu',
    github: 'arispacco',
    team: 'Développeurs & Produits',
    subTeam: 'Développeurs & Produits',
    role: 'Développeur full-stack & mobile · IA & Cloud',
    badge: 'Mobile · IA & Cloud',
    accent: 'blue' as const,
    avatarFileId: '/team/aristide.webp',
    displayOrder: 6,
    website: 'https://kernelforge.codes/team/aristide',
    linkedin: 'https://www.linkedin.com/in/aristide-emctheu-077965390',
    bio: 'Android Kotlin/Compose, Flutter, Node.js & agents IA.',
    stacks: 'Kotlin, Compose, Flutter, Node.js, Agents IA, Cloud',
  },
  {
    $id: 'marcel',
    slug: 'marcel',
    name: 'Tessoh Marcel',
    github: 'TesMarcel',
    email: 'tesmarcel48@gmail.com',
    team: 'Développeurs & Produits',
    subTeam: 'Développeurs & Produits',
    role: 'Développeur web & produits',
    badge: 'Web & Produits',
    accent: 'blue' as const,
    avatarFileId: '/team/marcel.jpg',
    displayOrder: 7,
    website: 'https://kernelforge.codes/team/marcel',
    bio: 'JavaScript/TypeScript, extensions Chrome & projets communautaires.',
    stacks: 'JavaScript, TypeScript, Extensions Chrome, Web',
  },
  {
    $id: 'juvenal',
    slug: 'juvenal',
    name: 'Sineng Kengni Juvenal',
    github: 'SKJUV',
    email: 'sinengjuvenal@gmail.com',
    team: 'Sécurité, Cloud & Infrastructure',
    subTeam: 'Sécurité, Cloud & Infrastructure',
    role: 'Architecte full-stack · Sécurité & IA',
    badge: 'Sécurité & IA',
    accent: 'indigo' as const,
    avatarFileId: '/team/juvenal.jpg',
    displayOrder: 8,
    website: 'https://kernelforge.codes/team/juvenal',
    bio: 'APIs sécurisées, Rust, agents IA (MCP) & cybersécurité.',
    stacks: 'Rust, APIs Sécurisées, Agents IA (MCP), Cybersécurité',
  },
  {
    $id: 'ange',
    slug: 'ange',
    name: 'Mokam Ange Gabrielle',
    github: 'Ange55-star',
    email: 'gabriellemokam9@gmail.com',
    team: 'Sécurité, Cloud & Infrastructure',
    subTeam: 'Sécurité, Cloud & Infrastructure',
    role: 'Développeuse backend · DevSecOps',
    badge: 'Backend & DevSecOps',
    accent: 'cyan' as const,
    avatarFileId: '/team/ange.jpg',
    displayOrder: 9,
    website: 'https://kernelforge.codes/team/ange',
    linkedin: 'https://www.linkedin.com/in/gabrielle-mokam-968389326',
    bio: 'NestJS, Docker, CI/CD & cybersécurité défensive.',
    stacks: 'NestJS, Docker, CI/CD, DevSecOps, Cybersécurité',
  },
  {
    $id: 'pierre',
    slug: 'pierre',
    name: 'Tchinda Fogang Pierre Legrand',
    team: 'Sécurité, Cloud & Infrastructure',
    subTeam: 'Sécurité, Cloud & Infrastructure',
    role: 'Développeur full-stack · Analyste Sécurité',
    badge: 'Full-Stack & OWASP',
    accent: 'amber' as const,
    avatarFileId: '/team/pierre.webp',
    displayOrder: 10,
    website: 'https://kernelforge.codes/team/pierre',
    linkedin: 'https://www.linkedin.com/in/tchinda-fogang-pierre-legrand-869330350',
    bio: 'React/TypeScript, Node.js/Django & sécurité applicative (OWASP).',
    stacks: 'React, TypeScript, Node.js, Django, OWASP',
  },
  {
    $id: 'charles',
    slug: 'charles',
    name: 'Charles Cyrille Kamga Mukam',
    team: 'Sécurité, Cloud & Infrastructure',
    subTeam: 'Sécurité, Cloud & Infrastructure',
    role: 'Développeur Backend & Systèmes · Cybersécurité',
    badge: 'Systèmes & AppSec',
    accent: 'rose' as const,
    avatarFileId: '/team/charles.webp',
    displayOrder: 11,
    website: 'https://kernelforge.codes/team/charles',
    linkedin: 'https://www.linkedin.com/in/charles-kamga-mukam',
    bio: 'Python (FastAPI/Flask), Linux/Sockets C, WebRTC & AppSec.',
    stacks: 'Python, FastAPI, Linux, C Sockets, WebRTC, AppSec',
  },
]
