<template>
  <button
    @click="toggleTheme"
    class="relative p-2 rounded-lg bg-bg-elevated border border-border text-text-muted hover:text-text hover:border-accent/50 transition-all"
    aria-label="Toggle theme"
  >
    <Sun v-if="isDark" class="w-5 h-5" />
    <Moon v-else class="w-5 h-5" />
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Sun, Moon } from 'lucide-vue-next'

const isDark = ref(true)

const applyTheme = (theme: 'dark' | 'light') => {
  if (!import.meta.client) return
  
  if (theme === 'dark') {
    document.documentElement.classList.remove('light')
    document.documentElement.classList.add('dark')
    document.documentElement.style.colorScheme = 'dark'
  } else {
    document.documentElement.classList.add('light')
    document.documentElement.classList.remove('dark')
    document.documentElement.style.colorScheme = 'light'
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  localStorage.setItem('theme', theme)
  applyTheme(theme)
}

onMounted(() => {
  if (!import.meta.client) return
  
  const savedTheme = localStorage.getItem('theme') || 'dark'
  isDark.value = savedTheme === 'dark'
  applyTheme(savedTheme as 'dark' | 'light')
})
</script>