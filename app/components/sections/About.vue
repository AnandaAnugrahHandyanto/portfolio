<template>
  <section
    id="about"
    class="py-20 sm:py-28 lg:py-36 border-b border-border bg-bg-elevated/40"
    aria-labelledby="about-title"
  >
    <div class="container-editorial">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Sticky left editorial column -->
        <div class="lg:col-span-5 lg:sticky lg:top-28" data-reveal>
          <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
            {{ t.about.eyebrow }}
          </p>
          <h2
            id="about-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text leading-[1.08]"
          >
            {{ t.about.title }}
          </h2>
          <p class="mt-5 text-base sm:text-lg text-text-muted leading-relaxed">
            {{ t.about.subtitle }}
          </p>

          <div class="mt-10 pt-8 border-t border-border">
            <h3 class="font-display font-semibold text-sm uppercase tracking-wider text-text mb-5">
              {{ t.about.philosophyTitle }}
            </h3>
            <ul class="space-y-3.5 text-sm text-text-muted leading-relaxed">
              <li v-for="rule in philosophy" :key="rule.lead" class="flex items-start gap-3">
                <span class="font-mono-meta text-xs text-accent mt-0.5" aria-hidden="true">/</span>
                <span>
                  <strong class="text-text font-medium">{{ rule.lead }}:</strong> {{ rule.detail }}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right column: Numbered architectural 3D glass manifesto cards -->
        <div class="lg:col-span-7 space-y-4">
          <article
            v-for="(item, index) in principles"
            :key="item.title"
            class="group glass-window tilt-3d rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-7 items-start"
            data-tilt-max="4"
            data-reveal
            :style="{ '--reveal-delay': `${index * 60}ms` }"
          >
            <span class="font-mono-meta text-xs sm:text-sm text-text-muted group-hover:text-accent transition-colors shrink-0 pt-1">
              0{{ index + 1 }}
            </span>
            <div class="space-y-2.5 group-hover:translate-x-1 transition-transform duration-300 ease-out">
              <h3 class="font-display font-bold text-xl sm:text-2xl text-text tracking-tight">
                {{ item.title }}
              </h3>
              <p class="text-sm sm:text-base text-text-muted leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const philosophy = [
  { lead: 'Correctness over speed', detail: 'never sacrifice reliability for velocity.' },
  { lead: 'Simplicity as a feature', detail: 'complex systems fail in complex ways.' },
  { lead: 'Maintainability built-in', detail: 'code is read far more often than it is written.' },
  { lead: 'Validate assumptions early', detail: 'measure twice, cut once.' },
  { lead: 'Explain tradeoffs', detail: 'every architectural decision carries a cost.' },
] as const

const principles = [
  {
    title: 'Understand First',
    description:
      'Before writing code, I map the problem space: constraints, edge cases, and failure modes. A clear problem definition prevents solving the wrong thing.',
  },
  {
    title: 'Root Cause Analysis',
    description:
      'Symptoms are not causes. I trace issues to their origin, whether a race condition, schema mismatch, or architectural debt, then fix them at the source.',
  },
  {
    title: 'Validate Assumptions',
    description:
      'Every decision starts with a hypothesis. I prototype, benchmark, and load-test before committing. Data beats intuition.',
  },
  {
    title: 'Explain Tradeoffs',
    description:
      'No free lunch in engineering. I document why X over Y: complexity budget, team familiarity, operational burden, and scaling ceiling.',
  },
  {
    title: 'Avoid Unnecessary Complexity',
    description:
      'The best code is the code never written. Standard library first, native platform features, existing dependencies. New abstraction only when it pays for itself.',
  },
  {
    title: 'Choose Boring Technology',
    description:
      'Proven tools with known failure modes. Laravel, Vue, PostgreSQL, and Linux are battle-tested stacks that let me focus on product rather than infrastructure.',
  },
] as const
</script>
