<template>
  <div class="min-h-screen flex flex-col overflow-x-hidden">
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Footer from '~/components/Footer.vue'
</script>
