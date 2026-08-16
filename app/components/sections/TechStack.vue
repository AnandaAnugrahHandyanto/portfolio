<template>
  <section
    id="tech-stack"
    class="py-20 lg:py-32 border-t border-border"
    aria-labelledby="tech-stack-title"
  >
    <div class="container-custom">
      <header class="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
        <h2
          id="tech-stack-title"
          class="font-sans font-light text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-text animate-slide-up"
        >
          Tech Stack
        </h2>
        <p class="mt-4 text-lg lg:text-xl text-text-muted animate-slide-up animate-delay-100">
          Tools and technologies I work with daily
        </p>
      </header>

      <div class="space-y-12 lg:space-y-16 max-w-5xl mx-auto">
        <TechCategory
          v-for="category in categories"
          :key="category.title"
          :category="category"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TechCategory from '~/components/TechCategory.vue'
import { Code2, Monitor, Server, Database, Cloud, Smartphone } from 'lucide-vue-next'

const categories = [
  {
    title: 'Languages',
    icon: Code2,
    items: [
      { name: 'PHP', icon: 'php', color: '#777BB4' },
      { name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
      { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
      { name: 'SQL', icon: 'postgresql', color: '#336791' },
      { name: 'Go', icon: 'go', color: '#00ADD8' },
      { name: 'Python', icon: 'python', color: '#3776AB' },
      { name: 'C++', icon: 'cplusplus', color: '#00599C' },
      { name: 'Bash', icon: 'gnubash', color: '#4EAA25' },
    ],
  },
  {
    title: 'Frontend',
    icon: Monitor,
    items: [
      { name: 'Vue', icon: 'vuedotjs', color: '#42B883' },
      { name: 'Nuxt', icon: 'nuxtdotjs', color: '#00DC82' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', color: '#06B6D4' },
      { name: 'Inertia.js', icon: 'inertia', color: '#9553E9' },
      { name: 'Pinia', icon: 'pinia', color: '#FFD859' },
      { name: 'Vitest', icon: 'vitest', color: '#6E9F18' },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    items: [
      { name: 'Laravel', icon: 'laravel', color: '#FF2D20' },
      { name: 'Node.js', icon: 'nodedotjs', color: '#339933' },
      { name: 'REST API', icon: 'rest', color: '#000000' },
      { name: 'GraphQL', icon: 'graphql', color: '#E10098' },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    items: [
      { name: 'MySQL', icon: 'mysql', color: '#4479A1' },
      { name: 'PostgreSQL', icon: 'postgresql', color: '#336791' },
      { name: 'Redis', icon: 'redis', color: '#DC382D' },
      { name: 'SQLite', icon: 'sqlite', color: '#003B57' },
    ],
  },
  {
    title: 'DevOps & Infrastructure',
    icon: Cloud,
    items: [
      { name: 'Linux', icon: 'linux', color: '#FCC624' },
      { name: 'Docker', icon: 'docker', color: '#2496ED' },
      { name: 'Podman', icon: 'podman', color: '#8932F7' },
      { name: 'Nginx', icon: 'nginx', color: '#009639' },
      { name: 'GitHub Actions', icon: 'githubactions', color: '#2088FF' },
      { name: 'Terraform', icon: 'terraform', color: '#7B42BC' },
      { name: 'Ansible', icon: 'ansible', color: '#EE0000' },
      { name: 'VPS Management', icon: 'digitalocean', color: '#0080FF' },
    ],
  },
  {
    title: 'Mobile & Android',
    icon: Smartphone,
    items: [
      { name: 'Android', icon: 'android', color: '#3DDC84' },
      { name: 'AOSP', icon: 'android', color: '#3DDC84' },
      { name: 'LineageOS', icon: 'lineageos', color: '#1E90FF' },
      { name: 'Kernel Development', icon: 'linux', color: '#FCC624' },
      { name: 'SELinux', icon: 'linux', color: '#FCC624' },
      { name: 'Build System (Soong/Make)', icon: 'gnubash', color: '#4EAA25' },
    ],
  },
] as const
</script>