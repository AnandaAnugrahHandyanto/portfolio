<template>
  <div class="relative animate-slide-up mb-8" :style="{ animationDelay: `${index ? index * 100 : 0}ms` }">
    <!-- Timeline line -->
    <div class="absolute left-4 top-0 bottom-0 w-px bg-border/50" aria-hidden="true" />

    <div class="relative pl-12">
      <!-- Timeline dot -->
      <div
        class="absolute left-0 top-2 w-8 h-8 rounded-full border-2 flex items-center justify-center bg-bg z-10"
        :class="[
          item.type === 'work' ? 'border-accent' : 'border-text-muted',
          item.type === 'work' ? 'bg-accent/20' : 'bg-transparent',
        ]"
      >
        <div class="w-2 h-2 rounded-full" :class="item.type === 'work' ? 'bg-accent' : 'bg-text-muted'" />
      </div>

      <!-- Content -->
      <div class="bg-bg-elevated/50 border border-border rounded-2xl p-6 lg:p-8 hover:border-accent/50 transition-colors">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <time class="text-sm font-medium text-accent">{{ item.period }}</time>
          <span
            class="px-2 py-0.5 text-xs font-medium rounded-full"
            :class="item.type === 'work' ? 'bg-accent/20 text-accent' : 'bg-text-muted/20 text-text-muted'"
          >
            {{ item.type === 'work' ? 'Work' : 'Open Source' }}
          </span>
        </div>

        <h3 class="font-sans font-medium text-xl text-text mb-1">{{ item.title }}</h3>
        <p class="text-text-muted text-sm mb-4">{{ item.company }}</p>
        <p class="text-text-muted leading-relaxed">{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface TimelineItem {
  id: string
  period: string
  title: string
  company: string
  description: string
  type: 'work' | 'oss'
}

const props = defineProps<{
  item: TimelineItem
  index?: number
}>()
</script>