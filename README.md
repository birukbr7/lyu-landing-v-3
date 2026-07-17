# LyuHub Website

The official public website for LyuHub, a unified digital ecosystem where individuals and
organizations build, manage, publish, and grow their digital identity from one account.

The site is designed as a working demo of the product rather than a description of it:
visitors can switch between example handles, type into a live resume builder, drag resume
sections, apply portfolio templates, step through the ecosystem workflow, and toggle
between personal and company views.

## Creative direction

Bold editorial, closer to a printed portfolio book than a SaaS dashboard:

- **Paper** warm cream canvas with charcoal body text
- **Ink** deep near-black blue used as full chapter blocks (the multi-profile system, the closing call to action)
- **Amber** one locked signature accent for the site chrome, treated like a brand mark (the `@`)
- **Type** Archivo Variable with its width axis for masthead-grade headlines, Space Mono for the handle voice
- Colors inside product demos (per-handle themes, portfolio templates) are user content and intentionally independent of the site accent

## Stack

- Vue 3 (Composition API, `<script setup>`) + TypeScript
- Tailwind CSS v4 (CSS-first tokens in `src/styles/main.css`)
- Vite 7
- `@phosphor-icons/vue` for icons, `@fontsource` self-hosted fonts

## Development

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck (vue-tsc) + production build
npm run preview    # serve the production build
```

## Structure

```
src/
  components/
    sections/   one component per page chapter, in narrative order
    demos/      interactive product demos (profile switcher, resume builder,
                template gallery, drag list, stat counters)
    ui/         shared primitives (buttons, avatars, accordion, work thumbs)
    site/       navigation and footer
  composables/  v-reveal scroll directive, pointer tilt, reduced motion
  data/         all sample content: handle profiles, capabilities, templates,
                workflow steps, FAQs (metrics are sample marketing data)
  styles/       design tokens and base styles
```

## Accessibility and performance

- Semantic landmarks, one `h1`, labelled sections, skip link
- Every demo is keyboard operable (roving-tabindex tabs, radiogroup template
  picker, move buttons alongside drag and drop) with `aria-live` announcements
- `prefers-reduced-motion` collapses reveals, marquee, tilt, and counters to
  static equivalents
- Portfolio thumbnails render an art-directed color plate instantly and fade
  the placeholder photo in over it, so the page degrades gracefully offline
- Self-hosted fonts, lazy images with reserved dimensions, IntersectionObserver
  only (no scroll listeners), SEO meta + JSON-LD in `index.html`
