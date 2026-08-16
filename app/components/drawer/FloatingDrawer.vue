<template>
  <div class="fixed bottom-6 right-6 z-[100] w-72 lg:hidden">
    <div class="bg-bg border border-border rounded-xl shadow-2xl overflow-hidden">
      <div class="flex items-center gap-1.5 px-3 py-2 border-b border-border">
        <TrafficLight
          color="red"
          variant="floating"
          aria-label="Close"
          @click="$emit('close')"
        />
        <TrafficLight
          color="green"
          variant="floating"
          aria-label="Restore"
          @click="$emit('restore')"
        />
      </div>
      <div class="p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div>
            <p class="text-text font-medium">SavarezOS</p>
            <p class="text-text/60 text-xs">Portfolio</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import TrafficLight from './TrafficLight.vue'

defineEmits<{
  close: []
  restore: []
}>()
</script>