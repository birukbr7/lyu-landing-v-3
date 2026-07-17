<script setup lang="ts">
import { ref } from 'vue'
import { PhArrowDown, PhArrowUp, PhDotsSixVertical } from '@phosphor-icons/vue'

/**
 * Reorderable list demo: pointer drag on desktop plus always-available
 * move buttons for keyboard and touch. Order changes are announced.
 */
const props = defineProps<{ modelValue: string[] }>()
const emit = defineEmits<{ 'update:modelValue': [items: string[]] }>()

const dragIndex = ref<number | null>(null)
const overIndex = ref<number | null>(null)
const announcement = ref('')

function move(from: number, to: number) {
  if (to < 0 || to >= props.modelValue.length || from === to) return
  const next = [...props.modelValue]
  const moved = next.splice(from, 1)[0]
  if (moved === undefined) return
  next.splice(to, 0, moved)
  emit('update:modelValue', next)
  announcement.value = `${moved} moved to position ${to + 1} of ${next.length}`
}

function onDragStart(index: number, event: DragEvent) {
  dragIndex.value = index
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
  }
}

function onDragOver(index: number, event: DragEvent) {
  event.preventDefault()
  overIndex.value = index
}

function onDrop(index: number) {
  if (dragIndex.value !== null) move(dragIndex.value, index)
  dragIndex.value = null
  overIndex.value = null
}

function onDragEnd() {
  dragIndex.value = null
  overIndex.value = null
}
</script>

<template>
  <div>
    <ul class="flex flex-col gap-2">
      <li
        v-for="(item, index) in modelValue"
        :key="item"
        draggable="true"
        class="flex items-center gap-3 rounded-[10px] border bg-[#fffcf4] px-3 py-2.5 transition-[border-color,opacity,transform] duration-200"
        :class="[
          dragIndex === index ? 'opacity-40' : '',
          overIndex === index && dragIndex !== null && dragIndex !== index
            ? 'border-amber-500'
            : 'border-line',
        ]"
        @dragstart="onDragStart(index, $event)"
        @dragover="onDragOver(index, $event)"
        @drop="onDrop(index)"
        @dragend="onDragEnd"
      >
        <PhDotsSixVertical :size="16" class="shrink-0 cursor-grab text-charcoal-soft" aria-hidden="true" />
        <span class="grow text-sm font-semibold text-ink-950">{{ item }}</span>
        <span class="flex gap-1">
          <button
            type="button"
            class="flex size-7 cursor-pointer items-center justify-center rounded-full border border-ink-950/15 text-charcoal transition-colors hover:border-ink-950 disabled:cursor-default disabled:opacity-30"
            :disabled="index === 0"
            :aria-label="`Move ${item} up`"
            @click="move(index, index - 1)"
          >
            <PhArrowUp :size="13" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="flex size-7 cursor-pointer items-center justify-center rounded-full border border-ink-950/15 text-charcoal transition-colors hover:border-ink-950 disabled:cursor-default disabled:opacity-30"
            :disabled="index === modelValue.length - 1"
            :aria-label="`Move ${item} down`"
            @click="move(index, index + 1)"
          >
            <PhArrowDown :size="13" aria-hidden="true" />
          </button>
        </span>
      </li>
    </ul>
    <p class="sr-only" role="status" aria-live="polite">{{ announcement }}</p>
  </div>
</template>
