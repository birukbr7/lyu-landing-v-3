<script setup lang="ts">
import { primaryCta } from '@/data/site'
import AppButton from '@/components/ui/AppButton.vue'
</script>

<template>
  <section
    id="join"
    class="theme-ink relative scroll-mt-16 overflow-hidden bg-ink-950 py-28 text-cream sm:py-36"
    aria-labelledby="join-heading"
  >
    <span
      class="pointer-events-none absolute -bottom-40 -left-10 font-mono text-[30rem] leading-none text-ink-900 select-none"
      aria-hidden="true"
    >
      @
    </span>

    <div class="container-x relative">
      <h2 id="join-heading" v-reveal class="type-hero max-w-[14ch] pb-1">
        Your hub is <em class="text-amber-400 italic leading-[1.1]">waiting.</em>
      </h2>
      <p v-reveal="80" class="prose-lede mt-6 max-w-[34rem] text-cream-soft">
        Claim your handle, shape your identities, and publish in an afternoon. Free for personal
        accounts.
      </p>
      <div v-reveal="150" class="mt-10">
        <AppButton href="#top" variant="amber" size="lg">{{ primaryCta }}</AppButton>
      </div>
    </div>
  </section>
</template>
