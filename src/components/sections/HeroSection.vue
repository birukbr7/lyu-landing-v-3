<script setup lang="ts">
import { computed, ref } from 'vue'
import { handleProfiles, profileById, type HandleId } from '@/data/profiles'
import { primaryCta } from '@/data/site'
import AppButton from '@/components/ui/AppButton.vue'
import HandleTabs from '@/components/demos/HandleTabs.vue'
import ProfileCard from '@/components/demos/ProfileCard.vue'

const activeId = ref<HandleId>('art')
const activeProfile = computed(() => profileById(activeId.value))
</script>

<template>
  <section class="relative overflow-hidden" aria-labelledby="hero-heading">
    <span
      class="pointer-events-none absolute -top-24 -right-16 font-mono text-[24rem] leading-none text-paper-deep select-none lg:text-[34rem]"
      aria-hidden="true"
    >
      @
    </span>

    <div class="container-x relative grid items-center gap-12 pt-28 pb-16 sm:pb-20 lg:grid-cols-12 lg:gap-8 lg:pt-36 lg:pb-24">
      <div class="lg:col-span-7">
        <h1 id="hero-heading" v-reveal class="type-hero pb-1 text-ink-950">
          Be <em class="hl-amber px-1 italic leading-[1.1]">everyone</em><br />
          you are.
        </h1>
        <p v-reveal="90" class="prose-lede mt-6 max-w-[32rem] text-charcoal-soft">
          LyuHub is one connected place to build your profiles, resumes, portfolios, and websites,
          then grow them together.
        </p>
        <div v-reveal="160" class="mt-9 flex flex-wrap items-center gap-4">
          <AppButton href="#join" variant="amber" size="lg">{{ primaryCta }}</AppButton>
          <AppButton href="#system" variant="outline" size="lg">See it in action</AppButton>
        </div>
      </div>

      <div v-reveal="220" class="lg:col-span-5">
        <p class="mb-3 text-sm font-semibold text-charcoal-soft">
          One person, three public identities. Try them:
        </p>
        <HandleTabs
          v-model="activeId"
          :profiles="handleProfiles"
          controls="hero-profile-panel"
        />
        <div
          id="hero-profile-panel"
          role="tabpanel"
          :aria-labelledby="`handle-tab-${activeId}`"
          class="mt-4"
        >
          <ProfileCard :profile="activeProfile" />
        </div>
        <p class="sr-only" role="status" aria-live="polite">
          Showing profile {{ activeProfile.handle }}, {{ activeProfile.role }}
        </p>
      </div>
    </div>
  </section>
</template>
