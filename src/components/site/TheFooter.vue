<script setup lang="ts">
import { PhGithubLogo, PhInstagramLogo, PhLinkedinLogo, PhXLogo } from '@phosphor-icons/vue'
import { footerColumns } from '@/data/site'

const socials = [
  { label: 'LyuHub on X', icon: PhXLogo },
  { label: 'LyuHub on Instagram', icon: PhInstagramLogo },
  { label: 'LyuHub on LinkedIn', icon: PhLinkedinLogo },
  { label: 'LyuHub on GitHub', icon: PhGithubLogo },
]
</script>

<template>
  <footer class="theme-ink bg-ink-950 text-cream">
    <div class="container-x border-t border-ink-line pt-16 pb-10">
      <div class="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <span class="flex items-center gap-2.5">
            <span
              class="flex size-9 items-center justify-center rounded-[10px] bg-amber-500 font-mono text-lg font-bold text-ink-950"
              aria-hidden="true"
            >
              @
            </span>
            <span class="text-xl font-extrabold tracking-tight" style="font-stretch: 112%">LyuHub</span>
          </span>
          <p class="mt-4 max-w-[36ch] leading-relaxed text-cream-soft">
            One connected place to build, publish, and grow every version of your digital identity.
          </p>
          <ul class="mt-6 flex gap-3">
            <li v-for="social in socials" :key="social.label">
              <a
                href="#top"
                class="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-amber-400 hover:text-amber-300"
                :aria-label="social.label"
              >
                <component :is="social.icon" :size="18" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <nav v-for="column in footerColumns" :key="column.title" :aria-label="column.title">
            <p class="font-mono text-[0.72rem] font-bold tracking-[0.14em] text-cream-soft uppercase">
              {{ column.title }}
            </p>
            <ul class="mt-4 flex flex-col gap-2.5">
              <li v-for="link in column.links" :key="link">
                <a href="#top" class="text-[0.92rem] text-cream transition-colors hover:text-amber-300">
                  {{ link }}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col gap-4 border-t border-ink-line pt-6 text-[0.82rem] text-cream-soft sm:flex-row sm:items-center sm:justify-between"
      >
        <p>&copy; 2026 LyuHub. All rights reserved.</p>
        <p class="flex gap-6">
          <a href="#top" class="transition-colors hover:text-cream">Privacy</a>
          <a href="#top" class="transition-colors hover:text-cream">Terms</a>
          <a href="#top" class="transition-colors hover:text-cream">Accessibility</a>
        </p>
      </div>
    </div>
  </footer>
</template>
