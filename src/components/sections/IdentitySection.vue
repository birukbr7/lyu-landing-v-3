<script setup lang="ts">
import { computed, ref } from 'vue'
import { PhBuildings, PhEye, PhLockSimple, PhUser } from '@phosphor-icons/vue'
import { handleProfiles, orgWorkspace, profileById, type HandleId } from '@/data/profiles'
import MonogramAvatar from '@/components/ui/MonogramAvatar.vue'
import WorkThumb from '@/components/ui/WorkThumb.vue'

const activeId = ref<HandleId>('code')
const activeProfile = computed(() => profileById(activeId.value))

/** The company handle's ink accent vanishes on the dark panel; lighten it there. */
const panelAccent = computed(() =>
  activeProfile.value.accent === '#1f3a66' ? '#8fa7c9' : activeProfile.value.accent,
)

const handleRefs = ref<(HTMLButtonElement | null)[]>([])

function onHandleKeydown(event: KeyboardEvent, index: number) {
  const count = handleProfiles.length
  let next: number | null = null
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % count
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + count) % count
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = count - 1
  if (next === null) return
  event.preventDefault()
  const target = handleProfiles[next]
  if (!target) return
  activeId.value = target.id
  handleRefs.value[next]?.focus()
}

type ViewMode = 'personal' | 'company'
const view = ref<ViewMode>('personal')

const initials = computed(() =>
  activeProfile.value.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2),
)
</script>

<template>
  <section
    id="system"
    class="theme-ink scroll-mt-16 bg-ink-950 py-24 text-cream sm:py-28"
    aria-labelledby="system-heading"
  >
    <div class="container-x">
      <p v-reveal class="kicker text-amber-400">The multi-profile system</p>
      <h2 id="system-heading" v-reveal="60" class="type-h2 mt-4 max-w-[14ch]">
        Three handles. One Biruk.
      </h2>
      <p v-reveal="120" class="prose-lede mt-5 max-w-[38rem] text-cream-soft">
        Every LyuHub account can hold many public identities. Each handle carries its own resume,
        portfolio, mini-site, theme, and audience.
      </p>

      <div class="mt-14 grid gap-10 lg:grid-cols-12">
        <div v-reveal class="lg:col-span-5">
          <div role="tablist" aria-label="Biruk's handles" aria-orientation="vertical" class="flex flex-col gap-3">
            <button
              v-for="(profile, index) in handleProfiles"
              :id="`system-tab-${profile.id}`"
              :key="profile.id"
              :ref="(el) => (handleRefs[index] = el as HTMLButtonElement | null)"
              role="tab"
              type="button"
              :aria-selected="profile.id === activeId"
              aria-controls="system-panel"
              :tabindex="profile.id === activeId ? 0 : -1"
              class="cursor-pointer rounded-2xl border-2 p-5 text-left transition-[background-color,border-color] duration-200"
              :class="
                profile.id === activeId
                  ? 'border-amber-500 bg-ink-900'
                  : 'border-ink-line bg-transparent hover:border-ink-400'
              "
              @click="activeId = profile.id"
              @keydown="onHandleKeydown($event, index)"
            >
              <span class="flex items-center justify-between gap-3">
                <span class="font-mono text-lg font-bold break-all">
                  <span class="text-amber-400" aria-hidden="true">@</span>{{ profile.handle.slice(1) }}
                </span>
                <span
                  class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cream/20 px-2.5 py-1 text-[0.68rem] font-semibold text-cream-soft"
                >
                  <PhLockSimple v-if="profile.visibility === 'Company only'" :size="12" aria-hidden="true" />
                  <PhEye v-else :size="12" aria-hidden="true" />
                  {{ profile.visibility }}
                </span>
              </span>
              <span class="mt-1.5 block text-sm text-cream-soft">{{ profile.role }}</span>
            </button>
          </div>

          <p v-reveal class="mt-8 max-w-[34rem] border-l-2 border-amber-500 pl-5 leading-relaxed text-cream">
            A recruiter reading <span class="font-mono font-bold">@birukcode</span> never meets
            <span class="font-mono font-bold">@birukart</span>. Your identities stay separate until
            you choose to link them.
          </p>
        </div>

        <div
          id="system-panel"
          v-reveal="100"
          role="tabpanel"
          :aria-labelledby="`system-tab-${activeId}`"
          class="lg:col-span-7"
        >
          <Transition name="panel-swap" mode="out-in">
            <article :key="activeProfile.id" class="rounded-2xl bg-ink-900 p-6 sm:p-8">
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <MonogramAvatar :initials="initials" :tint="activeProfile.accent" size="lg" />
                  <div>
                    <p class="text-lg font-bold" style="font-stretch: 106%">{{ activeProfile.name }}</p>
                    <p class="text-sm text-cream-soft">{{ activeProfile.role }}</p>
                  </div>
                </div>
                <span class="rounded-full bg-ink-800 px-3.5 py-1.5 font-mono text-[0.72rem] font-bold text-cream">
                  lyuhub.me/{{ activeProfile.handle }}
                </span>
              </div>

              <div class="mt-7 grid gap-8 sm:grid-cols-2">
                <div>
                  <p class="text-[0.72rem] font-bold tracking-wide text-cream-soft uppercase">
                    Resume, tailored to this handle
                  </p>
                  <ul class="mt-3 flex flex-col gap-4">
                    <li
                      v-for="entry in activeProfile.resume"
                      :key="entry.role + entry.org"
                      class="rounded-[10px] border border-ink-line p-4"
                    >
                      <p class="text-sm font-bold">{{ entry.role }}</p>
                      <p class="mt-0.5 text-[0.75rem]" :style="{ color: panelAccent }">
                        {{ entry.org }}, {{ entry.span }}
                      </p>
                      <p class="mt-1.5 text-[0.8rem] leading-relaxed text-cream-soft">{{ entry.note }}</p>
                    </li>
                  </ul>
                </div>
                <div>
                  <p class="text-[0.72rem] font-bold tracking-wide text-cream-soft uppercase">
                    Portfolio, same handle
                  </p>
                  <ul class="mt-3 flex flex-col gap-3">
                    <li
                      v-for="(project, index) in activeProfile.projects"
                      :key="project.title"
                      class="flex items-center gap-3"
                    >
                      <WorkThumb
                        :seed="project.seed"
                        :title="project.title"
                        :tint="panelAccent"
                        :pattern="index"
                        :width="132"
                        :height="96"
                        frame-class="aspect-[11/8] w-[4.4rem] shrink-0 rounded-[10px]"
                      />
                      <span>
                        <span class="block text-sm font-semibold">{{ project.title }}</span>
                        <span class="block text-[0.72rem] text-cream-soft">{{ project.tag }}</span>
                      </span>
                    </li>
                  </ul>
                  <p class="mt-4 text-[0.78rem] text-cream-soft">
                    Published with the {{ activeProfile.siteTemplate }} template.
                  </p>
                </div>
              </div>
            </article>
          </Transition>
          <p class="sr-only" role="status" aria-live="polite">
            Previewing {{ activeProfile.handle }}, {{ activeProfile.role }}
          </p>
        </div>
      </div>

      <div v-reveal class="mt-20 border-t border-ink-line pt-14">
        <h3 class="type-h3 max-w-[30ch]">The same account wears a work badge too.</h3>

        <div
          role="tablist"
          aria-label="Account view"
          class="mt-6 inline-flex rounded-full border-2 border-ink-line p-1"
        >
          <button
            v-for="mode in ['personal', 'company'] as const"
            :id="`view-tab-${mode}`"
            :key="mode"
            role="tab"
            type="button"
            :aria-selected="view === mode"
            aria-controls="view-panel"
            :tabindex="view === mode ? 0 : -1"
            class="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-colors duration-200"
            :class="view === mode ? 'bg-amber-500 text-ink-950' : 'text-cream-soft hover:text-cream'"
            @click="view = mode"
            @keydown.arrow-left.prevent="view = view === 'personal' ? 'company' : 'personal'"
            @keydown.arrow-right.prevent="view = view === 'personal' ? 'company' : 'personal'"
          >
            <PhUser v-if="mode === 'personal'" :size="16" aria-hidden="true" />
            <PhBuildings v-else :size="16" aria-hidden="true" />
            {{ mode === 'personal' ? 'Personal handles' : 'Company workspace' }}
          </button>
        </div>

        <div id="view-panel" role="tabpanel" :aria-labelledby="`view-tab-${view}`" class="mt-8">
          <Transition name="panel-swap" mode="out-in">
            <div v-if="view === 'personal'" key="personal">
              <span class="inline-block rounded-full bg-cream px-4 py-2 text-sm font-bold text-ink-950">
                One LyuHub account
              </span>
              <ul class="mt-2 ml-5 flex flex-col border-l-2 border-ink-line">
                <li
                  v-for="profile in handleProfiles"
                  :key="profile.id"
                  class="flex items-center gap-0 py-2.5"
                >
                  <span class="h-0.5 w-5 shrink-0 bg-ink-line" aria-hidden="true" />
                  <span class="ml-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span class="font-mono text-[0.95rem] font-bold">
                      <span class="text-amber-400" aria-hidden="true">@</span>{{ profile.handle.slice(1) }}
                    </span>
                    <span class="text-sm text-cream-soft">{{ profile.role }}</span>
                    <span class="text-[0.68rem] font-semibold tracking-wide text-cream-soft uppercase">
                      {{ profile.visibility }}
                    </span>
                  </span>
                </li>
              </ul>
              <p class="mt-4 max-w-[44rem] text-sm leading-relaxed text-cream-soft">
                Handles roll up under one login for you, and stay independent for everyone else.
              </p>
            </div>

            <div v-else key="company" class="max-w-3xl rounded-2xl bg-ink-900 p-6 sm:p-8">
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <MonogramAvatar initials="SL" tint="#f7a80e" size="lg" />
                  <div>
                    <p class="text-lg font-bold" style="font-stretch: 106%">{{ orgWorkspace.name }}</p>
                    <p class="font-mono text-[0.78rem] text-cream-soft">{{ orgWorkspace.handle }}</p>
                  </div>
                </div>
                <p class="text-sm text-cream-soft">{{ orgWorkspace.blurb }}</p>
              </div>

              <ul class="mt-7 grid gap-3 sm:grid-cols-2">
                <li
                  v-for="member in orgWorkspace.members"
                  :key="member.handle"
                  class="flex items-center gap-3 rounded-[10px] border border-ink-line p-3"
                >
                  <MonogramAvatar :initials="member.initials" :tint="member.tint" size="sm" />
                  <span class="min-w-0">
                    <span class="block truncate text-sm font-bold">{{ member.name }}</span>
                    <span class="block truncate font-mono text-[0.7rem] text-cream-soft">
                      {{ member.handle }} · {{ member.role }}
                    </span>
                  </span>
                </li>
              </ul>

              <div class="mt-6 flex flex-wrap items-center gap-3">
                <span class="text-[0.78rem] font-bold text-cream-soft">Hiring now:</span>
                <span
                  v-for="role in orgWorkspace.openRoles"
                  :key="role"
                  class="rounded-full border border-amber-500/60 px-3.5 py-1.5 text-[0.75rem] font-semibold text-amber-300"
                >
                  {{ role }}
                </span>
              </div>

              <p class="mt-5 text-sm leading-relaxed text-cream-soft">
                Company profiles like <span class="font-mono font-bold text-cream">@birukcompany1</span>
                live inside the workspace and never leak into personal search results.
              </p>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel-swap-enter-active,
.panel-swap-leave-active {
  transition:
    opacity 0.3s var(--ease-out-x),
    transform 0.3s var(--ease-out-x);
}

.panel-swap-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.panel-swap-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .panel-swap-enter-active,
  .panel-swap-leave-active {
    transition: none;
  }
}
</style>
