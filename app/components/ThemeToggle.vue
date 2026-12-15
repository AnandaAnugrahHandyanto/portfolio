<template>
  <button
    type="button"
    @click="toggleTheme"
    class="inline-flex items-center justify-center w-11 h-11 rounded-md border border-border bg-bg-elevated text-text-muted hover:text-text hover:border-border-strong active:scale-95 transition-all duration-200"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    :title="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
  >
    <Sun v-if="isDark" class="w-4 h-4" aria-hidden="true" />
    <Moon v-else class="w-4 h-4" aria-hidden="true" />
  </button>
</template>

<script setup lang="ts">
import { Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '~/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>
