<script setup lang="ts">
import { computed, ref } from 'vue'
import { picsum } from '@/data/profiles'

/**
 * Portfolio thumbnail with progressive enhancement: an art-directed color
 * plate renders instantly, and the placeholder photo fades in over it once
 * loaded. If the network image never arrives, the plate stands on its own.
 */
const props = withDefaults(
  defineProps<{
    seed: string
    title: string
    /** Plate tint, usually the handle or template accent */
    tint: string
    /** Geometric plate variant, 0 to 2 */
    pattern?: number
    width: number
    height: number
    frameClass?: string
  }>(),
  { pattern: 0, frameClass: '' },
)

const failed = ref(false)
const loaded = ref(false)

const plateStyle = computed(() => {
  const soft = `${props.tint}2b`
  const mid = `${props.tint}66`
  const variants = [
    { background: `linear-gradient(135deg, ${soft} 0%, ${soft} 55%, ${mid} 55%, ${mid} 100%)` },
    {
      background: `radial-gradient(circle at 68% 34%, ${mid} 0 30%, transparent 31%), linear-gradient(0deg, ${soft}, ${soft})`,
    },
    { background: `repeating-linear-gradient(115deg, ${mid} 0 10px, ${soft} 10px 26px)` },
  ]
  return variants[props.pattern % 3]
})
</script>

<template>
  <span class="relative block overflow-hidden" :class="frameClass" :style="plateStyle">
    <img
      v-if="!failed"
      :src="picsum(seed, width, height)"
      :alt="title"
      :width="width"
      :height="height"
      loading="lazy"
      class="absolute inset-0 size-full object-cover transition-opacity duration-500"
      :class="loaded ? 'opacity-100' : 'opacity-0'"
      @load="loaded = true"
      @error="failed = true"
    />
    <span v-else class="sr-only">{{ title }}</span>
  </span>
</template>
