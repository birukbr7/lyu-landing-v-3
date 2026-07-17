/**
 * Sample handle data for the interactive demos.
 * All people, companies, and metrics here are illustrative product content.
 * The accent/surface colors are per-handle USER themes (product content),
 * deliberately distinct from the site's own amber-only chrome.
 */

export type HandleId = 'art' | 'code' | 'company'

export interface ProjectItem {
  title: string
  tag: string
  /** picsum.photos seed for a stable placeholder image */
  seed: string
}

export interface ResumeEntry {
  org: string
  role: string
  span: string
  note: string
}

export interface HandleProfile {
  id: HandleId
  handle: string
  name: string
  role: string
  location: string
  visibility: 'Public' | 'Company only'
  tagline: string
  skills: string[]
  /** In-demo user theme */
  accent: string
  surface: string
  onAccent: string
  siteTemplate: string
  projects: ProjectItem[]
  resume: ResumeEntry[]
}

export const handleProfiles: HandleProfile[] = [
  {
    id: 'art',
    handle: '@birukart',
    name: 'Biruk Tadesse',
    role: 'Illustrator & brand designer',
    location: 'Addis Ababa, Ethiopia',
    visibility: 'Public',
    tagline: 'Color-first identities, murals, and editorial illustration.',
    skills: ['Brand identity', 'Murals', 'Editorial illustration'],
    accent: '#c24e2e',
    surface: '#fdf1e7',
    onAccent: '#fff4ec',
    siteTemplate: 'Gallery',
    projects: [
      { title: 'Terra Cotta series', tag: 'Illustration', seed: 'lyuhub-art-terra' },
      { title: 'Meskel festival identity', tag: 'Branding', seed: 'lyuhub-art-meskel' },
      { title: 'Zoma pavilion mural', tag: 'Commission', seed: 'lyuhub-art-mural' },
    ],
    resume: [
      {
        org: 'Studio Lomi',
        role: 'Senior designer',
        span: '2023 to now',
        note: 'Leads identity systems for hospitality and culture brands.',
      },
      {
        org: 'Independent practice',
        role: 'Illustrator',
        span: '2019 to 2023',
        note: 'Editorial commissions for print magazines and campaigns.',
      },
    ],
  },
  {
    id: 'code',
    handle: '@birukcode',
    name: 'Biruk Tadesse',
    role: 'Full-stack engineer',
    location: 'Addis Ababa, Ethiopia',
    visibility: 'Public',
    tagline: 'Product engineer who sweats the interface.',
    skills: ['TypeScript', 'Vue & Node', 'Design systems'],
    accent: '#0f766e',
    surface: '#e9f4f0',
    onAccent: '#effaf6',
    siteTemplate: 'Mono',
    projects: [
      { title: 'Mesob, a restaurant POS', tag: 'Product', seed: 'lyuhub-code-mesob' },
      { title: 'Sheger transit map', tag: 'Open source', seed: 'lyuhub-code-transit' },
      { title: 'Kroma color tooling', tag: 'Library', seed: 'lyuhub-code-kroma' },
    ],
    resume: [
      {
        org: 'Vetra Health',
        role: 'Full-stack engineer',
        span: '2024 to now',
        note: 'Ships patient-facing web apps in Vue and Go.',
      },
      {
        org: 'Anbessa Labs',
        role: 'Frontend engineer',
        span: '2021 to 2024',
        note: 'Built marketplace UI used across 12 countries.',
      },
    ],
  },
  {
    id: 'company',
    handle: '@birukcompany1',
    name: 'Biruk Tadesse',
    role: 'Product designer at Selam Labs',
    location: 'Selam Labs workspace',
    visibility: 'Company only',
    tagline: 'The version of Biruk that Selam Labs works with.',
    skills: ['Design systems', 'Prototyping', 'Research'],
    accent: '#1f3a66',
    surface: '#edf1f7',
    onAccent: '#eef3fb',
    siteTemplate: 'Studio',
    projects: [
      { title: 'Selam design system', tag: 'Internal', seed: 'lyuhub-co-system' },
      { title: 'Onboarding revamp', tag: 'Product', seed: 'lyuhub-co-onboard' },
      { title: 'Brand refresh 2026', tag: 'Brand', seed: 'lyuhub-co-brand' },
    ],
    resume: [
      {
        org: 'Selam Labs',
        role: 'Product designer',
        span: '2025 to now',
        note: 'Owns the design system and the onboarding flows.',
      },
      {
        org: 'Selam Labs',
        role: 'Design intern',
        span: '2024 to 2025',
        note: 'Prototyped the first version of the mobile app.',
      },
    ],
  },
]

export function profileById(id: HandleId): HandleProfile {
  const found = handleProfiles.find((p) => p.id === id)
  if (!found) throw new Error(`Unknown handle profile: ${id}`)
  return found
}

/** Selam Labs workspace, shown in the company view of the identity chapter. */
export interface OrgMember {
  name: string
  handle: string
  role: string
  initials: string
  tint: string
}

export const orgWorkspace = {
  name: 'Selam Labs',
  handle: '@selamlabs',
  blurb: 'Product studio, 24 people, Addis Ababa and remote.',
  openRoles: ['Senior Vue engineer', 'Motion designer'],
  members: [
    { name: 'Biruk Tadesse', handle: '@birukcompany1', role: 'Product design', initials: 'BT', tint: '#f7a80e' },
    { name: 'Saron Bekele', handle: '@saron.selam', role: 'Engineering', initials: 'SB', tint: '#c24e2e' },
    { name: 'Dawit Haile', handle: '@dawit.selam', role: 'Operations', initials: 'DH', tint: '#0f766e' },
    { name: 'Lulit Mengesha', handle: '@lulit.selam', role: 'Brand', initials: 'LM', tint: '#6c87ae' },
  ] satisfies OrgMember[],
}

export function picsum(seed: string, w: number, h: number): string {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}
