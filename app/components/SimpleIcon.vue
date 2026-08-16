<template>
  <svg
    v-if="!iconComponent"
    :width="width"
    :height="height"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    :style="style"
    v-bind="$attrs"
  >
    <rect x="2" y="2" width="20" height="20" rx="4" />
    <path d="M12 8v8M8 12h8" />
  </svg>
  <component
    v-else
    :is="iconComponent"
    :width="width"
    :height="height"
    :style="style"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
import { computed, shallowRef, onMounted } from 'vue'

const props = defineProps<{
  icon: string
  width?: number | string
  height?: number | string
  style?: Record<string, string>
}>()

const iconComponent = shallowRef<any>(null)

onMounted(async () => {
  try {
    // Normalize icon name for simple-icons
    const normalized = props.icon
      .toLowerCase()
      .replace(/\./g, '')
      .replace(/\+/g, 'plus')
      .replace(/@/g, '')
      .replace(/#/g, 'sharp')

    const module = await import(`simple-icons/${normalized}`)
    iconComponent.value = module.default
  } catch {
    // Keep fallback SVG
    iconComponent.value = null
  }
})
</script>