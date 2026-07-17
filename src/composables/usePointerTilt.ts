import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/**
 * Cursor-reactive tilt for a surface. Writes CSS custom properties directly
 * on the element (no reactive state per frame). Disabled for reduced motion
 * and for coarse pointers.
 */
export function usePointerTilt(target: Ref<HTMLElement | null>, maxDeg = 6): void {
  let el: HTMLElement | null = null

  const onMove = (event: PointerEvent) => {
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-x', `${(-py * maxDeg).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${(px * maxDeg).toFixed(2)}deg`)
  }

  const onLeave = () => {
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    el = target.value
    if (!el) return
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
  })

  onBeforeUnmount(() => {
    el?.removeEventListener('pointermove', onMove)
    el?.removeEventListener('pointerleave', onLeave)
    el = null
  })
}
