<template>
  <img
    v-if="!failed"
    :src="iconUrl"
    :alt="`${slug} logo`"
    width="20"
    height="20"
    loading="lazy"
    class="w-5 h-5 object-contain shrink-0"
    @error="failed = true"
  />
  <span
    v-else
    class="inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-mono-meta font-bold bg-accent-muted text-accent shrink-0"
    aria-hidden="true"
  >
    {{ slug.slice(0, 2).toUpperCase() }}
  </span>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  name: string
  color?: string
}>()

const failed = ref(false)

const slug = computed(() => props.name.toLowerCase().trim())

const hex = computed(() => (props.color || '#f97316').replace('#', ''))

const iconUrl = computed(() => `https://cdn.simpleicons.org/${slug.value}/${hex.value}`)
</script>
