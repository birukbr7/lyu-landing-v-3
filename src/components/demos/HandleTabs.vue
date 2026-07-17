<script setup lang="ts">
import { ref } from 'vue'
import type { HandleId, HandleProfile } from '@/data/profiles'

/**
 * Accessible tab strip for switching between example handles.
 * Roving tabindex, arrow-key navigation, selection follows focus.
 */
const props = defineProps<{
  profiles: Pick<HandleProfile, 'id' | 'handle'>[]
  modelValue: HandleId
  /** id of the panel this tablist controls */
  controls: string
}>()

const emit = defineEmits<{ 'update:modelValue': [id: HandleId] }>()

const tabRefs = ref<(HTMLButtonElement | null)[]>([])

function select(id: HandleId) {
  emit('update:modelValue', id)
}

function onKeydown(event: KeyboardEvent, index: number) {
  const count = props.profiles.length
  let next: number | null = null
  if (event.key === 'ArrowRight') next = (index + 1) % count
  else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = count - 1
  if (next === null) return
  event.preventDefault()
  const target = props.profiles[next]
  if (!target) return
  select(target.id)
  tabRefs.value[next]?.focus()
}
</script>

<template>
  <div role="tablist" aria-label="Example handles" class="flex flex-wrap gap-2">
    <button
      v-for="(profile, index) in profiles"
      :id="`handle-tab-${profile.id}`"
      :key="profile.id"
      :ref="(el) => (tabRefs[index] = el as HTMLButtonElement | null)"
      role="tab"
      type="button"
      :aria-selected="profile.id === modelValue"
      :aria-controls="controls"
      :tabindex="profile.id === modelValue ? 0 : -1"
      class="cursor-pointer rounded-full border-2 px-4 py-2 font-mono text-[0.8rem] font-bold transition-[background-color,color,border-color] duration-200"
      :class="
        profile.id === modelValue
          ? 'border-ink-950 bg-ink-950 text-cream'
          : 'border-ink-950/20 bg-transparent text-charcoal hover:border-ink-950/60'
      "
      @click="select(profile.id)"
      @keydown="onKeydown($event, index)"
    >
      <span :class="profile.id === modelValue ? 'text-amber-400' : 'text-amber-600'" aria-hidden="true">@</span
      >{{ profile.handle.slice(1) }}
    </button>
  </div>
</template>
