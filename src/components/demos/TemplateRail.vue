<script setup lang="ts">
import { ref } from 'vue'
import type { SiteTemplate, TemplateLayout } from '@/data/templates'

/**
 * Template picker: radiogroup semantics, arrow-key navigation,
 * horizontal scroll-snap rail on small screens.
 */
const props = defineProps<{
  templates: SiteTemplate[]
  modelValue: TemplateLayout
}>()

const emit = defineEmits<{ 'update:modelValue': [id: TemplateLayout] }>()

const itemRefs = ref<(HTMLButtonElement | null)[]>([])

function select(id: TemplateLayout) {
  emit('update:modelValue', id)
}

function onKeydown(event: KeyboardEvent, index: number) {
  const count = props.templates.length
  let next: number | null = null
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count
  if (next === null) return
  event.preventDefault()
  const target = props.templates[next]
  if (!target) return
  select(target.id)
  itemRefs.value[next]?.focus()
}
</script>

<template>
  <div
    role="radiogroup"
    aria-label="Portfolio template"
    class="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
  >
    <button
      v-for="(template, index) in templates"
      :key="template.id"
      :ref="(el) => (itemRefs[index] = el as HTMLButtonElement | null)"
      role="radio"
      type="button"
      :aria-checked="template.id === modelValue"
      :tabindex="template.id === modelValue ? 0 : -1"
      class="w-44 shrink-0 cursor-pointer snap-start rounded-2xl border-2 p-4 text-left transition-[border-color,transform] duration-200 lg:w-auto"
      :class="
        template.id === modelValue
          ? 'border-ink-950 bg-[#fffcf4]'
          : 'border-line bg-[#fffcf4] hover:border-ink-950/40 hover:-translate-y-0.5'
      "
      @click="select(template.id)"
      @keydown="onKeydown($event, index)"
    >
      <span class="flex gap-1.5" aria-hidden="true">
        <span
          v-for="swatch in template.swatches"
          :key="swatch"
          class="size-4 rounded-full border border-ink-950/10"
          :style="{ backgroundColor: swatch }"
        />
      </span>
      <span class="mt-3 block font-bold text-ink-950">{{ template.name }}</span>
      <span class="mt-1 block text-[0.75rem] leading-snug text-charcoal-soft">{{ template.blurb }}</span>
      <span
        class="mt-3 block h-1 w-8 rounded-full transition-colors"
        :class="template.id === modelValue ? 'bg-amber-500' : 'bg-line'"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
