<template>
  <div class="min-h-screen bg-bg text-text flex items-center justify-center p-4 sm:p-6">
    <div class="glass-window rounded-3xl w-full max-w-xl overflow-hidden border border-border-strong">
      <MacWindowBar
        :title="`ananda@portfolio ~ /${statusCode}`"
        badge="STATUS"
        interactive
        @close="handleClear"
        @minimize="handleClear"
        @expand="handleClear"
      />

      <div class="p-7 sm:p-10 space-y-6">
        <div class="space-y-2">
          <p class="font-mono-meta text-xs text-accent uppercase tracking-wider">
            Error {{ statusCode }}
          </p>
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-text">
            {{ statusCode === 404 ? 'Page Not Found' : 'Something Went Wrong' }}
          </h1>
          <p class="text-sm sm:text-base text-text-muted leading-relaxed">
            {{
              statusCode === 404
                ? 'The route you requested does not exist on this portfolio. Return to the main page to browse projects, technical stack, and contact details.'
                : error?.statusMessage || 'An unexpected error occurred while rendering this page.'
            }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            @click="handleClear"
            class="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-xl bg-accent-solid text-accent-fg font-semibold text-sm hover:bg-accent-hover active:scale-[0.98] transition-all"
          >
            Back to Portfolio
          </button>
          <a
            href="https://github.com/AnandaAnugrahHandyanto"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl border border-border-strong bg-bg-subtle/60 text-sm font-medium text-text hover:border-accent transition-colors"
          >
            Open GitHub
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'
import MacWindowBar from '~/components/MacWindowBar.vue'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 404)

const handleClear = () => {
  clearError({ redirect: '/' })
}
</script>
