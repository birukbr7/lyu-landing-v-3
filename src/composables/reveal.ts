import type { App, Directive } from 'vue'

/**
 * v-reveal directive: IntersectionObserver-driven scroll reveal.
 * Usage: v-reveal or v-reveal="120" (delay in ms).
 * Under prefers-reduced-motion the element renders settled immediately.
 */

let observer: IntersectionObserver | null = null
const callbacks = new WeakMap<Element, () => void>()

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ensureObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            callbacks.get(entry.target)?.()
            callbacks.delete(entry.target)
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
  }
  return observer
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--rv-delay', `${binding.value}ms`)
    if (prefersReducedMotion()) {
      el.classList.add('is-in')
      return
    }
    callbacks.set(el, () => el.classList.add('is-in'))
    ensureObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
    callbacks.delete(el)
  },
}

export function installReveal(app: App): void {
  app.directive('reveal', vReveal)
}
