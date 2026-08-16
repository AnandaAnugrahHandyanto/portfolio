<template>
  <section
    id="about"
    class="py-20 lg:py-32 border-t border-border"
    aria-labelledby="about-title"
  >
    <div class="container-custom">
      <header class="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
        <h2
          id="about-title"
          class="font-sans font-light text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-text animate-slide-up"
        >
          How I Work
        </h2>
        <p class="mt-4 text-lg lg:text-xl text-text-muted animate-slide-up animate-delay-100">
          My engineering approach to building reliable, scalable systems
        </p>
      </header>

      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
        <ArticleCard
          v-for="item in principles"
          :key="item.title"
          :title="item.title"
          :description="item.description"
          :icon="item.icon"
        />
      </div>

      <div class="mt-16 lg:mt-24 max-w-3xl mx-auto">
        <div class="bg-bg-elevated/50 border border-border rounded-2xl p-8 lg:p-10 animate-slide-up animate-delay-200">
          <h3 class="font-sans font-medium text-xl lg:text-2xl text-text mb-6">
            Engineering Philosophy
          </h3>
          <ul class="space-y-4 text-text-muted leading-relaxed">
            <li class="flex items-start gap-3">
              <Check class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>Correctness over speed — never sacrifice reliability for velocity</span>
            </li>
            <li class="flex items-start gap-3">
              <Check class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>Simplicity as a feature — complex systems fail in complex ways</span>
            </li>
            <li class="flex items-start gap-3">
              <Check class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>Maintainability built-in — code is read more than written</span>
            </li>
            <li class="flex items-start gap-3">
              <Check class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>Validate assumptions early — measure twice, cut once</span>
            </li>
            <li class="flex items-start gap-3">
              <Check class="w-5 h-5 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>Explain tradeoffs — every decision has a cost</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import ArticleCard from '~/components/ArticleCard.vue'

const principles = [
  {
    title: 'Understand First',
    description: 'Before writing code, I map the problem space: constraints, edge cases, failure modes. A clear problem definition prevents solving the wrong thing.',
    icon: Check,
  },
  {
    title: 'Root Cause Analysis',
    description: 'Symptoms are not causes. I trace issues to their origin — whether it\'s a race condition, schema mismatch, or architectural debt — then fix at the source.',
    icon: Check,
  },
  {
    title: 'Validate Assumptions',
    description: 'Every decision starts with a hypothesis. I prototype, benchmark, and load-test before committing. Data beats intuition.',
    icon: Check,
  },
  {
    title: 'Explain Tradeoffs',
    description: 'No free lunch in engineering. I document why X over Y: complexity budget, team familiarity, operational burden, scaling ceiling.',
    icon: Check,
  },
  {
    title: 'Avoid Unnecessary Complexity',
    description: 'The best code is the code never written. Stdlib first, native platform features, existing deps. New abstraction only when it pays for itself.',
    icon: Check,
  },
  {
    title: 'Choose Boring Technology',
    description: 'Proven tools with known failure modes. Laravel, Vue, PostgreSQL, Linux — battle-tested stacks that let me focus on product, not infrastructure.',
    icon: Check,
  },
] as const
</script>