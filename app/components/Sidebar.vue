<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import {
  Home,
  FolderKanban,
  Compass,
  Layers,
  Briefcase,
  Award,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Search,
  Terminal,
} from 'lucide-vue-next'
import ThemeToggle from '~/components/ThemeToggle.vue'
import { scrollToSection } from '~/composables/useNavigation'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useLocale } from '~/composables/useLocale'

const { locale, t, toggleLocale } = useLocale()

const props = defineProps<{
  activeSection: string
  scrollProgress: number
  collapsed: boolean
  motionPaused: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle-collapse'): void
  (e: 'toggle-motion'): void
  (e: 'open-palette'): void
  (e: 'open-terminal'): void
}>()

const mobileOpen = ref(false)

const navItems = computed(() => [
  { id: 'home', num: '00', label: t.value.nav.home, icon: Home },
  { id: 'projects', num: '01', label: t.value.nav.projects, icon: FolderKanban },
  { id: 'about', num: '02', label: t.value.nav.about, icon: Compass },
  { id: 'tech-stack', num: '03', label: t.value.nav.stack, icon: Layers },
  { id: 'experience', num: '04', label: t.value.nav.experience, icon: Briefcase },
  { id: 'certificates', num: '05', label: t.value.nav.certificates, icon: Award },
  { id: 'contact', num: '06', label: t.value.nav.contact, icon: Mail },
])

const handleNavClick = (id: string) => {
  mobileOpen.value = false
  scrollToSection(id)
}

const closeMobile = () => {
  mobileOpen.value = false
}

// Clean Lenis + body scroll lock for mobile drawer
watch(mobileOpen, (open) => {
  setScrollLocked(open)
})

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && mobileOpen.value) {
    closeMobile()
  }
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener('keydown', onKeydown)
  }
})

onUnmounted(() => {
  setScrollLocked(false)
  if (import.meta.client) {
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <!-- Mobile Top Bar (< lg) -->
  <header class="lg:hidden fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-border">
    <div
      class="h-[2px] bg-accent origin-left transition-transform duration-75"
      :style="{ transform: `scaleX(${scrollProgress})` }"
      aria-hidden="true"
    />
    <div class="flex items-center justify-between h-16 px-4">
      <a
        href="#home"
        @click.prevent="handleNavClick('home')"
        class="inline-flex items-center gap-2.5 font-display font-bold text-base tracking-tight text-text"
      >
        <span class="inline-flex items-center gap-1.5" aria-hidden="true">
          <span class="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <span class="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span class="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </span>
        <span>Ananda A. H.</span>
      </a>

      <div class="flex items-center gap-2">
        <button
          type="button"
          @click="toggleLocale"
          class="inline-flex items-center justify-center px-2.5 h-11 rounded-xl border border-border bg-bg-elevated font-mono-meta text-xs font-semibold text-text hover:border-accent/50 transition-colors"
          :aria-label="locale === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'"
        >
          {{ locale.toUpperCase() }}
        </button>
        <button
          type="button"
          @click="emit('open-terminal')"
          class="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border bg-bg-elevated text-text-muted hover:text-text hover:border-accent/50 transition-colors"
          aria-label="Open interactive terminal"
        >
          <Terminal class="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          @click="emit('open-palette')"
          class="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border bg-bg-elevated text-text-muted hover:text-text hover:border-accent/50 transition-colors"
          aria-label="Open command palette"
        >
          <Search class="w-4 h-4" aria-hidden="true" />
        </button>
        <ThemeToggle />
        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          class="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-border bg-bg-elevated text-text hover:border-accent/50 transition-colors"
          :aria-label="mobileOpen ? 'Close sidebar' : 'Open sidebar'"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-sidebar"
        >
          <X v-if="mobileOpen" class="w-5 h-5" aria-hidden="true" />
          <Menu v-else class="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>

  <!-- Desktop Collapsible Glass Sidebar (>= lg) -->
  <aside
    aria-label="Primary sidebar navigation"
    class="hidden lg:flex fixed top-4 left-4 bottom-4 z-50 flex-col glass-window rounded-3xl overflow-hidden transition-[width] duration-300 ease-out"
    :class="props.collapsed ? 'w-[76px]' : 'w-[248px]'"
  >
    <!-- macOS Traffic Lights + Collapse Toggle -->
    <div
      class="flex items-center justify-between px-4 py-3.5 border-b border-border bg-bg-subtle/60"
      :class="props.collapsed ? 'justify-center px-2' : ''"
    >
      <div v-if="!props.collapsed" class="flex items-center gap-2" aria-hidden="true">
        <span class="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/15" />
        <span class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/15" />
        <span class="w-3 h-3 rounded-full bg-[#27C93F] border border-black/15" />
      </div>

      <button
        type="button"
        @click="emit('toggle-collapse')"
        class="inline-flex items-center justify-center w-9 h-9 rounded-lg text-text-muted hover:text-text hover:bg-bg-subtle transition-colors"
        :aria-label="props.collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        :aria-expanded="!props.collapsed"
        :title="props.collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      >
        <PanelLeftOpen v-if="props.collapsed" class="w-4 h-4" aria-hidden="true" />
        <PanelLeftClose v-else class="w-4 h-4" aria-hidden="true" />
      </button>
    </div>

    <!-- Brand Identity -->
    <div class="px-4 py-5 border-b border-border">
      <a
        href="#home"
        @click.prevent="handleNavClick('home')"
        class="flex items-center gap-3 group"
        :class="props.collapsed ? 'justify-center' : ''"
        :title="props.collapsed ? 'Ananda Anugrah Handyanto' : undefined"
      >
        <div
          class="w-10 h-10 rounded-xl bg-accent-solid text-accent-fg font-display font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform"
        >
          AA
        </div>
        <div v-if="!props.collapsed" class="min-w-0">
          <p class="font-display font-bold text-sm text-text truncate">Ananda A. H.</p>
          <p class="font-mono-meta text-[11px] text-text-muted truncate">Software Engineer</p>
        </div>
      </a>
    </div>

    <!-- Scroll Progress Strip -->
    <div class="h-[2px] w-full bg-border/50" aria-hidden="true">
      <div
        class="h-full bg-accent origin-left transition-transform duration-75"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      />
    </div>

    <!-- Spotlight & Terminal Triggers -->
    <div class="px-3 pt-3 space-y-2">
      <button
        type="button"
        @click="emit('open-palette')"
        class="w-full flex items-center gap-2.5 px-3 min-h-[40px] rounded-xl border border-border bg-bg-subtle/60 text-text-muted hover:text-text hover:border-accent/50 transition-colors"
        :class="props.collapsed ? 'justify-center px-0' : 'justify-between'"
        aria-label="Open Spotlight Command Palette"
        title="Command Palette (Ctrl+K)"
      >
        <span class="inline-flex items-center gap-2">
          <Search class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span v-if="!props.collapsed" class="text-xs font-medium">Spotlight</span>
        </span>
        <span
          v-if="!props.collapsed"
          class="font-mono-meta text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated border border-border text-text-muted"
        >
          ⌘K
        </span>
      </button>

      <button
        type="button"
        @click="emit('open-terminal')"
        class="w-full flex items-center gap-2.5 px-3 min-h-[40px] rounded-xl border border-border bg-bg-subtle/60 text-text-muted hover:text-text hover:border-accent/50 transition-colors"
        :class="props.collapsed ? 'justify-center px-0' : 'justify-between'"
        aria-label="Open Interactive Terminal"
        title="Interactive Terminal"
      >
        <span class="inline-flex items-center gap-2">
          <Terminal class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span v-if="!props.collapsed" class="text-xs font-medium">Terminal</span>
        </span>
        <span
          v-if="!props.collapsed"
          class="font-mono-meta text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated border border-border text-text-muted"
        >
          zsh
        </span>
      </button>
    </div>

    <!-- Navigation Links -->
    <nav class="flex-1 overflow-y-auto px-2.5 py-4 space-y-1">
      <p
        v-if="!props.collapsed"
        class="px-3 pb-2 font-mono-meta text-[10px] uppercase tracking-widest text-text-muted/70"
      >
        {{ t.nav.navigation }}
      </p>

      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        @click.prevent="handleNavClick(item.id)"
        class="group relative flex items-center gap-3 rounded-2xl min-h-[44px] transition-all duration-200"
        :class="[
          props.collapsed ? 'justify-center px-0' : 'px-3',
          activeSection === item.id
            ? 'bg-accent-muted text-text font-semibold border border-accent/35'
            : 'text-text-muted hover:text-text hover:bg-bg-subtle/70 border border-transparent',
        ]"
        :aria-current="activeSection === item.id ? 'location' : undefined"
        :aria-label="props.collapsed ? item.label : undefined"
        :title="props.collapsed ? item.label : undefined"
      >
        <component
          :is="item.icon"
          class="w-4 h-4 shrink-0 transition-colors"
          :class="activeSection === item.id ? 'text-accent' : 'text-text-muted group-hover:text-accent'"
          aria-hidden="true"
        />
        <span v-if="!props.collapsed" class="text-sm truncate flex-1">
          {{ item.label }}
        </span>
        <span
          v-if="!props.collapsed"
          class="font-mono-meta text-[10px]"
          :class="activeSection === item.id ? 'text-accent' : 'text-text-muted/60'"
        >
          {{ item.num }}
        </span>
      </a>
    </nav>

    <!-- Footer Controls -->
    <div
      class="p-3 border-t border-border bg-bg-subtle/40 flex items-center gap-1.5"
      :class="props.collapsed ? 'flex-col justify-center' : 'justify-between'"
    >
      <button
        type="button"
        @click="toggleLocale"
        class="inline-flex items-center justify-center px-2.5 h-10 rounded-xl border border-border bg-bg-elevated text-[11px] font-mono-meta font-semibold text-text hover:border-accent/50 transition-colors"
        :aria-label="locale === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'"
        :title="locale === 'en' ? 'Switch to Indonesian' : 'Switch to English'"
      >
        {{ locale.toUpperCase() }}
      </button>
      <button
        type="button"
        @click="emit('toggle-motion')"
        class="inline-flex items-center justify-center px-2.5 h-10 rounded-xl border border-border bg-bg-elevated text-[11px] font-mono-meta text-text-muted hover:text-text hover:border-accent/50 transition-colors"
        :aria-pressed="props.motionPaused"
        :title="props.motionPaused ? t.nav.resume3d : t.nav.pause3d"
      >
        {{ props.collapsed ? (props.motionPaused ? '3D' : '3D*') : (props.motionPaused ? t.nav.resume3d : t.nav.pause3d) }}
      </button>
      <ThemeToggle />
    </div>
  </aside>

  <!-- Mobile Slide-Over Glass Drawer (< lg) with macOS Genie effect -->
  <Teleport to="body">
    <Transition
      :duration="{ enter: 460, leave: 340 }"
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileOpen"
        data-lenis-prevent
        class="lg:hidden fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm overscroll-none"
        @click.self="closeMobile"
        @wheel.stop
        @touchmove.stop
      >
        <Transition name="mac-genie" appear>
          <aside
            v-if="mobileOpen"
            id="mobile-sidebar"
            aria-label="Mobile sidebar navigation"
            class="fixed top-3 right-3 bottom-3 w-[82vw] max-w-[320px] glass-window rounded-3xl flex flex-col overflow-hidden"
          >
          <div class="flex items-center justify-between px-4 py-3.5 border-b border-border bg-bg-subtle/60">
            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="closeMobile"
                class="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/15"
                aria-label="Close sidebar"
              />
              <span class="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/15" aria-hidden="true" />
              <span class="w-3 h-3 rounded-full bg-[#27C93F] border border-black/15" aria-hidden="true" />
            </div>
            <span class="font-mono-meta text-xs text-text-muted">navigation</span>
            <button
              type="button"
              @click="closeMobile"
              class="inline-flex items-center justify-center w-9 h-9 rounded-lg text-text-muted hover:text-text"
              aria-label="Close navigation"
            >
              <X class="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav data-lenis-prevent class="flex-1 overflow-y-auto overscroll-contain p-3 space-y-1">
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="`#${item.id}`"
              @click.prevent="handleNavClick(item.id)"
              class="flex items-center gap-3 px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-medium transition-colors"
              :class="
                activeSection === item.id
                  ? 'bg-accent-muted text-text font-semibold border border-accent/35'
                  : 'text-text-muted hover:text-text hover:bg-bg-subtle/70 border border-transparent'
              "
            >
              <component
                :is="item.icon"
                class="w-4 h-4 shrink-0"
                :class="activeSection === item.id ? 'text-accent' : 'text-text-muted'"
                aria-hidden="true"
              />
              <span class="flex-1">{{ item.label }}</span>
              <span class="font-mono-meta text-[11px] text-accent">{{ item.num }}</span>
            </a>
          </nav>

          <div class="p-4 border-t border-border bg-bg-subtle/40 flex items-center justify-between text-xs font-mono-meta text-text-muted">
            <span>Ananda A. H.</span>
            <span>{{ locale.toUpperCase() }}</span>
          </div>
          </aside>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
