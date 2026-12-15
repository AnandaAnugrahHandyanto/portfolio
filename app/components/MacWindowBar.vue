<template>
  <div class="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-bg-subtle/60">
    <!-- macOS Traffic Lights -->
    <div class="flex items-center gap-2 group/lights">
      <button
        v-if="interactive"
        type="button"
        @click="$emit('close')"
        class="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/15 flex items-center justify-center text-[8px] font-bold text-black/60 opacity-90 hover:opacity-100 transition-opacity"
        aria-label="Close window"
        title="Close"
      >
        <span class="opacity-0 group-hover/lights:opacity-100 leading-none">×</span>
      </button>
      <span
        v-else
        class="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/15"
        aria-hidden="true"
      />

      <button
        v-if="interactive"
        type="button"
        @click="$emit('minimize')"
        class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/15 flex items-center justify-center text-[8px] font-bold text-black/60 opacity-90 hover:opacity-100 transition-opacity"
        aria-label="Minimize window"
        title="Minimize"
      >
        <span class="opacity-0 group-hover/lights:opacity-100 leading-none">−</span>
      </button>
      <span
        v-else
        class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/15"
        aria-hidden="true"
      />

      <button
        v-if="interactive"
        type="button"
        @click="$emit('expand')"
        class="w-3 h-3 rounded-full bg-[#27C93F] border border-black/15 flex items-center justify-center text-[8px] font-bold text-black/60 opacity-90 hover:opacity-100 transition-opacity"
        aria-label="Toggle expand window"
        title="Expand"
      >
        <span class="opacity-0 group-hover/lights:opacity-100 leading-none">+</span>
      </button>
      <span
        v-else
        class="w-3 h-3 rounded-full bg-[#27C93F] border border-black/15"
        aria-hidden="true"
      />
    </div>

    <span v-if="title" class="font-mono-meta text-xs text-text-muted truncate">
      {{ title }}
    </span>

    <span v-if="badge" class="font-mono-meta text-[11px] text-accent shrink-0">
      {{ badge }}
    </span>
    <span v-else class="w-12 shrink-0" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    badge?: string
    interactive?: boolean
  }>(),
  {
    title: '',
    badge: '',
    interactive: false,
  },
)

defineEmits<{
  (e: 'close'): void
  (e: 'minimize'): void
  (e: 'expand'): void
}>()
</script>
