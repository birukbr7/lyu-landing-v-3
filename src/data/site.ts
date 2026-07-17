/**
 * Site content. Metrics are sample marketing data for the demo build.
 */
import type { Component } from 'vue'
import {
  PhAt,
  PhBuildings,
  PhChartLineUp,
  PhChatsCircle,
  PhFileText,
  PhFolderOpen,
  PhGlobeHemisphereWest,
  PhHandshake,
  PhIdentificationCard,
  PhPenNib,
  PhReadCvLogo,
  PhRocketLaunch,
  PhSquaresFour,
  PhTrendUp,
  PhUserPlus,
  PhUsersThree,
} from '@phosphor-icons/vue'

export const navLinks = [
  { label: 'The system', href: '#system' },
  { label: 'Studio', href: '#studio' },
  { label: 'Templates', href: '#templates' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'FAQ', href: '#faq' },
]

/** The one primary CTA label, reused verbatim wherever signup intent appears. */
export const primaryCta = 'Create your hub'

export const patchworkTools = [
  'Portfolio app',
  'Resume builder',
  'Site builder',
  'Doc editor',
  'Applicant tracker',
  'Analytics tool',
  'Asset drive',
  'Team wiki',
]

export interface WorkflowStep {
  key: string
  title: string
  body: string
  example: string
  icon: Component
}

export const workflowSteps: WorkflowStep[] = [
  {
    key: 'claim',
    title: 'Claim your handles',
    body: 'One account, then a handle for every audience you face. Each one starts as its own clean identity.',
    example: '@birukart is yours',
    icon: PhAt,
  },
  {
    key: 'compose',
    title: 'Compose the story',
    body: 'Resume, bio, and portfolio pieces take shape in one studio, tailored per handle instead of copy-pasted.',
    example: 'Resume draft saved',
    icon: PhPenNib,
  },
  {
    key: 'publish',
    title: 'Publish the site',
    body: 'Pick a template, apply your theme, and every handle ships its own public mini-site.',
    example: 'lyuhub.me/@birukart is live',
    icon: PhRocketLaunch,
  },
  {
    key: 'collaborate',
    title: 'Collaborate with teams',
    body: 'Join a company workspace, co-edit documents, and keep work profiles separate from personal ones.',
    example: 'Selam Labs invited you',
    icon: PhChatsCircle,
  },
  {
    key: 'recruit',
    title: 'Recruit real people',
    body: 'Organizations post roles and review live portfolios and resumes, not stale PDF attachments.',
    example: '2 candidates shortlisted',
    icon: PhHandshake,
  },
  {
    key: 'grow',
    title: 'Grow what works',
    body: 'Analytics show which handle, project, or page earns attention, so you double down with intent.',
    example: 'Profile views up 34%',
    icon: PhChartLineUp,
  },
]

export interface Capability {
  title: string
  short: string
  detail: string
  example: string
  icon: Component
  /** Column span inside the 6-column ecosystem grid */
  span: 2 | 3 | 6
  variant: 'paper' | 'ink' | 'amber'
}

export const capabilities: Capability[] = [
  {
    title: 'Professional identities',
    short: 'Handles that act as living professional IDs.',
    detail:
      'Every handle carries its own bio, links, theme, and visibility rules, so each audience meets the right version of you.',
    example: '@birukcode, public',
    icon: PhIdentificationCard,
    span: 2,
    variant: 'paper',
  },
  {
    title: 'Portfolios',
    short: 'Case studies treated like editorial spreads.',
    detail:
      'Projects get full-bleed images, credits, and context. Reorder, feature, or retire pieces per handle at any time.',
    example: '3 featured projects',
    icon: PhSquaresFour,
    span: 2,
    variant: 'paper',
  },
  {
    title: 'Resumes',
    short: 'Tailored per handle, never copy-pasted.',
    detail:
      'Generate a resume from what a handle already knows about you, tune the emphasis, export as PDF or share as a link.',
    example: 'Export as PDF',
    icon: PhReadCvLogo,
    span: 2,
    variant: 'paper',
  },
  {
    title: 'Websites',
    short: 'A publishable mini-site for every handle.',
    detail:
      'Templates, themes, and your own handle URL. Change the template and the same content re-flows instantly.',
    example: 'lyuhub.me/@birukart',
    icon: PhGlobeHemisphereWest,
    span: 3,
    variant: 'ink',
  },
  {
    title: 'Organizations',
    short: 'Company workspaces with real structure.',
    detail:
      'Teams, roles, and brand control under a company handle. Members join with dedicated work profiles.',
    example: 'Selam Labs, 24 members',
    icon: PhBuildings,
    span: 3,
    variant: 'amber',
  },
  {
    title: 'Recruiting',
    short: 'Hire from live portfolios, not PDFs.',
    detail:
      'Post roles, collect applications as handles, and review real work with resumes that stay current.',
    example: '2 roles open',
    icon: PhUserPlus,
    span: 2,
    variant: 'paper',
  },
  {
    title: 'Collaboration',
    short: 'Draft, review, and ship together.',
    detail:
      'Shared projects with comments and approvals, from portfolio pieces to official company documents.',
    example: '4 reviewers on draft',
    icon: PhUsersThree,
    span: 2,
    variant: 'paper',
  },
  {
    title: 'Documents',
    short: 'Official paperwork, templated.',
    detail:
      'Offer letters, certificates, and statements generated from workspace data with consistent branding.',
    example: 'Offer letter sent',
    icon: PhFileText,
    span: 2,
    variant: 'paper',
  },
  {
    title: 'Digital assets',
    short: 'One library, reused everywhere.',
    detail:
      'Logos, photos, and files live once and flow into portfolios, sites, and documents without re-uploading.',
    example: '148 assets synced',
    icon: PhFolderOpen,
    span: 3,
    variant: 'paper',
  },
  {
    title: 'Analytics',
    short: 'See which identity earns attention.',
    detail:
      'Views, search appearances, and engagement per handle, so you know what to sharpen next.',
    example: 'Views up 34% this month',
    icon: PhChartLineUp,
    span: 3,
    variant: 'ink',
  },
  {
    title: 'Growth',
    short: 'From first follower to full brand.',
    detail:
      'The same account scales from a student profile to a studio with staff, clients, and open roles. Nothing to migrate, ever.',
    example: 'Upgrade to workspace',
    icon: PhTrendUp,
    span: 6,
    variant: 'amber',
  },
]

/* Sample marketing data */
export const stats = [
  { value: 84300, suffix: '+', label: 'creators and teams building on LyuHub' },
  { value: 219000, suffix: '+', label: 'resumes generated from live profiles' },
  { value: 61700, suffix: '+', label: 'mini-sites published on handle URLs' },
  { value: 4800, suffix: '+', label: 'organizations hiring through workspaces' },
]

export interface Testimonial {
  quote: string
  name: string
  role: string
  initials: string
  tint: string
  featured?: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Recruiters see @hannacreates, galleries see @hannadraws. Two clean stories, one login, and neither audience gets confused.',
    name: 'Hanna Tesfaye',
    role: 'Illustrator, Addis Ababa',
    initials: 'HT',
    tint: '#c24e2e',
    featured: true,
  },
  {
    quote: 'We hired two engineers straight from their live portfolios. No PDF archaeology.',
    name: 'Mateus Oliveira',
    role: 'Engineering lead, Vetra Health',
    initials: 'MO',
    tint: '#0f766e',
  },
  {
    quote: 'Every graduate leaves with a handle, a resume, and a site they actually keep using.',
    name: 'Priya Raman',
    role: 'Career services director, Northgate University',
    initials: 'PR',
    tint: '#1f3a66',
  },
]

export const faqs = [
  {
    q: 'What is LyuHub in one sentence?',
    a: 'One connected platform where individuals and organizations build, publish, and grow their digital identity: profiles, resumes, portfolios, websites, teams, and hiring in a single account.',
  },
  {
    q: 'How many profiles can one account hold?',
    a: 'As many as you need. Each handle is a self-contained public identity with its own resume, portfolio, mini-site, theme, and visibility settings, all managed from one dashboard.',
  },
  {
    q: 'If a recruiter opens one of my handles, can they see the others?',
    a: 'No. Handles are presented as independent identities. Someone viewing @birukcode never sees @birukart unless you explicitly link them together.',
  },
  {
    q: 'What happens when I join a company workspace?',
    a: 'You get a dedicated work profile under the company, like @birukcompany1 under Selam Labs. It stays separate from your personal handles and can be restricted to company visibility.',
  },
  {
    q: 'Can I connect my own domain?',
    a: 'Yes. Every handle ships with a lyuhub.me URL out of the box, and you can point a custom domain at any mini-site on a paid plan.',
  },
  {
    q: 'What does it cost?',
    a: 'Personal accounts with multiple handles are free. Paid plans add custom domains, advanced analytics, and company workspaces with recruiting tools.',
  },
  {
    q: 'Who owns my content?',
    a: 'You do. Your profiles, projects, documents, and assets are yours, and you can export everything or delete your account at any time.',
  },
]

export const footerColumns = [
  {
    title: 'Platform',
    links: ['Profiles', 'Resumes', 'Portfolios', 'Websites', 'Organizations'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help center', 'Guides', 'Community', 'Template gallery'],
  },
]
