<template>
  <section
    id="tech-stack"
    class="py-20 sm:py-28 lg:py-36 border-b border-border"
    aria-labelledby="tech-stack-title"
  >
    <div class="container-editorial">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16" data-reveal>
        <div>
          <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
            {{ t.stack.eyebrow }}
          </p>
          <h2
            id="tech-stack-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
          >
            {{ t.stack.title }}
          </h2>
        </div>

        <p class="text-sm sm:text-base text-text-muted max-w-md">
          {{ t.stack.subtitle }}
        </p>
      </div>

      <!-- Category Tabs -->
      <div
        role="tablist"
        aria-label="Technology stack categories"
        class="flex flex-wrap gap-2 mb-10 pb-6 border-b border-border"
        data-reveal
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'All'"
          @click="activeTab = 'All'"
          class="px-4 py-2 min-h-[44px] rounded-md text-sm font-medium border transition-colors duration-200"
          :class="
            activeTab === 'All'
              ? 'bg-accent-solid text-accent-fg border-accent-solid'
              : 'bg-bg-elevated text-text-muted border-border hover:text-text hover:border-border-strong'
          "
        >
          {{ t.stack.all }} ({{ totalCount }})
        </button>

        <button
          v-for="cat in categories"
          :key="cat.title"
          type="button"
          role="tab"
          :aria-selected="activeTab === cat.title"
          @click="activeTab = cat.title"
          class="px-4 py-2 min-h-[44px] rounded-md text-sm font-medium border transition-colors duration-200"
          :class="
            activeTab === cat.title
              ? 'bg-accent-solid text-accent-fg border-accent-solid'
              : 'bg-bg-elevated text-text-muted border-border hover:text-text hover:border-border-strong'
          "
        >
          {{ cat.title }}
        </button>
      </div>

      <!-- Filtered Tech Groups -->
      <Transition name="filter-stage" mode="out-in">
        <div :key="activeTab" class="space-y-10">
          <div
            v-for="category in visibleCategories"
            :key="category.title"
            class="grid lg:grid-cols-12 gap-6 items-start"
          >
          <div class="lg:col-span-3">
            <h3 class="font-display font-semibold text-lg text-text">
              {{ category.title }}
            </h3>
            <p class="font-mono-meta text-xs text-text-muted mt-1">
              {{ category.items.length }} technologies
            </p>
          </div>

          <div class="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            <div
              v-for="item in category.items"
              :key="item.name"
              class="group flex items-center gap-3 px-4 py-3.5 rounded-xl glass-window tilt-3d"
              data-tilt-max="8"
            >
              <SimpleIcon
                :name="item.icon"
                :color="item.color"
                class="w-5 h-5 shrink-0"
                aria-hidden="true"
              />
              <span class="text-sm font-medium text-text truncate">
                {{ item.name }}
              </span>
            </div>
          </div>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import SimpleIcon from '~/components/SimpleIcon.vue'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const activeTab = ref<string>('All')

const categories = [
  {
    title: 'Languages',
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
    items: [
      { name: 'Laravel', icon: 'laravel', color: '#FF2D20' },
      { name: 'Node.js', icon: 'nodedotjs', color: '#339933' },
      { name: 'REST API', icon: 'openapiinitiative', color: '#6BA539' },
      { name: 'GraphQL', icon: 'graphql', color: '#E10098' },
    ],
  },
  {
    title: 'Database',
    items: [
      { name: 'MySQL', icon: 'mysql', color: '#4479A1' },
      { name: 'PostgreSQL', icon: 'postgresql', color: '#336791' },
      { name: 'Redis', icon: 'redis', color: '#DC382D' },
      { name: 'SQLite', icon: 'sqlite', color: '#003B57' },
    ],
  },
  {
    title: 'DevOps & Infrastructure',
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
    items: [
      { name: 'Android', icon: 'android', color: '#3DDC84' },
      { name: 'AOSP', icon: 'android', color: '#3DDC84' },
      { name: 'LineageOS', icon: 'lineageos', color: '#1E90FF' },
      { name: 'Kernel Development', icon: 'linux', color: '#FCC624' },
      { name: 'SELinux', icon: 'linux', color: '#FCC624' },
      { name: 'Build System', icon: 'gnubash', color: '#4EAA25' },
    ],
  },
] as const

const totalCount = computed(() => categories.reduce((sum, c) => sum + c.items.length, 0))

const visibleCategories = computed(() =>
  activeTab.value === 'All'
    ? categories
    : categories.filter((c) => c.title === activeTab.value),
)
</script>
