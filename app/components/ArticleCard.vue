<template>
  <article
    class="group bg-bg-elevated/50 border border-border rounded-2xl p-6 lg:p-8 transition-all hover:border-accent/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] animate-slide-up"
    :style="{ animationDelay: `${index * 100}ms` }"
  >
    <div class="w-12 h-12 rounded-xl bg-accent-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <component :is="icon" class="w-6 h-6 text-accent" aria-hidden="true" />
    </div>
    <h3 class="font-sans font-medium text-xl text-text mb-3">{{ title }}</h3>
    <p class="text-text-muted leading-relaxed">{{ description }}</p>
  </article>
</template>

<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon: any
  index?: number
}

const props = defineProps<Props>()
</script>