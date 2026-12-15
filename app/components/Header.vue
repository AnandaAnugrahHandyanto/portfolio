<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import ThemeToggle from '~/components/ThemeToggle.vue'

defineProps<{
  activeSection: string
  scrollProgress: number
}>()

const mobileOpen = ref(false)

const navItems = [
  { id: 'projects', num: '01', label: 'Projects' },
  { id: 'about', num: '02', label: 'Approach' },
  { id: 'tech-stack', num: '03', label: 'Stack' },
  { id: 'experience', num: '04', label: 'Experience' },
  { id: 'certificates', num: '05', label: 'Credentials' },
  { id: 'contact', num: '06', label: 'Contact' },
]

const closeMobile = () => {
  mobileOpen.value = false
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && mobileOpen.value) {
    closeMobile()
  }
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener('keydown', onKeydown)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-bg/70 backdrop-blur-xl border-b border-border transition-colors duration-200">
    <!-- Scroll progress indicator -->
    <div
      class="h-[2px] bg-accent origin-left transition-transform duration-75"
      :style="{ transform: `scaleX(${scrollProgress})` }"
      aria-hidden="true"
    />

    <div class="container-editorial">
      <div class="flex items-center justify-between h-16 lg:h-18">
        <a
          href="#home"
          class="inline-flex items-center gap-3 font-display font-bold text-base sm:text-lg tracking-tight text-text hover:text-accent transition-colors py-2"
          @click="closeMobile"
        >
          <span class="inline-flex items-center gap-1.5" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span class="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span class="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </span>
          <span>Ananda A. H.</span>
        </a>

        <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-1">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            :class="
              activeSection === item.id
                ? 'text-text bg-bg-subtle'
                : 'text-text-muted hover:text-text hover:bg-bg-subtle/60'
            "
          >
            <span
              class="font-mono-meta text-[11px] transition-colors"
              :class="activeSection === item.id ? 'text-accent' : 'text-text-muted/70 group-hover:text-accent'"
            >
              {{ item.num }}
            </span>
            <span>{{ item.label }}</span>
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            @click="mobileOpen = !mobileOpen"
            class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-border bg-bg-elevated text-text hover:border-border-strong active:scale-95 transition-all"
            :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-nav-panel"
          >
            <X v-if="mobileOpen" class="w-5 h-5" aria-hidden="true" />
            <Menu v-else class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile navigation drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        id="mobile-nav-panel"
        class="lg:hidden border-t border-border bg-bg"
      >
        <nav aria-label="Mobile navigation" class="container-editorial py-4 flex flex-col gap-1">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            @click="closeMobile"
            class="flex items-center justify-between px-4 py-3 min-h-[44px] rounded-md text-base font-medium transition-colors"
            :class="
              activeSection === item.id
                ? 'bg-bg-subtle text-text'
                : 'text-text-muted hover:text-text hover:bg-bg-subtle/60'
            "
          >
            <span>{{ item.label }}</span>
            <span class="font-mono-meta text-xs text-accent">{{ item.num }}</span>
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>
