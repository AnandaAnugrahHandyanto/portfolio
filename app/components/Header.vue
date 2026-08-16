<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import ThemeToggle from '~/components/ThemeToggle.vue'
import NavigationLink from '~/components/NavigationLink.vue'

defineProps<{
  hamburgerOpen: boolean
  drawerOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle'): void
  (e: 'close'): void
}>()

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
]

const triggerFeedback = () => {
  if (import.meta.client && typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(10)
  }
  if (import.meta.client && typeof Audio !== 'undefined') {
    const audio = new Audio('/sounds/click.mp3')
    audio.volume = 0.15
    audio.play().catch(() => {})
  }
}

const handleToggle = () => {
  triggerFeedback()
  emit('toggle')
}

const handleClose = () => {
  triggerFeedback()
  emit('close')
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-[100] bg-bg/80 backdrop-blur-xl border-b border-border">
    <div class="max-w-7xl mx-auto px-4 lg:px-6">
      <div class="flex items-center justify-between h-16 lg:h-18">
        <div :class="{ 'opacity-0 pointer-events-none': drawerOpen }" class="text-xl font-bold text-text transition-opacity duration-200">
          Ananda Anugrah H
        </div>
        <nav class="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:gap-8">
          <NavigationLink
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            :label="item.label"
            @close="close"
          />
        </nav>
        <div class="flex items-center gap-4">
          <ThemeToggle class="hidden lg:flex" />
          <button
            @click="handleToggle"
            class="lg:hidden p-2 rounded-lg hover:bg-accent/10 transition-colors"
            aria-label="Toggle menu"
            :aria-expanded="hamburgerOpen"
          >
            <Menu v-if="!hamburgerOpen" class="w-6 h-6" />
            <X v-else class="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>