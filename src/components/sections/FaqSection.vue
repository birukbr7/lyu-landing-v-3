<script setup lang="ts">
import { ref } from 'vue'
import { faqs } from '@/data/site'
import AccordionItem from '@/components/ui/AccordionItem.vue'

const openIndex = ref<number | null>(null)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="scroll-mt-16 py-24 sm:py-28" aria-labelledby="faq-heading">
    <div class="container-x grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <h2 id="faq-heading" v-reveal class="type-h2 text-ink-950">Questions, answered.</h2>
        <p v-reveal="80" class="mt-5 leading-relaxed text-charcoal-soft">
          Anything else, write to
          <a
            href="mailto:hello@lyuhub.com"
            class="font-semibold text-ink-950 underline decoration-amber-500 decoration-2 underline-offset-4 transition-colors hover:text-amber-700"
          >
            hello@lyuhub.com
          </a>
        </p>
      </div>
      <div v-reveal="120" class="border-t border-line lg:col-span-8">
        <AccordionItem
          v-for="(faq, index) in faqs"
          :key="faq.q"
          :question="faq.q"
          :answer="faq.a"
          :open="openIndex === index"
          @toggle="toggle(index)"
        />
      </div>
    </div>
  </section>
</template>
