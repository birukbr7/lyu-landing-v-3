<script setup lang="ts">
import { PhAsterisk } from '@phosphor-icons/vue'
import { patchworkTools } from '@/data/site'
</script>

<template>
  <section class="py-20 sm:py-24" aria-labelledby="patchwork-heading">
    <div class="container-x">
      <h2 id="patchwork-heading" v-reveal class="type-h2 max-w-[16ch] text-ink-950">
        Stop stitching yourself together.
      </h2>
      <p v-reveal="80" class="prose-lede mt-5 max-w-[36rem] text-charcoal-soft">
        A portfolio here, a resume there, a website somewhere else. LyuHub replaces the patchwork
        with one connected home.
      </p>
    </div>

    <p class="sr-only">
      Tools LyuHub replaces: {{ patchworkTools.join(', ') }}.
    </p>

    <div v-reveal="140" class="mt-12 -rotate-1">
      <div class="marquee border-y-2 border-ink-950 bg-paper-deep py-4" aria-hidden="true">
        <div v-for="clone in [0, 1]" :key="clone" class="marquee-track items-center">
          <span
            v-for="tool in patchworkTools"
            :key="`${clone}-${tool}`"
            class="flex shrink-0 items-center"
          >
            <span
              class="px-6 font-mono text-sm font-bold tracking-[0.08em] text-charcoal-soft uppercase line-through decoration-amber-600 decoration-2"
            >
              {{ tool }}
            </span>
            <PhAsterisk :size="14" class="shrink-0 text-amber-600" />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
