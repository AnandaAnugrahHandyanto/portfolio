<script setup lang="ts">
import { ref, computed } from 'vue'
import { useNavigation } from '~/composables/useNavigation'
import { useDrawerLock } from '~/composables/useDrawerLock'
import Header from '~/components/Header.vue'
import Footer from '~/components/Footer.vue'
import MobileDrawer from '~/components/drawer/MobileDrawer.vue'
import FloatingDrawer from '~/components/drawer/FloatingDrawer.vue'
import Hero from '~/components/sections/Hero.vue'
import About from '~/components/sections/About.vue'
import Projects from '~/components/sections/Projects.vue'
import TechStack from '~/components/sections/TechStack.vue'
import Experience from '~/components/sections/Experience.vue'
import Certificates from '~/components/sections/Certificates.vue'
import Contact from '~/components/sections/Contact.vue'

const drawerOpen = ref(false)
const drawerMinimized = ref(false)

const showPanel = computed(() => drawerOpen.value && !drawerMinimized.value)
const showFloating = computed(() => drawerOpen.value && drawerMinimized.value)
const hamburgerOpen = computed(() => showPanel.value)

const { activeSection } = useNavigation()

useDrawerLock(showPanel)

const toggleMobileMenu = () => {
  if (drawerMinimized.value) {
    drawerMinimized.value = false
    drawerOpen.value = true
  } else {
    drawerOpen.value = !drawerOpen.value
  }
}

const closeMobileMenu = () => {
  drawerOpen.value = false
  drawerMinimized.value = false
}

const minimizeMobileMenu = () => {
  drawerMinimized.value = true
}

const restoreMobileMenu = () => {
  drawerMinimized.value = false
}
</script>

<template>
  <div class="min-h-screen">
    <Header
      :hamburger-open="hamburgerOpen"
      :drawer-open="drawerOpen"
      @toggle="toggleMobileMenu"
      @close="closeMobileMenu"
    />
    <MobileDrawer
      v-if="showPanel"
      :active-section="activeSection"
      @close="closeMobileMenu"
      @minimize="minimizeMobileMenu"
    />
    <FloatingDrawer
      v-if="showFloating"
      @close="closeMobileMenu"
      @restore="restoreMobileMenu"
    />
    <main class="pt-16 lg:pt-20">
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <Experience />
      <Certificates />
      <Contact />
    </main>
    <Footer />
  </div>
</template>