<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { PhList, PhX } from '@phosphor-icons/vue'
import { navLinks, primaryCta } from '@/data/site'
import AppButton from '@/components/ui/AppButton.vue'

const scrolled = ref(false)
const menuOpen = ref(false)
const burger = ref<HTMLButtonElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)

let observer: IntersectionObserver | null = null

onMounted(() => {
  const sentinel = document.getElementById('top-sentinel')
  if (!sentinel) return
  observer = new IntersectionObserver(
    (entries) => {
      scrolled.value = entries.some((entry) => !entry.isIntersecting)
    },
    { threshold: 0 },
  )
  observer.observe(sentinel)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  document.documentElement.classList.remove('overflow-hidden')
})

watch(menuOpen, async (open) => {
  document.documentElement.classList.toggle('overflow-hidden', open)
  await nextTick()
  if (open) closeButton.value?.focus()
  else burger.value?.focus()
})

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300"
    :class="scrolled ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'"
  >
    <div class="container-x flex h-[68px] items-center justify-between gap-6">
      <a href="#top" class="flex items-center gap-2.5" aria-label="LyuHub, back to top">
        <span
          class="flex size-9 items-center justify-center rounded-[10px] bg-amber-500 font-mono text-lg font-bold text-ink-950"
          aria-hidden="true"
        >
          @
        </span>
        <span class="text-xl font-extrabold tracking-tight text-ink-950" style="font-stretch: 112%">
          LyuHub
        </span>
      </a>

      <nav class="hidden items-center gap-7 lg:flex" aria-label="Primary">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-[0.92rem] font-semibold text-charcoal transition-colors hover:text-ink-950"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="hidden lg:block">
        <AppButton href="#join" variant="ink">{{ primaryCta }}</AppButton>
      </div>

      <button
        ref="burger"
        type="button"
        class="flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-ink-950/20 text-ink-950 lg:hidden"
        aria-label="Open menu"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        @click="menuOpen = true"
      >
        <PhList :size="22" aria-hidden="true" />
      </button>
    </div>

    <Transition name="menu-fade">
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="theme-ink fixed inset-0 z-50 flex min-h-dvh flex-col bg-ink-950 lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        @keydown.esc="closeMenu"
      >
        <div class="container-x flex h-[68px] items-center justify-between">
          <span class="flex items-center gap-2.5">
            <span
              class="flex size-9 items-center justify-center rounded-[10px] bg-amber-500 font-mono text-lg font-bold text-ink-950"
              aria-hidden="true"
            >
              @
            </span>
            <span class="text-xl font-extrabold tracking-tight text-cream" style="font-stretch: 112%">
              LyuHub
            </span>
          </span>
          <button
            ref="closeButton"
            type="button"
            class="flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-cream/30 text-cream"
            aria-label="Close menu"
            @click="closeMenu"
          >
            <PhX :size="20" aria-hidden="true" />
          </button>
        </div>
        <nav class="container-x mt-8 flex flex-col gap-2" aria-label="Primary mobile">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="border-b border-ink-line py-4 text-2xl font-bold text-cream transition-colors hover:text-amber-300"
            style="font-stretch: 108%"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </nav>
        <div class="container-x mt-10">
          <AppButton href="#join" variant="amber" size="lg" @click="closeMenu">{{ primaryCta }}</AppButton>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.25s var(--ease-out-x);
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .menu-fade-enter-active,
  .menu-fade-leave-active {
    transition: none;
  }
}
</style>
