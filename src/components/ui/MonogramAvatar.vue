<script setup lang="ts">
import { computed } from 'vue'

/**
 * Art-directed monogram avatar for sample people. Deliberate brand styling
 * (tint + mono initials) instead of generic placeholder heads.
 */
const props = withDefaults(
  defineProps<{
    initials: string
    tint: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { size: 'md' },
)

const sizeClass = computed(
  () =>
    ({
      sm: 'size-8 text-[0.65rem]',
      md: 'size-11 text-[0.8rem]',
      lg: 'size-14 text-base',
    })[props.size],
)

/** Cream initials on dark tints, ink initials on light tints. */
const fg = computed(() => {
  const hex = props.tint.replace('#', '')
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.55 ? '#0a1424' : '#f6f1e3'
})
</script>

<template>
  <span
    class="inline-flex shrink-0 items-center justify-center rounded-full font-mono font-bold uppercase"
    :class="sizeClass"
    :style="{ backgroundColor: tint, color: fg }"
    aria-hidden="true"
  >
    {{ initials }}
  </span>
</template>
