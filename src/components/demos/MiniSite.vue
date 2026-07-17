<script setup lang="ts">
import type { HandleProfile } from '@/data/profiles'
import type { SiteTemplate } from '@/data/templates'
import WorkThumb from '@/components/ui/WorkThumb.vue'

/**
 * Live mini-site preview: the same profile content re-rendered through
 * whichever template is active. Template palettes are user content.
 */
defineProps<{
  profile: HandleProfile
  template: SiteTemplate
}>()
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-line bg-[#fffcf4]">
    <div class="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 sm:px-5">
      <span class="truncate font-mono text-[0.72rem] font-bold text-charcoal">
        lyuhub.me/{{ profile.handle }}
      </span>
      <span class="rounded-full bg-paper-deep px-3 py-1 text-[0.68rem] font-bold text-ink-950">
        {{ template.name }} template
      </span>
    </div>

    <Transition name="site-swap" mode="out-in">
      <div
        :key="template.id + profile.id"
        class="min-h-[380px] p-5 sm:p-7"
        :style="{ backgroundColor: template.vars.bg, color: template.vars.fg }"
      >
        <!-- Gallery: image-forward grid -->
        <div v-if="template.id === 'gallery'">
          <p class="text-2xl font-extrabold tracking-tight" style="font-stretch: 110%">
            {{ profile.name }}
          </p>
          <p class="mt-1 text-sm" :style="{ color: template.vars.muted }">{{ profile.role }}</p>
          <div class="mt-5 grid grid-cols-3 gap-3">
            <figure v-for="(project, index) in profile.projects" :key="project.title">
              <WorkThumb
                :seed="project.seed"
                :title="project.title"
                :tint="template.vars.accent"
                :pattern="index"
                :width="300"
                :height="220"
                frame-class="aspect-[15/11] w-full rounded-[10px]"
              />
              <figcaption class="mt-2 text-[0.72rem] font-semibold">{{ project.title }}</figcaption>
            </figure>
          </div>
          <p
            class="mt-5 inline-block rounded-full px-4 py-1.5 text-[0.75rem] font-bold"
            :style="{ backgroundColor: template.vars.accent, color: template.vars.bg }"
          >
            Commission me
          </p>
        </div>

        <!-- Editorial: big type and hairline rows -->
        <div v-else-if="template.id === 'editorial'">
          <p class="text-[2.4rem] leading-none font-extrabold tracking-tight" style="font-stretch: 114%">
            {{ profile.name }}
          </p>
          <p class="mt-2 text-sm italic" :style="{ color: template.vars.muted }">
            {{ profile.tagline }}
          </p>
          <ul class="mt-6">
            <li
              v-for="project in profile.projects"
              :key="project.title"
              class="flex items-baseline justify-between gap-4 border-t py-3"
              :style="{ borderColor: template.vars.line }"
            >
              <span class="text-base font-bold">{{ project.title }}</span>
              <span class="shrink-0 text-[0.72rem] uppercase" :style="{ color: template.vars.accent }">
                {{ project.tag }}
              </span>
            </li>
          </ul>
        </div>

        <!-- Studio: split with accent block -->
        <div v-else-if="template.id === 'studio'" class="grid gap-4 sm:grid-cols-[2fr_3fr]">
          <div
            class="flex min-h-[280px] flex-col justify-between rounded-[10px] p-5"
            :style="{ backgroundColor: template.vars.accent, color: '#f6f1e3' }"
          >
            <p class="text-xl leading-tight font-extrabold" style="font-stretch: 108%">
              {{ profile.name }}
            </p>
            <div>
              <p class="text-sm opacity-90">{{ profile.role }}</p>
              <p class="mt-1 font-mono text-[0.7rem] opacity-75">{{ profile.handle }}</p>
            </div>
          </div>
          <ul class="flex flex-col gap-3">
            <li
              v-for="(project, index) in profile.projects"
              :key="project.title"
              class="flex items-center gap-3 rounded-[10px] border p-2.5"
              :style="{ borderColor: template.vars.line }"
            >
              <WorkThumb
                :seed="project.seed"
                :title="project.title"
                :tint="template.vars.accent"
                :pattern="index"
                :width="120"
                :height="90"
                frame-class="aspect-[4/3] w-16 shrink-0 rounded-[6px]"
              />
              <span>
                <span class="block text-sm font-bold">{{ project.title }}</span>
                <span class="block text-[0.72rem]" :style="{ color: template.vars.muted }">
                  {{ project.tag }}
                </span>
              </span>
            </li>
          </ul>
        </div>

        <!-- Mono: engineer's plain-text index -->
        <div v-else-if="template.id === 'mono'" class="font-mono">
          <p class="text-lg font-bold">{{ profile.name }}</p>
          <p class="mt-1 text-[0.78rem]" :style="{ color: template.vars.accent }">
            {{ profile.role.toLowerCase() }}
          </p>
          <p class="mt-4 text-[0.75rem]" :style="{ color: template.vars.muted }">
            {{ profile.skills.join(' / ').toLowerCase() }}
          </p>
          <ul class="mt-5 flex flex-col gap-2.5">
            <li v-for="project in profile.projects" :key="project.title" class="text-[0.85rem]">
              <span class="font-bold underline decoration-2 underline-offset-4" :style="{ textDecorationColor: template.vars.accent }">
                {{ project.title }}
              </span>
              <span :style="{ color: template.vars.muted }"> [{{ project.tag.toLowerCase() }}]</span>
            </li>
          </ul>
          <p class="mt-6 border-t pt-3 text-[0.72rem]" :style="{ borderColor: template.vars.line, color: template.vars.muted }">
            {{ profile.location.toLowerCase() }}
          </p>
        </div>

        <!-- Night: dark stage -->
        <div v-else>
          <div class="flex items-baseline justify-between gap-4">
            <p class="text-2xl font-extrabold tracking-tight" style="font-stretch: 110%">
              {{ profile.name }}
            </p>
            <p class="shrink-0 font-mono text-[0.72rem]" :style="{ color: template.vars.accent }">
              {{ profile.handle }}
            </p>
          </div>
          <div class="mt-5 grid grid-cols-2 gap-3">
            <figure v-for="(project, index) in profile.projects.slice(0, 2)" :key="project.title">
              <WorkThumb
                :seed="project.seed"
                :title="project.title"
                :tint="template.vars.accent"
                :pattern="index + 1"
                :width="360"
                :height="240"
                frame-class="aspect-[3/2] w-full rounded-[10px]"
              />
              <figcaption class="mt-2 flex items-baseline justify-between text-[0.72rem]">
                <span class="font-semibold">{{ project.title }}</span>
                <span :style="{ color: template.vars.muted }">{{ project.tag }}</span>
              </figcaption>
            </figure>
          </div>
          <p class="mt-5 text-sm" :style="{ color: template.vars.muted }">{{ profile.tagline }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.site-swap-enter-active,
.site-swap-leave-active {
  transition: opacity 0.25s var(--ease-out-x);
}

.site-swap-enter-from,
.site-swap-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .site-swap-enter-active,
  .site-swap-leave-active {
    transition: none;
  }
}
</style>
