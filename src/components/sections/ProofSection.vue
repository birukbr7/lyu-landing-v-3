<script setup lang="ts">
import { stats, testimonials } from '@/data/site'
import StatNumber from '@/components/demos/StatNumber.vue'
import MonogramAvatar from '@/components/ui/MonogramAvatar.vue'

const featured = testimonials.find((testimonial) => testimonial.featured) ?? testimonials[0]!
const others = testimonials.filter((testimonial) => testimonial !== featured)
</script>

<template>
  <section class="border-y border-line bg-paper py-24 sm:py-28" aria-labelledby="proof-heading">
    <div class="container-x">
      <h2 id="proof-heading" v-reveal class="type-h2 max-w-[16ch] text-ink-950">
        People are already living here.
      </h2>

      <div class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          v-reveal="index * 90"
          :class="index % 2 === 1 ? 'lg:mt-10' : ''"
        >
          <StatNumber :value="stat.value" :suffix="stat.suffix" :label="stat.label" />
        </div>
      </div>

      <div class="mt-20 grid gap-10 lg:grid-cols-12">
        <figure v-reveal class="lg:col-span-7">
          <blockquote>
            <p
              class="max-w-[24ch] text-[clamp(1.35rem,2.6vw,2rem)] leading-snug font-bold tracking-tight text-ink-950"
              style="font-stretch: 108%"
            >
              &ldquo;{{ featured.quote }}&rdquo;
            </p>
          </blockquote>
          <figcaption class="mt-6 flex items-center gap-3">
            <MonogramAvatar :initials="featured.initials" :tint="featured.tint" />
            <span>
              <span class="block font-bold text-ink-950">{{ featured.name }}</span>
              <span class="block text-sm text-charcoal-soft">{{ featured.role }}</span>
            </span>
          </figcaption>
        </figure>

        <div class="flex flex-col justify-center gap-10 lg:col-span-5">
          <figure
            v-for="(testimonial, index) in others"
            :key="testimonial.name"
            v-reveal="index * 90"
            class="border-l-2 border-amber-500 pl-6"
          >
            <blockquote>
              <p class="leading-relaxed text-charcoal">&ldquo;{{ testimonial.quote }}&rdquo;</p>
            </blockquote>
            <figcaption class="mt-4 flex items-center gap-3">
              <MonogramAvatar :initials="testimonial.initials" :tint="testimonial.tint" size="sm" />
              <span class="text-sm">
                <span class="font-bold text-ink-950">{{ testimonial.name }}</span>
                <span class="text-charcoal-soft">, {{ testimonial.role }}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
