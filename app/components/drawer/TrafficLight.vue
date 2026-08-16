<template>
  <button
    type="button"
    :class="buttonClasses"
    :aria-label="ariaLabel"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <span class="w-1.5 h-1.5 rounded-full bg-white/20" />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  color: 'red' | 'yellow' | 'green'
  variant: 'panel' | 'floating'
  ariaLabel: string
  disabled?: boolean
}>()

defineEmits<{
  click: []
}>()

const baseClasses = 'w-3 h-3 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg hover:scale-110 active:scale-90'

const colorMap = {
  red: 'bg-red-500 shadow-red-500/50',
  yellow: 'bg-yellow-400 shadow-yellow-400/50',
  green: 'bg-green-500 shadow-green-500/50',
}

const buttonClasses = computed(() => {
  return `${baseClasses} ${colorMap[props.color]} ${props.disabled ? 'opacity-40 cursor-not-allowed hover:scale-100' : ''}`
})
</script>
