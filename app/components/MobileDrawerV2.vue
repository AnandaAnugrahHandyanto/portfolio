<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  open: boolean
  windowMinimized: boolean
}>()

const emit = defineEmits<{
  close: []
  minimize: []
  restore: []
}>()

const router = useRouter()

const navItems = [
  { label: 'About', path: '/#about' },
  { label: 'Projects', path: '/#projects' },
  { label: 'Tech Stack', path: '/#tech-stack' },
  { label: 'Experience', path: '/#experience' },
  { label: 'Certificates', path: '/#certificates' },
  { label: 'Contact', path: '/#contact' },
]

const lockBodyScroll = () => {
  document.body.style.overflow = 'hidden'
}

const unlockBodyScroll = () => {
  document.body.style.overflow = ''
}

const handleClose = () => {
  emit('close')
}

const handleMinimize = () => {
  emit('minimize')
}

const handleRestore = () => {
  emit('restore')
}

onMounted(() => {
  if (props.open && !props.windowMinimized) {
    lockBodyScroll()
  }
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  unlockBodyScroll()
})

const handleKeydown = (e: KeyboardEvent) => {
  if (!props.open) return
  if (e.key === 'Escape') {
    handleClose()
  }
}
</script>

<template>
  <!-- Closed: render nothing -->
  <div v-if="props.open">
    <!-- Open: render Drawer + Backdrop + Navigation + Traffic Lights -->
    <div v-show="!props.windowMinimized" class="fixed inset-0 z-[99] lg:hidden">
      <!-- Backdrop -->
      <Transition name="backdrop">
        <div
          class="absolute inset-0 bg-black/40 backdrop-blur-sm"
          @click="handleClose"
          aria-hidden="true"
        />
      </Transition>
      
      <!-- Drawer Panel -->
      <Transition name="drawer">
        <div class="fixed right-0 top-0 h-[100dvh] w-[384px] max-w-[100vw] bg-bg flex flex-col border-l border-border">
          <!-- Traffic Lights -->
          <div class="flex items-center gap-1.5 px-4 py-3 border-b border-border">
            <button
              class="w-3 h-3 rounded-full bg-red-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="handleClose"
              aria-label="Close drawer"
            ></button>
            <button
              class="w-3 h-3 rounded-full bg-yellow-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="handleMinimize"
              aria-label="Minimize window"
            ></button>
            <button
              class="w-3 h-3 rounded-full bg-green-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="handleMaximize"
              aria-label="Fullscreen"
            ></button>
          </div>
          
          <!-- Navigation -->
          <nav class="flex-1 overflow-y-auto p-4 space-y-1">
            <div class="space-y-1">
              <a
                v-for="item in navItems"
                :key="item.label"
                :href="item.path"
                class="nav-item w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-all duration-200 border-l-2 border-l-transparent hover:bg-accent/10 hover:border-l-accent text-left"
              >
                <span class="font-medium">{{ item.label }}</span>
              </a>
            </div>
          </nav>
        </div>
      </Transition>
    </div>

    <!-- Minimized: render ONLY Floating Mini Window -->
    <div v-show="props.windowMinimized" class="fixed bottom-6 right-6 z-[100] lg:hidden w-72">
      <Transition name="floating">
        <div class="bg-bg border border-border rounded-xl shadow-2xl overflow-hidden">
          <!-- Mini Traffic Lights -->
          <div class="flex items-center gap-1.5 px-3 py-2 border-b border-border">
            <button
              class="w-3 h-3 rounded-full bg-red-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="handleClose"
              aria-label="Close"
            ></button>
            <button
              class="w-3 h-3 rounded-full bg-green-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="handleRestore"
              aria-label="Restore"
            ></button>
          </div>
          <!-- Mini Content -->
          <div class="p-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div>
                <p class="text-text font-medium">SavarezOS</p>
                <p class="text-text/60 text-xs">Portfolio</p>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
/* Drawer transitions */
.drawer-enter-active,
.drawer-leave-active {
  transition: transform 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1);
}

.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.drawer-leave-active {
  position: absolute;
}

/* Backdrop transitions */
.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 350ms cubic-bezier(0.4, 0, 0.2, 1);
}

.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}

/* Floating window transitions */
.floating-enter-active,
.floating-leave-active {
  transition: transform 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1);
}

.floating-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.floating-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

/* Entrance animations for traffic lights and nav items */
.traffic-lights {
  display: flex;
  gap: 8px;
  opacity: 1;
  transform: scale(1);
  transition: opacity 300ms cubic-bezier(0.4, 0, 0.2, 1), transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.drawer-enter-from .traffic-lights {
  opacity: 0;
  transform: scale(0.8);
}

.nav-item {
  opacity: 1;
  transform: translateX(0);
  transition: opacity 300ms cubic-bezier(0.4, 0, 0.2, 1), transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.drawer-enter-from .nav-item {
  opacity: 0;
  transform: translateX(20px);
}

.drawer-enter-to .nav-item:nth-child(1) { transition-delay: 50ms; }
.drawer-enter-to .nav-item:nth-child(2) { transition-delay: 80ms; }
.drawer-enter-to .nav-item:nth-child(3) { transition-delay: 110ms; }
.drawer-enter-to .nav-item:nth-child(4) { transition-delay: 140ms; }
.drawer-enter-to .nav-item:nth-child(5) { transition-delay: 170ms; }
.drawer-enter-to .nav-item:nth-child(6) { transition-delay: 200ms; }
.drawer-enter-to .nav-item:nth-child(7) { transition-delay: 230ms; }
</style>