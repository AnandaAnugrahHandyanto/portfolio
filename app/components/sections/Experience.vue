<template>
  <section
    id="experience"
    class="py-20 sm:py-28 lg:py-36 border-b border-border bg-bg-elevated/40"
    aria-labelledby="experience-title"
  >
    <div class="container-editorial">
      <div class="max-w-3xl mb-14 lg:mb-20" data-reveal>
        <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
          {{ t.experience.eyebrow }}
        </p>
        <h2
          id="experience-title"
          class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
        >
          {{ t.experience.title }}
        </h2>
      </div>

      <!-- Swiss Editorial 3D Glass Ledger -->
      <div class="space-y-4">
        <article
          v-for="(item, index) in timeline"
          :key="item.id"
          class="group glass-window tilt-3d rounded-2xl grid md:grid-cols-12 gap-4 md:gap-8 p-6 sm:p-8 items-start"
          data-tilt-max="4"
          data-reveal
          :style="{ '--reveal-delay': `${index * 70}ms` }"
        >
          <div class="md:col-span-3 flex md:flex-col items-baseline justify-between gap-2">
            <span class="font-mono-meta text-xs sm:text-sm text-text font-medium">
              {{ item.period }}
            </span>
            <span class="font-mono-meta text-xs text-text-muted uppercase tracking-wide">
              {{ item.type === 'oss' ? t.experience.oss : t.experience.industry }}
            </span>
          </div>

          <div class="md:col-span-4">
            <h3 class="font-display font-bold text-xl sm:text-2xl text-text tracking-tight group-hover:text-accent transition-colors duration-200">
              {{ item.title }}
            </h3>
            <p class="text-sm font-medium text-text-muted mt-1">
              {{ item.company }}
            </p>
          </div>

          <div class="md:col-span-5">
            <p class="text-sm sm:text-base text-text-muted leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const timeline = [
  {
    id: '1',
    period: '2023 to Present',
    title: 'Senior Software Engineer',
    company: 'Freelance / Contract',
    description:
      'Building production-grade web applications for clients across fintech, edtech, and SaaS. End-to-end ownership covering architecture, development, deployment, and observability with Laravel, Vue/Nuxt, PostgreSQL, Docker, and GitHub Actions.',
    type: 'work',
  },
  {
    id: '2',
    period: '2022 to 2023',
    title: 'Backend Engineer',
    company: 'Tech Startup',
    description:
      'Designed and maintained REST and GraphQL APIs serving high-volume daily traffic. Optimized database queries, implemented Redis caching layers, and built CI/CD pipelines using Laravel, MySQL, Docker, and Kubernetes.',
    type: 'work',
  },
  {
    id: '3',
    period: '2021 to Present',
    title: 'Open Source Contributor',
    company: 'Community',
    description:
      'Maintainer of Laravel packages and Nuxt modules. Contributor to LineageOS device trees and regular speaker at local developer meetups across Laravel, Vue, and Android ecosystems.',
    type: 'oss',
  },
  {
    id: '4',
    period: '2020 to 2022',
    title: 'Full Stack Developer',
    company: 'Digital Agency',
    description:
      'Delivered client web projects including e-commerce, CMS, dashboards, and mobile APIs. Introduced testing standards, code review workflows, and deployment automation with PHP, Vue, MySQL, AWS, and Linux.',
    type: 'work',
  },
] as const
</script>
