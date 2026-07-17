<script setup lang="ts">
import { computed, ref } from 'vue'
import { profileById } from '@/data/profiles'
import { siteTemplates, type TemplateLayout } from '@/data/templates'
import MiniSite from '@/components/demos/MiniSite.vue'
import TemplateRail from '@/components/demos/TemplateRail.vue'

const activeTemplateId = ref<TemplateLayout>('gallery')
const profile = profileById('art')

const activeTemplate = computed(
  () => siteTemplates.find((template) => template.id === activeTemplateId.value) ?? siteTemplates[0]!,
)
</script>

<template>
  <section
    id="templates"
    class="scroll-mt-16 bg-paper-deep py-24 sm:py-28"
    aria-labelledby="templates-heading"
  >
    <div class="container-x">
      <div class="grid items-end gap-6 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <h2 id="templates-heading" v-reveal class="type-h2 max-w-[16ch] text-ink-950">
            One portfolio. Five personalities.
          </h2>
          <p v-reveal="80" class="prose-lede mt-5 max-w-[36rem] text-charcoal-soft">
            Pick a template and the same handle re-publishes instantly: same projects, new voice.
            Swap any time without breaking links.
          </p>
        </div>
      </div>

      <div v-reveal class="mt-12">
        <MiniSite :profile="profile" :template="activeTemplate" />
        <p class="sr-only" role="status" aria-live="polite">
          Previewing the {{ activeTemplate.name }} template
        </p>
      </div>

      <div v-reveal="100" class="mt-6">
        <TemplateRail v-model="activeTemplateId" :templates="siteTemplates" />
      </div>
    </div>
  </section>
</template>
