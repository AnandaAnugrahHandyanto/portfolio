<template>
  <article
    class="group bg-bg-elevated/50 border border-border rounded-2xl p-6 lg:p-8 transition-all hover:border-accent/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] flex flex-col h-full animate-slide-up"
  >
    <figure class="mb-4 aspect-[4/3] rounded-lg overflow-hidden border border-border bg-bg-elevated">
      <img
        :src="cert.image"
        :alt="cert.name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        @error="onImageError"
      />
    </figure>

    <div class="flex items-center gap-3 mb-4">
      <div class="w-10 h-10 rounded-lg bg-accent-muted flex items-center justify-center flex-shrink-0">
        <Award class="w-5 h-5 text-accent" aria-hidden="true" />
      </div>
      <div>
        <time class="text-sm font-medium text-accent">{{ cert.year }}</time>
      </div>
    </div>

    <h3 class="font-sans font-medium text-lg text-text mb-1">{{ cert.name }}</h3>
    <p class="text-text-muted text-sm mb-4">{{ cert.issuer }}</p>

    <div v-if="cert.verifyUrl" class="flex items-center gap-2 text-xs text-text-muted mb-4 flex-1">
      <span class="px-2 py-0.5 bg-bg border border-border rounded font-mono">
        {{ cert.credentialId }}
      </span>
    </div>
    <div v-else class="flex-1"></div>

    <a
      v-if="cert.verifyUrl"
      :href="cert.verifyUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors mt-auto"
    >
      Verify Credential
      <ExternalLink class="w-3.5 h-3.5" aria-hidden="true" />
    </a>
  </article>
</template>

<script setup lang="ts">
import { Award, ExternalLink } from 'lucide-vue-next'

interface Certificate {
  id: string
  name: string
  issuer: string
  year: string
  credentialId: string
  verifyUrl: string
  image: string
}

const FALLBACK = 'public/images/certificates/certification-ack.png'

defineProps<{
  cert: Certificate
}>()

const onImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  if (target.src !== FALLBACK) {
    target.src = FALLBACK
  }
}
</script>