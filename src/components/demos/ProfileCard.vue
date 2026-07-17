<script setup lang="ts">
import { computed, ref } from 'vue'
import { PhEye, PhLockSimple } from '@phosphor-icons/vue'
import type { HandleProfile } from '@/data/profiles'
import { usePointerTilt } from '@/composables/usePointerTilt'
import MonogramAvatar from '@/components/ui/MonogramAvatar.vue'
import WorkThumb from '@/components/ui/WorkThumb.vue'

const props = defineProps<{ profile: HandleProfile }>()

const shell = ref<HTMLElement | null>(null)
usePointerTilt(shell, 5)

const initials = computed(() =>
  props.profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2),
)
</script>

<template>
  <div
    ref="shell"
    class="tilt-surface rounded-2xl border border-line bg-[#fffcf4] shadow-[0_30px_70px_-34px_rgba(10,20,36,0.4)]"
    :style="{ '--pc-accent': profile.accent, '--pc-surface': profile.surface }"
  >
    <Transition name="swap" mode="out-in">
      <div :key="profile.id" class="p-6 sm:p-7">
        <div class="h-1.5 w-14 rounded-full" :style="{ backgroundColor: profile.accent }" aria-hidden="true" />

        <div class="mt-5 flex items-start gap-4">
          <MonogramAvatar :initials="initials" :tint="profile.accent" size="lg" />
          <div class="min-w-0">
            <p class="truncate text-lg font-bold text-ink-950" style="font-stretch: 106%">
              {{ profile.name }}
            </p>
            <p class="font-mono text-[0.78rem] font-bold">
              <span class="text-amber-600" aria-hidden="true">@</span
              ><span class="text-charcoal">{{ profile.handle.slice(1) }}</span>
            </p>
            <p class="mt-1 text-sm text-charcoal-soft">{{ profile.role }}</p>
          </div>
        </div>

        <p class="mt-4 text-[0.92rem] leading-relaxed text-charcoal">{{ profile.tagline }}</p>

        <ul class="mt-4 flex flex-wrap gap-2" aria-label="Skills">
          <li
            v-for="skill in profile.skills"
            :key="skill"
            class="rounded-full px-3 py-1 text-[0.75rem] font-semibold text-ink-950"
            :style="{ backgroundColor: profile.surface }"
          >
            {{ skill }}
          </li>
        </ul>

        <p class="mt-6 text-[0.72rem] font-bold tracking-wide text-charcoal-soft uppercase">Selected work</p>
        <ul class="mt-2 grid grid-cols-3 gap-2">
          <li v-for="(project, index) in profile.projects" :key="project.title">
            <WorkThumb
              :seed="project.seed"
              :title="`${project.title}, ${project.tag}`"
              :tint="profile.accent"
              :pattern="index"
              :width="240"
              :height="170"
              frame-class="aspect-[24/17] w-full rounded-[10px] border border-line"
            />
          </li>
        </ul>

        <div class="mt-5 border-t border-line pt-4">
          <p class="text-[0.78rem] font-bold text-ink-950">{{ profile.resume[0]?.role }}</p>
          <p class="text-[0.75rem] text-charcoal-soft">
            {{ profile.resume[0]?.org }}, {{ profile.resume[0]?.span }}
          </p>
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span
            class="rounded-full px-3.5 py-1.5 font-mono text-[0.72rem] font-bold text-ink-950"
            :style="{ backgroundColor: profile.surface }"
          >
            lyuhub.me/{{ profile.handle }}
          </span>
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-ink-950/15 px-3 py-1.5 text-[0.72rem] font-semibold text-charcoal"
          >
            <PhLockSimple v-if="profile.visibility === 'Company only'" :size="13" aria-hidden="true" />
            <PhEye v-else :size="13" aria-hidden="true" />
            {{ profile.visibility }}
          </span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 0.28s var(--ease-out-x),
    transform 0.28s var(--ease-out-x);
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .swap-enter-active,
  .swap-leave-active {
    transition: none;
  }
}
</style>
