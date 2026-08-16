<template>
  <section
    id="experience"
    class="py-20 lg:py-32 border-t border-border"
    aria-labelledby="experience-title"
  >
    <div class="container-custom">
      <header class="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
        <h2
          id="experience-title"
          class="font-sans font-light text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-text animate-slide-up"
        >
          Experience
        </h2>
        <p class="mt-4 text-lg lg:text-xl text-text-muted animate-slide-up animate-delay-100">
          Engineering journey and contributions
        </p>
      </header>

      <div class="max-w-3xl mx-auto">
        <Timeline
          v-for="(item, index) in timeline"
          :key="item.id"
          :item="item"
          :index="index"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Timeline from '~/components/Timeline.vue'

const timeline = [
  {
    id: '1',
    period: '2023 — Present',
    title: 'Senior Software Engineer',
    company: 'Freelance / Contract',
    description: 'Building production-grade web applications for clients across fintech, edtech, and SaaS. End-to-end ownership: architecture, development, deployment, observability. Stack: Laravel, Vue/Nuxt, PostgreSQL, Docker, GitHub Actions.',
    type: 'work',
  },
  {
    id: '2',
    period: '2022 — 2023',
    title: 'Backend Engineer',
    company: 'Tech Startup',
    description: 'Designed and maintained REST/GraphQL APIs serving 100k+ daily requests. Optimized database queries (80% latency reduction), implemented caching layer with Redis, built CI/CD pipelines. Laravel, MySQL, Docker, Kubernetes.',
    type: 'work',
  },
  {
    id: '3',
    period: '2021 — Present',
    title: 'Open Source Contributor',
    company: 'Community',
    description: 'Maintainer of Laravel packages and Nuxt modules. Contributor to LineageOS device trees. Regular speaker at local dev meetups. 50+ merged PRs across Laravel, Vue, and Android ecosystems.',
    type: 'oss',
  },
  {
    id: '4',
    period: '2020 — 2022',
    title: 'Full Stack Developer',
    company: 'Digital Agency',
    description: 'Delivered 20+ client projects: e-commerce, CMS, dashboards, mobile APIs. Introduced testing standards, code review process, and deployment automation. PHP, Vue, MySQL, AWS, Linux.',
    type: 'work',
  },
] as const
</script>