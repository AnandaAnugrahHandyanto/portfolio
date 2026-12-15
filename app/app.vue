<script setup lang="ts">
import { useNavigation } from '~/composables/useNavigation'
import { useSmoothScroll } from '~/composables/useSmoothScroll'
import { useScrollReveal } from '~/composables/useScrollReveal'
import Header from '~/components/Header.vue'
import Footer from '~/components/Footer.vue'
import Hero from '~/components/sections/Hero.vue'
import Projects from '~/components/sections/Projects.vue'
import About from '~/components/sections/About.vue'
import TechStack from '~/components/sections/TechStack.vue'
import Experience from '~/components/sections/Experience.vue'
import Certificates from '~/components/sections/Certificates.vue'
import Contact from '~/components/sections/Contact.vue'

const { activeSection } = useNavigation()
const { scrollProgress } = useSmoothScroll()
useScrollReveal()
</script>

<template>
  <div class="min-h-screen bg-bg text-text flex flex-col">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-accent focus:text-accent-fg focus:font-medium"
    >
      Skip to main content
    </a>

    <Header :active-section="activeSection" :scroll-progress="scrollProgress" />

    <main id="main-content" class="flex-1 pt-16 lg:pt-18">
      <Hero />
      <Projects />
      <About />
      <TechStack />
      <Experience />
      <Certificates />
      <Contact />
    </main>

    <Footer />
  </div>
</template>
