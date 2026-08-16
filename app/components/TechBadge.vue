<template>
  <span
    class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full border transition-all group"
    :class="[
      'border-transparent',
      'hover:border-accent/50',
      'bg-bg-elevated',
      'text-text',
    ]"
    :style="{ '--badge-color': color }"
  >
    <SimpleIcon
      :icon="iconName"
      :width="14"
      :height="14"
      :style="{ color: `var(--badge-color)` }"
      aria-hidden="true"
    />
    {{ name }}
  </span>
</template>

<script setup lang="ts">
import SimpleIcon from '~/components/SimpleIcon.vue'

const props = defineProps<{
  name: string
  icon: string
  color: string
}>()

const iconName = computed(() => props.icon.toLowerCase().replace(/\./g, '').replace(/\+/g, 'plus'))
</script>

<style scoped>
/* Styles handled by Tailwind classes */
</style>