<template>
  <a
    :href="href"
    class="relative text-text-muted hover:text-text text-sm font-medium transition-colors py-2 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
    :class="{ 'text-accent after:w-full': isActive }"
    @click.prevent="handleClick"
  >
    {{ label }}
  </a>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useNavigation } from '~/composables/useNavigation'

const props = defineProps<{
  href: string
  label: string
}>()

const { activeSection, scrollToSection } = useNavigation()

const isActive = computed(() => activeSection.value === props.href.slice(1))

const handleClick = (event: MouseEvent) => {
  event.preventDefault()
  scrollToSection(props.href.slice(1))
}
</script>
