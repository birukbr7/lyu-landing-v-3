import { onMounted, onUnmounted, ref, type Ref } from 'vue'

/** Reactive prefers-reduced-motion flag. */
export function useReducedMotion(): Ref<boolean> {
  const reduced = ref(false)
  let mq: MediaQueryList | undefined

  const update = () => {
    reduced.value = mq?.matches ?? false
  }

  onMounted(() => {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    update()
    mq.addEventListener('change', update)
  })

  onUnmounted(() => {
    mq?.removeEventListener('change', update)
  })

  return reduced
}
