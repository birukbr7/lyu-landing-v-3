<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    href?: string
    variant?: 'amber' | 'ink' | 'outline' | 'cream'
    size?: 'md' | 'lg'
  }>(),
  { href: undefined, variant: 'amber', size: 'md' },
)

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] cursor-pointer'
  const sizes: Record<string, string> = {
    md: 'h-11 px-6 text-[0.95rem]',
    lg: 'h-13 px-8 text-base',
  }
  const variants: Record<string, string> = {
    amber: 'bg-amber-500 text-ink-950 hover:bg-amber-400',
    ink: 'bg-ink-950 text-cream hover:bg-ink-700',
    outline: 'border-2 border-ink-950/25 text-ink-950 hover:border-ink-950',
    cream: 'border-2 border-cream/30 text-cream hover:border-amber-400 hover:text-amber-300',
  }
  return [base, sizes[props.size], variants[props.variant]]
})
</script>

<template>
  <a v-if="href" :href="href" :class="classes">
    <slot />
  </a>
  <button v-else type="button" :class="classes">
    <slot />
  </button>
</template>
