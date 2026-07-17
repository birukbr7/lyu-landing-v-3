<script setup lang="ts">
import { ref } from 'vue'
import { PhPlus } from '@phosphor-icons/vue'
import { capabilities, type Capability } from '@/data/site'

const openTitles = ref(new Set<string>())

function toggle(title: string) {
  const next = new Set(openTitles.value)
  if (next.has(title)) next.delete(title)
  else next.add(title)
  openTitles.value = next
}

function spanClass(capability: Capability): string {
  if (capability.span === 6) return 'sm:col-span-2 lg:col-span-6'
  if (capability.span === 3) return 'lg:col-span-3'
  return 'lg:col-span-2'
}

function surfaceClass(capability: Capability): string {
  if (capability.variant === 'ink') return 'theme-ink bg-ink-950 text-cream'
  if (capability.variant === 'amber') return 'bg-amber-500 text-ink-950'
  return 'border border-line bg-[#fffcf4] text-ink-950'
}
</script>

<template>
  <section id="ecosystem" class="scroll-mt-16 py-24 sm:py-28" aria-labelledby="ecosystem-heading">
    <div class="container-x">
      <p v-reveal class="kicker text-amber-700">Platform capabilities</p>
      <h2 id="ecosystem-heading" v-reveal="60" class="type-h2 mt-4 max-w-[18ch] text-ink-950">
        Everything an identity needs.
      </h2>
      <p v-reveal="120" class="prose-lede mt-5 max-w-[36rem] text-charcoal-soft">
        Eleven capabilities, one graph underneath. Open any card to see how it plugs into the rest.
      </p>

      <ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <li
          v-for="(capability, index) in capabilities"
          :key="capability.title"
          v-reveal="(index % 3) * 70"
          class="rounded-2xl"
          :class="spanClass(capability)"
        >
          <div class="flex h-full flex-col rounded-2xl p-5 sm:p-6" :class="surfaceClass(capability)">
            <button
              type="button"
              class="flex w-full grow cursor-pointer flex-col items-start text-left"
              :aria-expanded="openTitles.has(capability.title)"
              :aria-controls="`capability-${index}`"
              @click="toggle(capability.title)"
            >
              <span class="flex w-full items-start justify-between gap-3">
                <span
                  class="flex size-11 items-center justify-center rounded-[10px]"
                  :class="
                    capability.variant === 'ink'
                      ? 'bg-ink-800 text-amber-400'
                      : capability.variant === 'amber'
                        ? 'bg-ink-950 text-amber-400'
                        : 'bg-paper-deep text-ink-950'
                  "
                >
                  <component :is="capability.icon" :size="22" aria-hidden="true" />
                </span>
                <span
                  class="mt-1 transition-transform duration-300"
                  :class="openTitles.has(capability.title) ? 'rotate-45' : ''"
                  aria-hidden="true"
                >
                  <PhPlus :size="18" weight="bold" />
                </span>
              </span>
              <span class="mt-4 block text-[1.05rem] font-bold" style="font-stretch: 106%">
                {{ capability.title }}
              </span>
              <span
                class="mt-1 block text-sm leading-snug"
                :class="
                  capability.variant === 'ink'
                    ? 'text-cream-soft'
                    : capability.variant === 'amber'
                      ? 'text-ink-900'
                      : 'text-charcoal-soft'
                "
              >
                {{ capability.short }}
              </span>
            </button>

            <div
              :id="`capability-${index}`"
              class="disclosure-body"
              :class="{ 'is-open': openTitles.has(capability.title) }"
            >
              <div class="disclosure-inner">
                <p
                  class="pt-3 text-sm leading-relaxed"
                  :class="
                    capability.variant === 'ink'
                      ? 'text-cream-soft'
                      : capability.variant === 'amber'
                        ? 'text-ink-900'
                        : 'text-charcoal-soft'
                  "
                >
                  {{ capability.detail }}
                </p>
                <p
                  class="mt-3 mb-1 inline-block rounded-full px-3 py-1 font-mono text-[0.7rem] font-bold"
                  :class="
                    capability.variant === 'ink'
                      ? 'bg-ink-800 text-amber-300'
                      : capability.variant === 'amber'
                        ? 'bg-ink-950 text-amber-300'
                        : 'bg-paper-deep text-ink-950'
                  "
                >
                  {{ capability.example }}
                </p>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
