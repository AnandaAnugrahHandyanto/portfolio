<template>
  <div class="animate-slide-up">
    <h3 class="font-sans font-medium text-lg lg:text-xl text-text mb-6 flex items-center gap-3">
      <span class="w-8 h-8 rounded-lg bg-accent-muted flex items-center justify-center">
        <component :is="category.icon" class="w-5 h-5 text-accent" aria-hidden="true" />
      </span>
      {{ category.title }}
    </h3>

    <div class="flex flex-wrap gap-3">
      <TechBadge
        v-for="item in category.items"
        :key="item.name"
        :name="item.name"
        :icon="item.icon"
        :color="item.color"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
interface TechItem {
  name: string
  icon: string
  color: string
}

interface Category {
  title: string
  icon: any
  items: TechItem[]
}

const props = defineProps<{
  category: Category
}>()
</script>