<template>
  <a
    :href="href"
    class="nav-link-mobile block text-base font-medium transition-all py-3 px-2 border-b border-border/50 last:border-b-0 border-l-2 border-l-transparent"
    :class="[
      active
        ? 'active-nav'
        : 'text-text-muted hover:text-text hover:bg-accent-muted/10'
    ]"
    @click="handleClick"
  >
    {{ label }}
  </a>
</template>

<script setup lang="ts">
import { useNavigation } from '~/composables/useNavigation'

const props = defineProps<{
  href: string
  label: string
  active: boolean
}>()
const emit = defineEmits<{ close: [href: string] }>()

const { setActiveSection } = useNavigation()

const handleClick = () => {
  // 1. Set active section IMMEDIATELY for instant visual feedback
  const sectionId = props.href.slice(1)
  setActiveSection(sectionId)
  
  // 2. Emit close with href - parent handles scroll + close animation
  emit('close', props.href)
}
</script>

<style scoped>
.nav-link-mobile {
  border-left: 2px solid transparent;
}

.nav-link-mobile:last-child {
  border-bottom: none;
}

.active-nav {
  border-left: 2px solid var(--color-accent);
  background-color: var(--color-accent-muted);
  color: var(--color-accent);
  font-weight: 700;
}
</style>