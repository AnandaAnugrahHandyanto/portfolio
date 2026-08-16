<template>
  <button
    @click="$emit('click')"
    class="lg:hidden p-2 rounded-lg bg-bg-elevated border border-border text-text-muted hover:text-text hover:border-accent/50 transition-all"
    :aria-label="ariaExpanded ? 'Close menu' : 'Open menu'"
    :aria-expanded="ariaExpanded"
    aria-controls="mobile-drawer"
  >
    <Menu v-if="!ariaExpanded" class="w-6 h-6" />
    <X v-else class="w-6 h-6" />
  </button>
</template>

<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'

defineProps<{
  ariaExpanded: boolean
}>()

defineEmits<{
  click: []
}>()
</script>