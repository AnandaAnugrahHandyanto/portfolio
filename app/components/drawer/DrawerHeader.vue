<template>
  <div class="flex items-center gap-1.5 px-4 py-4 border-b border-border">
    <TrafficLight
      color="red"
      variant="panel"
      aria-label="Close drawer"
      @click="$emit('close')"
    />
    <TrafficLight
      color="yellow"
      variant="panel"
      aria-label="Minimize window"
      @click="$emit('minimize')"
    />
    <TrafficLight
      color="green"
      variant="panel"
      aria-label="Maximize drawer"
      :disabled="true"
    />
  </div>
</template>

<script setup lang="ts">
import TrafficLight from './TrafficLight.vue'

defineEmits<{
  close: []
  minimize: []
}>()
</script>
