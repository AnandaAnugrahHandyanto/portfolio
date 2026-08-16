<template>
  <div v-if="open" class="fixed inset-0 z-[99] lg:hidden">
    <Transition name="backdrop">
      <div
        class="absolute inset-0 bg-black/40 backdrop-blur-sm"
        @click="$emit('close')"
        aria-hidden="true"
      />
    </Transition>

    <Transition name="panel">
      <div
        class="fixed right-0 top-0 h-[100dvh] w-[384px] max-w-[100vw] bg-bg flex flex-col border-l border-border"
        :class="{
          'translate-x-full': minimized,
          'translate-x-0': !minimized,
        }"
      >
        <div class="traffic-lights flex items-center gap-2 p-4 border-b border-border">
          <button
            class="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
            aria-label="Close drawer"
            @click="$emit('close')"
          />
          <button
            class="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors"
            aria-label="Minimize window"
            @click="$emit('minimize')"
          />
          <button
            class="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"
            aria-label="Maximize drawer"
            @click="$emit('maximize')"
          />
        </div>

        <nav class="flex-1 overflow-y-auto py-6 px-4">
          <ul class="space-y-2">
            <li v-for="item in navItems" :key="item.path">
              <a
                class="nav-item block px-3 py-2.5 text-text/80 hover:text-primary transition-colors rounded-lg hover:bg-accent"
                :href="item.path"
                @click="$emit('close')"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="p-4 border-t border-border">
          <div class="flex items-center justify-between">
            <ThemeToggle />
            <span class="text-xs text-text/50">v1.0.0</span>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="floating">
      <div v-if="minimized" class="fixed bottom-6 right-6 z-[100] w-72">
        <div class="bg-bg border border-border rounded-xl shadow-2xl overflow-hidden">
          <div class="flex items-center gap-1.5 px-3 py-2 border-b border-border">
            <button
              class="w-3 h-3 rounded-full bg-red-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="$emit('close')"
              aria-label="Close"
            />
            <button
              class="w-3 h-3 rounded-full bg-green-500 hover:brightness-115 active:scale-90 transition-all duration-150"
              @click="$emit('restore')"
              aria-label="Restore"
            />
          </div>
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
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import ThemeToggle from '~/components/ThemeToggle.vue'

defineProps<{
  open: boolean
  minimized: boolean
}>()

defineEmits<{
  close: []
  minimize: []
  maximize: []
  restore: []
}>()

const navItems = [
  { label: 'About', path: '/#about' },
  { label: 'Projects', path: '/#projects' },
  { label: 'Tech Stack', path: '/#tech-stack' },
  { label: 'Experience', path: '/#experience' },
  { label: 'Certificates', path: '/#certificates' },
  { label: 'Contact', path: '/#contact' },
]
</script>

<style scoped>
/* Backdrop: fade only */
.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 300ms ease-out;
}
.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}

/* Panel: slide from right */
.panel-enter-active,
.panel-leave-active {
  transition: transform 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.panel-enter-from,
.panel-leave-to {
  transform: translateX(100%);
}

/* Floating window: scale + fade */
.floating-enter-active,
.floating-leave-active {
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
.floating-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
.floating-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

/* Minimized state handled by :class binding on panel */
</style>