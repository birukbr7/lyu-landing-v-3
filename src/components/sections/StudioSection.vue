<script setup lang="ts">
import { ref } from 'vue'
import { PhPlus, PhX } from '@phosphor-icons/vue'
import DragList from '@/components/demos/DragList.vue'

/** Live resume-builder demo, prefilled with @birukcode's data. */
const name = ref('Biruk Tadesse')
const headline = ref('Full-stack engineer')
const skills = ref(['TypeScript', 'Vue & Node', 'Design systems'])
const newSkill = ref('')
const sectionOrder = ref(['Experience', 'Projects', 'Skills', 'Education'])

const experience = [
  { role: 'Full-stack engineer', org: 'Vetra Health', span: '2024 to now' },
  { role: 'Frontend engineer', org: 'Anbessa Labs', span: '2021 to 2024' },
]
const projects = ['Mesob, a restaurant POS', 'Sheger transit map', 'Kroma color tooling']
const education = { school: 'Addis Ababa University', degree: 'BSc, Software Engineering', span: '2017 to 2021' }

function addSkill() {
  const value = newSkill.value.trim()
  if (!value || skills.value.length >= 6) return
  if (!skills.value.some((skill) => skill.toLowerCase() === value.toLowerCase())) {
    skills.value.push(value)
  }
  newSkill.value = ''
}

function removeSkill(skill: string) {
  skills.value = skills.value.filter((item) => item !== skill)
}
</script>

<template>
  <section id="studio" class="scroll-mt-16 py-24 sm:py-28" aria-labelledby="studio-heading">
    <div class="container-x">
      <h2 id="studio-heading" v-reveal class="type-h2 max-w-[18ch] text-ink-950">
        Watch a resume assemble itself.
      </h2>
      <p v-reveal="80" class="prose-lede mt-5 max-w-[36rem] text-charcoal-soft">
        Fill a field, drag a section, watch the preview update live. Resumes here stay alive
        instead of stuck in files.
      </p>

      <div class="mt-12 grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-14">
        <div v-reveal>
          <div class="flex flex-col gap-5">
            <div class="flex flex-col gap-2">
              <label for="studio-name" class="text-sm font-bold text-ink-950">Name</label>
              <input
                id="studio-name"
                v-model="name"
                type="text"
                maxlength="40"
                autocomplete="off"
                placeholder="Your name"
                class="h-11 rounded-[10px] border-2 border-line bg-[#fffcf4] px-4 text-[0.95rem] text-ink-950 placeholder:text-charcoal-soft/70 focus:border-ink-950 focus:outline-none"
              />
            </div>

            <div class="flex flex-col gap-2">
              <label for="studio-headline" class="text-sm font-bold text-ink-950">Headline</label>
              <input
                id="studio-headline"
                v-model="headline"
                type="text"
                maxlength="60"
                autocomplete="off"
                placeholder="What you do"
                class="h-11 rounded-[10px] border-2 border-line bg-[#fffcf4] px-4 text-[0.95rem] text-ink-950 placeholder:text-charcoal-soft/70 focus:border-ink-950 focus:outline-none"
              />
            </div>

            <form class="flex flex-col gap-2" @submit.prevent="addSkill">
              <label for="studio-skill" class="text-sm font-bold text-ink-950">Skills</label>
              <div class="flex gap-2">
                <input
                  id="studio-skill"
                  v-model="newSkill"
                  type="text"
                  maxlength="24"
                  autocomplete="off"
                  placeholder="Add a skill"
                  class="h-11 grow rounded-[10px] border-2 border-line bg-[#fffcf4] px-4 text-[0.95rem] text-ink-950 placeholder:text-charcoal-soft/70 focus:border-ink-950 focus:outline-none"
                />
                <button
                  type="submit"
                  class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink-950 text-cream transition-colors hover:bg-ink-700"
                  aria-label="Add skill"
                >
                  <PhPlus :size="18" aria-hidden="true" />
                </button>
              </div>
              <p class="text-[0.78rem] text-charcoal-soft">Press enter to add it, up to six.</p>
              <ul class="mt-1 flex flex-wrap gap-2" aria-label="Current skills">
                <li
                  v-for="skill in skills"
                  :key="skill"
                  class="flex items-center gap-1.5 rounded-full bg-paper-deep py-1.5 pr-2 pl-3.5 text-[0.8rem] font-semibold text-ink-950"
                >
                  {{ skill }}
                  <button
                    type="button"
                    class="flex size-5 cursor-pointer items-center justify-center rounded-full text-charcoal-soft transition-colors hover:bg-line hover:text-ink-950"
                    :aria-label="`Remove ${skill}`"
                    @click="removeSkill(skill)"
                  >
                    <PhX :size="11" aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </form>

            <div class="mt-2 flex flex-col gap-2">
              <p class="text-sm font-bold text-ink-950">Section order</p>
              <p class="text-[0.78rem] text-charcoal-soft">
                Drag rows, or use the arrows. The sheet follows.
              </p>
              <DragList v-model="sectionOrder" />
            </div>
          </div>
        </div>

        <div v-reveal="120" aria-label="Live resume preview">
          <div
            class="rounded-2xl border border-line bg-[#fffcf4] p-7 shadow-[0_30px_70px_-34px_rgba(10,20,36,0.4)] sm:p-9"
          >
            <p class="text-[1.7rem] leading-tight font-extrabold text-ink-950" style="font-stretch: 110%">
              {{ name.trim() || 'Your name' }}
            </p>
            <p class="mt-1 font-semibold text-amber-700">{{ headline.trim() || 'What you do' }}</p>
            <p class="mt-1 font-mono text-[0.72rem] text-charcoal-soft">
              lyuhub.me/@birukcode
            </p>

            <div class="mt-6 flex flex-col gap-6 border-t-2 border-ink-950 pt-6">
              <template v-for="section in sectionOrder" :key="section">
                <div v-if="section === 'Experience'">
                  <p class="text-[0.72rem] font-bold tracking-wide text-charcoal-soft uppercase">Experience</p>
                  <ul class="mt-2.5 flex flex-col gap-3">
                    <li v-for="entry in experience" :key="entry.org">
                      <p class="text-sm font-bold text-ink-950">{{ entry.role }}</p>
                      <p class="text-[0.78rem] text-charcoal-soft">{{ entry.org }}, {{ entry.span }}</p>
                    </li>
                  </ul>
                </div>

                <div v-else-if="section === 'Projects'">
                  <p class="text-[0.72rem] font-bold tracking-wide text-charcoal-soft uppercase">Projects</p>
                  <ul class="mt-2.5 flex flex-col gap-1.5">
                    <li v-for="project in projects" :key="project" class="text-sm text-charcoal">
                      {{ project }}
                    </li>
                  </ul>
                </div>

                <div v-else-if="section === 'Skills'">
                  <p class="text-[0.72rem] font-bold tracking-wide text-charcoal-soft uppercase">Skills</p>
                  <p v-if="skills.length === 0" class="mt-2.5 text-sm text-charcoal-soft italic">
                    Add a skill on the left and it lands here.
                  </p>
                  <ul v-else class="mt-2.5 flex flex-wrap gap-x-1.5 gap-y-1">
                    <li
                      v-for="(skill, index) in skills"
                      :key="skill"
                      class="text-sm text-charcoal"
                    >
                      {{ skill }}<span v-if="index < skills.length - 1" aria-hidden="true">,</span>
                    </li>
                  </ul>
                </div>

                <div v-else>
                  <p class="text-[0.72rem] font-bold tracking-wide text-charcoal-soft uppercase">Education</p>
                  <p class="mt-2.5 text-sm font-bold text-ink-950">{{ education.degree }}</p>
                  <p class="text-[0.78rem] text-charcoal-soft">{{ education.school }}, {{ education.span }}</p>
                </div>
              </template>
            </div>
          </div>
          <p class="mt-4 text-center text-[0.78rem] text-charcoal-soft">
            This is the live preview, exactly what exports to PDF or publishes to the handle.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
