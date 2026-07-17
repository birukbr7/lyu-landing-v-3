<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Counts up when scrolled into view; jumps straight to the value under reduced motion. */
const props = defineProps<{
  value: number
  suffix?: string
  label: string
}>()

const root = ref<HTMLElement | null>(null)
const display = ref('0')

let observer: IntersectionObserver | null = null
let frame = 0

function finish() {
  display.value = props.value.toLocaleString('en-US')
}

function animate() {
  const duration = 1600
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(2, -10 * t)
    display.value = Math.round(props.value * eased).toLocaleString('en-US')
    if (t < 1) frame = requestAnimationFrame(step)
    else finish()
  }
  frame = requestAnimationFrame(step)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish()
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer?.disconnect()
        observer = null
        animate()
      }
    },
    { threshold: 0.4 },
  )
  if (root.value) observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div ref="root">
    <p class="font-mono text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold tracking-tight text-ink-950">
      {{ display }}<span v-if="suffix" class="text-amber-600">{{ suffix }}</span>
    </p>
    <p class="mt-2 max-w-[24ch] text-sm leading-snug text-charcoal-soft">{{ label }}</p>
  </div>
</template>
