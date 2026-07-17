<script setup lang="ts">
import { computed, ref } from 'vue'
import { PhCaretLeft, PhCaretRight } from '@phosphor-icons/vue'
import { workflowSteps } from '@/data/site'

const current = ref(0)
const stepRefs = ref<(HTMLButtonElement | null)[]>([])

const activeStep = computed(() => workflowSteps[current.value] ?? workflowSteps[0]!)
const progress = computed(() => (current.value / (workflowSteps.length - 1)) * 100)

function goTo(index: number, focus = false) {
  if (index < 0 || index >= workflowSteps.length) return
  current.value = index
  if (focus) stepRefs.value[index]?.focus()
}

function onKeydown(event: KeyboardEvent, index: number) {
  let next: number | null = null
  if (event.key === 'ArrowRight') next = Math.min(index + 1, workflowSteps.length - 1)
  else if (event.key === 'ArrowLeft') next = Math.max(index - 1, 0)
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = workflowSteps.length - 1
  if (next === null) return
  event.preventDefault()
  goTo(next, true)
}
</script>

<template>
  <section class="py-24 sm:py-28" aria-labelledby="workflow-heading">
    <div class="container-x">
      <p v-reveal class="kicker text-amber-700">How it connects</p>
      <h2 id="workflow-heading" v-reveal="60" class="type-h2 mt-4 max-w-[18ch] text-ink-950">
        One thread, from hello to hired.
      </h2>

      <div v-reveal class="mt-12">
        <div class="relative hidden lg:block">
          <div class="absolute top-7 right-[8.33%] left-[8.33%] h-0.5 bg-line" aria-hidden="true">
            <div
              class="h-full bg-amber-500 transition-[width] duration-500"
              :style="{ width: `${progress}%` }"
            />
          </div>
          <div role="tablist" aria-label="How LyuHub connects" class="relative grid grid-cols-6">
            <button
              v-for="(step, index) in workflowSteps"
              :id="`workflow-tab-${step.key}`"
              :key="step.key"
              :ref="(el) => (stepRefs[index] = el as HTMLButtonElement | null)"
              role="tab"
              type="button"
              :aria-selected="index === current"
              aria-controls="workflow-panel"
              :tabindex="index === current ? 0 : -1"
              class="group flex cursor-pointer flex-col items-center gap-3 px-2"
              @click="goTo(index)"
              @keydown="onKeydown($event, index)"
            >
              <span
                class="flex size-14 items-center justify-center rounded-full border-2 transition-[background-color,border-color,color,transform] duration-300"
                :class="
                  index === current
                    ? 'scale-110 border-amber-500 bg-amber-500 text-ink-950'
                    : index < current
                      ? 'border-ink-950 bg-ink-950 text-cream'
                      : 'border-line bg-[#fffcf4] text-charcoal-soft group-hover:border-ink-950/50'
                "
              >
                <component :is="step.icon" :size="22" aria-hidden="true" />
              </span>
              <span
                class="text-[0.8rem] font-bold transition-colors"
                :class="index === current ? 'text-ink-950' : 'text-charcoal-soft'"
              >
                {{ step.title }}
              </span>
            </button>
          </div>
        </div>

        <div role="tablist" aria-label="How LyuHub connects" class="flex flex-wrap gap-2 lg:hidden">
          <button
            v-for="(step, index) in workflowSteps"
            :key="step.key"
            role="tab"
            type="button"
            :aria-selected="index === current"
            aria-controls="workflow-panel"
            :tabindex="index === current ? 0 : -1"
            class="flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-[0.8rem] font-bold transition-colors"
            :class="
              index === current
                ? 'border-amber-500 bg-amber-500 text-ink-950'
                : 'border-line text-charcoal-soft'
            "
            @click="goTo(index)"
            @keydown="onKeydown($event, index)"
          >
            <component :is="step.icon" :size="15" aria-hidden="true" />
            {{ step.title }}
          </button>
        </div>

        <div
          id="workflow-panel"
          role="tabpanel"
          :aria-labelledby="`workflow-tab-${activeStep.key}`"
          class="mt-10 lg:mt-12"
        >
          <div class="grid items-center gap-6 lg:grid-cols-12">
            <Transition name="step-swap" mode="out-in">
              <div :key="activeStep.key" class="lg:col-span-8">
                <h3 class="type-h3 text-ink-950">{{ activeStep.title }}</h3>
                <p class="mt-3 max-w-[52ch] leading-relaxed text-charcoal-soft">{{ activeStep.body }}</p>
                <p
                  class="mt-5 inline-block rounded-full bg-amber-100 px-4 py-2 font-mono text-[0.78rem] font-bold text-ink-950"
                >
                  {{ activeStep.example }}
                </p>
              </div>
            </Transition>
            <div class="flex gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                class="flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-ink-950/25 text-ink-950 transition-colors hover:border-ink-950 disabled:cursor-default disabled:opacity-30"
                :disabled="current === 0"
                aria-label="Previous step"
                @click="goTo(current - 1)"
              >
                <PhCaretLeft :size="18" aria-hidden="true" />
              </button>
              <button
                type="button"
                class="flex size-12 cursor-pointer items-center justify-center rounded-full bg-ink-950 text-cream transition-colors hover:bg-ink-700 disabled:cursor-default disabled:opacity-30"
                :disabled="current === workflowSteps.length - 1"
                aria-label="Next step"
                @click="goTo(current + 1)"
              >
                <PhCaretRight :size="18" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.step-swap-enter-active,
.step-swap-leave-active {
  transition:
    opacity 0.25s var(--ease-out-x),
    transform 0.25s var(--ease-out-x);
}

.step-swap-enter-from {
  opacity: 0;
  transform: translateX(14px);
}

.step-swap-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

@media (prefers-reduced-motion: reduce) {
  .step-swap-enter-active,
  .step-swap-leave-active {
    transition: none;
  }
}
</style>
