<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="flex items-center gap-4 p-4 rounded-xl bg-bg border border-border/50 hover:border-accent/50 hover:bg-bg-elevated transition-all group"
  >
    <div class="w-10 h-10 rounded-lg bg-accent-muted flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
      <component :is="icon" class="w-5 h-5 text-accent" aria-hidden="true" />
    </div>

    <div class="flex-1 min-w-0 text-left">
      <span class="text-xs font-medium text-text-muted uppercase tracking-wider">{{ label }}</span>
      <p class="text-text truncate mt-0.5">{{ value }}</p>
    </div>

    <ExternalLink class="w-5 h-5 text-text-muted group-hover:text-accent transition-colors flex-shrink-0" aria-hidden="true" />
  </a>
</template>

<script setup lang="ts">
import { ExternalLink } from 'lucide-vue-next'

defineProps<{
  label: string
  value: string
  icon: any
  href: string
}>()
</script>