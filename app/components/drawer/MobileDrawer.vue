<template>
  <Transition name="drawer-fade">
    <div class="drawer-backdrop fixed inset-0 z-[99] lg:hidden overflow-hidden overscroll-none touch-none">
      <div
        class="absolute inset-0 bg-black/40 backdrop-blur-sm"
        aria-hidden="true"
      />
      <Transition name="drawer-slide" appear>
        <div class="drawer-panel fixed right-0 top-0 h-[100dvh] w-[75vw] max-w-[420px] select-none overflow-hidden overscroll-none touch-none bg-bg flex flex-col border-l border-border">
          <DrawerHeader @close="$emit('close')" @minimize="$emit('minimize')" />
          <DrawerNavigation :items="navItems" :active-section="activeSection" @close="$emit('close')" />
          <DrawerFooter />
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import DrawerHeader from './DrawerHeader.vue'
import DrawerNavigation from './DrawerNavigation.vue'
import DrawerFooter from './DrawerFooter.vue'
import { useNavigation } from '~/composables/useNavigation'

defineProps<{
  activeSection: string
}>()

defineEmits<{
  close: []
  minimize: []
}>()

const { navItems } = useNavigation()

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.drawer-panel {
  overflow: hidden;
  overscroll-behavior: none;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.drawer-backdrop {
  overflow: hidden;
  overscroll-behavior: none;
  touch-action: none;
}

.drawer-fade-enter-active, .drawer-fade-leave-active { transition: opacity 0.3s ease; }
.drawer-fade-enter-from, .drawer-fade-leave-to { opacity: 0; }

.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition:
    transform 350ms cubic-bezier(0.16,1,0.3,1),
    opacity 350ms ease;
}

.drawer-slide-enter-from,
.drawer-slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>