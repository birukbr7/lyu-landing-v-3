<script setup lang="ts">
import { useId } from 'vue'
import { PhPlus } from '@phosphor-icons/vue'

defineProps<{
  question: string
  answer: string
  open: boolean
}>()

defineEmits<{ toggle: [] }>()

const panelId = useId()
const buttonId = useId()
</script>

<template>
  <div class="border-b border-line">
    <h3>
      <button
        :id="buttonId"
        type="button"
        class="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="$emit('toggle')"
      >
        <span class="type-h3 text-ink-950">{{ question }}</span>
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-full border-2 transition-[transform,background-color,border-color] duration-300"
          :class="open ? 'rotate-45 border-amber-500 bg-amber-500 text-ink-950' : 'border-ink-950/20 text-ink-950'"
          aria-hidden="true"
        >
          <PhPlus :size="16" weight="bold" />
        </span>
      </button>
    </h3>
    <div
      :id="panelId"
      role="region"
      :aria-labelledby="buttonId"
      class="disclosure-body"
      :class="{ 'is-open': open }"
    >
      <div class="disclosure-inner">
        <p class="max-w-[60ch] pb-7 leading-relaxed text-charcoal-soft">{{ answer }}</p>
      </div>
    </div>
  </div>
</template>
