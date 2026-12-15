<template>
  <footer class="border-t border-border bg-bg py-10">
    <div class="container-editorial flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-text-muted">
        <span class="font-display font-bold text-text">Ananda Anugrah Handyanto</span>
        <span class="hidden sm:inline text-border-strong" aria-hidden="true">/</span>
        <span>Software Engineer</span>
      </div>

      <div class="flex items-center gap-6 text-sm text-text-muted">
        <a
          href="https://github.com/AnandaAnugrahHandyanto"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-text transition-colors py-2"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/nandofingerstyle"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-text transition-colors py-2"
        >
          LinkedIn
        </a>
        <a
          href="#home"
          class="font-mono-meta text-xs text-text hover:text-accent transition-colors py-2"
        >
          {{ t.footer.backToTop }}
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()
</script>
