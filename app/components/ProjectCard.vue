<template>
  <article
    class="group bg-bg-elevated/50 border border-border rounded-2xl p-6 lg:p-8 transition-all hover:border-accent/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] flex flex-col h-full animate-slide-up"
  >
    <figure class="mb-4 aspect-video rounded-lg overflow-hidden border border-border bg-bg-elevated">
      <img
        :src="project.image"
        :alt="project.name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        @error="onImageError"
      />
    </figure>

    <header class="mb-4">
      <h3 class="font-sans font-medium text-xl text-text group-hover:text-accent transition-colors">
        {{ project.name }}
      </h3>
    </header>

    <p class="text-text-muted leading-relaxed mb-6 flex-1">{{ project.description }}</p>

    <div class="flex flex-wrap gap-2 mb-6" aria-label="Technologies">
      <span
        v-for="tech in project.technologies"
        :key="tech"
        class="px-3 py-1 text-xs font-medium bg-accent-muted text-accent rounded-full border border-accent/20"
      >
        {{ tech }}
      </span>
    </div>

    <footer class="flex flex-wrap gap-4 pt-4 border-t border-border/50">
      <a
        v-for="link in project.links"
        :key="link.href"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-2 text-sm font-medium text-text-muted hover:text-accent transition-colors"
      >
        <component :is="link.icon" class="w-4 h-4" aria-hidden="true" />
        {{ link.label }}
      </a>
    </footer>
  </article>
</template>

<script setup lang="ts">
interface Project {
  name: string
  description: string
  technologies: string[]
  links: { label: string; href: string; icon: any }[]
  image: string
}

// Replace this image with your own.
// Images location:
// public/images/projects/

const FALLBACK = '/images/projects/placeholder.webp'

const props = defineProps<{
  project: Project
}>()

const onImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  if (target.src !== FALLBACK) {
    target.src = FALLBACK
  }
}
</script>