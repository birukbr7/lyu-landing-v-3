<script setup lang="ts">
import TheNav from '@/components/site/TheNav.vue'
import TheFooter from '@/components/site/TheFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PatchworkSection from '@/components/sections/PatchworkSection.vue'
import IdentitySection from '@/components/sections/IdentitySection.vue'
import StudioSection from '@/components/sections/StudioSection.vue'
import TemplatesSection from '@/components/sections/TemplatesSection.vue'
import WorkflowSection from '@/components/sections/WorkflowSection.vue'
import EcosystemSection from '@/components/sections/EcosystemSection.vue'
import ProofSection from '@/components/sections/ProofSection.vue'
import FaqSection from '@/components/sections/FaqSection.vue'
import CtaSection from '@/components/sections/CtaSection.vue'
</script>

<template>
  <a
    href="#main"
    class="sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:rounded-full focus:bg-ink-950 focus:px-5 focus:py-3 focus:font-bold focus:text-cream"
  >
    Skip to content
  </a>

  <div id="top-sentinel" class="absolute top-0 h-px w-px" aria-hidden="true" />

  <TheNav />

  <main id="main">
    <HeroSection />
    <PatchworkSection />
    <IdentitySection />
    <StudioSection />
    <TemplatesSection />
    <WorkflowSection />
    <EcosystemSection />
    <ProofSection />
    <FaqSection />
    <CtaSection />
  </main>

  <TheFooter />
</template>
