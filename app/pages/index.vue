<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useNavigation } from '~/composables/useNavigation'
import { useSmoothScroll } from '~/composables/useSmoothScroll'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { useTilt3D } from '~/composables/useTilt3D'
import GlobalScene3D, { type Shape3D } from '~/components/GlobalScene3D.vue'
import CommandPalette from '~/components/CommandPalette.vue'
import InteractiveTerminal from '~/components/InteractiveTerminal.vue'
import RecruiterModal from '~/components/RecruiterModal.vue'
import Sidebar from '~/components/Sidebar.vue'
import Footer from '~/components/Footer.vue'
import Hero from '~/components/sections/Hero.vue'
import Projects from '~/components/sections/Projects.vue'
import GitHubActivity from '~/components/sections/GitHubActivity.vue'
import EngineeringNotes from '~/components/sections/EngineeringNotes.vue'
import About from '~/components/sections/About.vue'
import TechStack from '~/components/sections/TechStack.vue'
import Experience from '~/components/sections/Experience.vue'
import Certificates from '~/components/sections/Certificates.vue'
import Contact from '~/components/sections/Contact.vue'

const sidebarCollapsed = ref(false)
const motionPaused = ref(false)
const paletteOpen = ref(false)
const terminalOpen = ref(false)
const recruiterOpen = ref(false)
const activeShape = ref<Shape3D>('icosahedron')

const onShortcut = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    paletteOpen.value = !paletteOpen.value
  }
}

onMounted(() => {
  if (import.meta.client) {
    motionPaused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.addEventListener('keydown', onShortcut)
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onShortcut)
  }
})

const { activeSection } = useNavigation()
const { scrollProgress } = useSmoothScroll()
useScrollReveal()
useTilt3D()
</script>

<template>
  <div class="min-h-screen bg-bg text-text flex flex-col relative">
    <!-- Persistent scroll-reactive 3D Three.js background across all sections -->
    <GlobalScene3D
      :scroll-progress="scrollProgress"
      :paused="motionPaused"
      :shape="activeShape"
    />

    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-accent-solid focus:text-accent-fg focus:font-medium"
    >
      Skip to main content
    </a>

    <Sidebar
      :active-section="activeSection"
      :scroll-progress="scrollProgress"
      :collapsed="sidebarCollapsed"
      :motion-paused="motionPaused"
      @toggle-collapse="sidebarCollapsed = !sidebarCollapsed"
      @toggle-motion="motionPaused = !motionPaused"
      @open-palette="paletteOpen = true"
      @open-terminal="terminalOpen = true"
    />

    <CommandPalette
      :open="paletteOpen"
      @close="paletteOpen = false"
      @toggle-motion="motionPaused = !motionPaused"
      @open-terminal="terminalOpen = true"
      @open-recruiter="recruiterOpen = true"
    />

    <InteractiveTerminal
      :open="terminalOpen"
      @close="terminalOpen = false"
      @set-shape="(s) => (activeShape = s)"
    />

    <RecruiterModal
      :open="recruiterOpen"
      @close="recruiterOpen = false"
    />

    <div
      class="relative z-10 flex-1 flex flex-col pt-16 lg:pt-0 transition-[padding-left] duration-300 ease-out"
      :class="sidebarCollapsed ? 'lg:pl-[92px]' : 'lg:pl-[264px]'"
    >
      <main id="main-content" class="flex-1">
        <Hero
          :motion-paused="motionPaused"
          :active-shape="activeShape"
          @toggle-motion="motionPaused = !motionPaused"
          @open-recruiter="recruiterOpen = true"
          @set-shape="(s) => (activeShape = s)"
        />
        <Projects />
        <GitHubActivity />
        <EngineeringNotes />
        <About />
        <TechStack />
        <Experience />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  </div>
</template>
