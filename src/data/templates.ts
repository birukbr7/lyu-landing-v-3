/**
 * Portfolio site templates for the publishing demo. Template palettes are
 * product content (user themes), separate from the site's own chrome.
 */

export type TemplateLayout = 'gallery' | 'editorial' | 'studio' | 'mono' | 'night'

export interface SiteTemplate {
  id: TemplateLayout
  name: string
  blurb: string
  /** Preview swatches shown on the picker card */
  swatches: [string, string, string]
  vars: {
    bg: string
    fg: string
    muted: string
    accent: string
    line: string
  }
}

export const siteTemplates: SiteTemplate[] = [
  {
    id: 'gallery',
    name: 'Gallery',
    blurb: 'Image-forward grid for visual work.',
    swatches: ['#fdf1e7', '#c24e2e', '#2b2320'],
    vars: {
      bg: '#fdf6ef',
      fg: '#2b2320',
      muted: '#8a7a6e',
      accent: '#c24e2e',
      line: '#eadfd2',
    },
  },
  {
    id: 'editorial',
    name: 'Editorial',
    blurb: 'Big type, hairlines, magazine rhythm.',
    swatches: ['#f8f5ee', '#1d1f24', '#b3541e'],
    vars: {
      bg: '#f8f5ee',
      fg: '#1d1f24',
      muted: '#6e6f75',
      accent: '#b3541e',
      line: '#dcd7c8',
    },
  },
  {
    id: 'studio',
    name: 'Studio',
    blurb: 'Split layout with a bold accent block.',
    swatches: ['#eef1f6', '#1f3a66', '#f7a80e'],
    vars: {
      bg: '#f2f4f8',
      fg: '#17233a',
      muted: '#5d6a80',
      accent: '#1f3a66',
      line: '#dbe1ea',
    },
  },
  {
    id: 'mono',
    name: 'Mono',
    blurb: 'Monospace lists for engineers.',
    swatches: ['#f4f6f4', '#0f766e', '#22302c'],
    vars: {
      bg: '#f4f6f4',
      fg: '#22302c',
      muted: '#66756f',
      accent: '#0f766e',
      line: '#dbe3de',
    },
  },
  {
    id: 'night',
    name: 'Night',
    blurb: 'Dark stage for luminous work.',
    swatches: ['#101622', '#e8e3d6', '#ffb833'],
    vars: {
      bg: '#101622',
      fg: '#ece7da',
      muted: '#8e99ad',
      accent: '#ffb833',
      line: '#232c3d',
    },
  },
]
