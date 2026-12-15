<template>
  <Teleport to="body">
    <Transition name="filter-stage">
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        data-lenis-prevent
        class="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 overscroll-none"
        @click.self="$emit('close')"
        @wheel.stop
        @touchmove.stop
      >
        <div class="glass-window rounded-3xl w-full max-w-2xl overflow-hidden border border-border-strong">
          <MacWindowBar
            title="spotlight ~ command palette"
            badge="ESC"
            interactive
            @close="$emit('close')"
            @minimize="$emit('close')"
            @expand="() => {}"
          />

          <!-- Search Input -->
          <div class="flex items-center gap-3 px-5 py-4 border-b border-border bg-bg-subtle/40">
            <Search class="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
            <label for="spotlight-input" class="sr-only">Search sections, projects, skills, or actions</label>
            <input
              id="spotlight-input"
              ref="inputRef"
              v-model="query"
              type="text"
              placeholder="Jump to section, search projects, or run an action..."
              class="w-full bg-transparent text-base text-text placeholder:text-text-muted/70 focus:outline-none"
              @keydown.down.prevent="moveSelection(1)"
              @keydown.up.prevent="moveSelection(-1)"
              @keydown.enter.prevent="executeSelected"
            />
            <span class="hidden sm:inline-flex font-mono-meta text-[11px] px-2 py-1 rounded-md border border-border text-text-muted">
              ⌘K
            </span>
          </div>

          <!-- Results List -->
          <div data-lenis-prevent class="max-h-[52vh] overflow-y-auto overscroll-contain p-3">
            <div v-if="filteredCommands.length === 0" class="py-10 text-center">
              <p class="text-sm font-medium text-text">No matching command for "{{ query }}"</p>
              <p class="text-xs text-text-muted mt-1">Try searching "Sekolah", "Laravel", "Email", or "Theme".</p>
            </div>

            <ul v-else role="listbox" class="space-y-1">
              <li
                v-for="(cmd, idx) in filteredCommands"
                :key="cmd.id"
                role="option"
                :aria-selected="idx === selectedIndex"
              >
                <button
                  type="button"
                  @click="runCommand(cmd)"
                  @mouseenter="selectedIndex = idx"
                  class="w-full flex items-center justify-between gap-3 px-4 py-3 min-h-[44px] rounded-xl text-left transition-colors"
                  :class="
                    idx === selectedIndex
                      ? 'bg-accent-muted text-text border border-accent/40'
                      : 'text-text-muted hover:text-text hover:bg-bg-subtle/60 border border-transparent'
                  "
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <component
                      :is="cmd.icon"
                      class="w-4 h-4 shrink-0"
                      :class="idx === selectedIndex ? 'text-accent' : 'text-text-muted'"
                      aria-hidden="true"
                    />
                    <div class="min-w-0">
                      <p class="text-sm font-medium text-text truncate">{{ cmd.label }}</p>
                      <p class="text-xs text-text-muted truncate">{{ cmd.hint }}</p>
                    </div>
                  </div>
                  <span class="font-mono-meta text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-bg-subtle text-text-muted shrink-0">
                    {{ cmd.group }}
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <!-- Footer hints -->
          <div class="px-5 py-3 border-t border-border bg-bg-subtle/40 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-meta text-text-muted">
            <div class="flex items-center gap-4">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>ESC Close</span>
            </div>
            <span v-if="statusNotice" class="text-accent">{{ statusNotice }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import {
  Search,
  Home,
  FolderKanban,
  Compass,
  Layers,
  Briefcase,
  Award,
  Mail,
  Copy,
  SunMoon,
  Sparkles,
  ExternalLink,
  Terminal,
} from 'lucide-vue-next'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { scrollToSection } from '~/composables/useNavigation'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useTheme } from '~/composables/useTheme'
import { useLocale } from '~/composables/useLocale'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'toggle-motion'): void
  (e: 'open-terminal'): void
  (e: 'open-recruiter'): void
}>()

const { toggleTheme } = useTheme()
const { toggleLocale } = useLocale()
const inputRef = ref<HTMLInputElement | null>(null)
const query = ref('')
const selectedIndex = ref(0)
const statusNotice = ref('')

interface CommandItem {
  id: string
  label: string
  hint: string
  group: 'Section' | 'Project' | 'Action'
  keywords: string
  icon: any
  action: () => void
}

const commands: CommandItem[] = [
  {
    id: 'nav-home',
    label: 'Overview / Home',
    hint: 'Return to top hero section',
    group: 'Section',
    keywords: 'home hero top overview',
    icon: Home,
    action: () => scrollToSection('home'),
  },
  {
    id: 'nav-projects',
    label: 'Projects & Case Studies',
    hint: 'Sekolah App, Edge Vision, Daily Installment Saver',
    group: 'Section',
    keywords: 'projects work portfolio sekolah edge vision laravel python kotlin',
    icon: FolderKanban,
    action: () => scrollToSection('projects'),
  },
  {
    id: 'nav-about',
    label: 'Engineering Approach',
    hint: 'How I work and core software principles',
    group: 'Section',
    keywords: 'about approach philosophy how i work',
    icon: Compass,
    action: () => scrollToSection('about'),
  },
  {
    id: 'nav-stack',
    label: 'Technical Stack',
    hint: 'Laravel, Vue, Nuxt, Go, Python, Docker, Linux, AOSP',
    group: 'Section',
    keywords: 'tech stack skills php typescript vue nuxt laravel docker linux android',
    icon: Layers,
    action: () => scrollToSection('tech-stack'),
  },
  {
    id: 'nav-experience',
    label: 'Experience Track Record',
    hint: 'Industry roles and open source contributions',
    group: 'Section',
    keywords: 'experience work history career oss',
    icon: Briefcase,
    action: () => scrollToSection('experience'),
  },
  {
    id: 'nav-certificates',
    label: 'Certifications & Credentials',
    hint: '16 Alibaba Cloud & CODEPOLITAN credentials',
    group: 'Section',
    keywords: 'certificates credentials alibaba cloud codepolitan',
    icon: Award,
    action: () => scrollToSection('certificates'),
  },
  {
    id: 'nav-contact',
    label: 'Contact & Direct Note',
    hint: 'Email, GitHub, LinkedIn, and direct message form',
    group: 'Section',
    keywords: 'contact email hire message',
    icon: Mail,
    action: () => scrollToSection('contact'),
  },
  {
    id: 'act-recruiter',
    label: 'Open Recruiter Quick View (15s Brief)',
    hint: 'Copyable candidate summary for HR and hiring managers',
    group: 'Action',
    keywords: 'recruiter hr hiring manager summary brief copy',
    icon: Briefcase,
    action: () => emit('open-recruiter'),
  },
  {
    id: 'act-terminal',
    label: 'Open Interactive Terminal (zsh)',
    hint: 'Run whoami, neofetch, projects, stack, and more',
    group: 'Action',
    keywords: 'terminal cli shell zsh neofetch bash',
    icon: Terminal,
    action: () => emit('open-terminal'),
  },
  {
    id: 'act-copy-email',
    label: 'Copy Email Address',
    hint: 'softwareengineer7779@gmail.com',
    group: 'Action',
    keywords: 'copy email mailto contact',
    icon: Copy,
    action: async () => {
      if (import.meta.client && navigator.clipboard) {
        await navigator.clipboard.writeText('softwareengineer7779@gmail.com')
        statusNotice.value = 'Email copied to clipboard'
        setTimeout(() => (statusNotice.value = ''), 1800)
      }
    },
  },
  {
    id: 'act-lang',
    label: 'Switch Language (EN / ID)',
    hint: 'Toggle between English and Bahasa Indonesia',
    group: 'Action',
    keywords: 'language bahasa indonesia english locale translate',
    icon: Compass,
    action: () => toggleLocale(),
  },
  {
    id: 'act-theme',
    label: 'Toggle Light / Dark Theme',
    hint: 'Switch between dark and light frosted glass appearance',
    group: 'Action',
    keywords: 'theme dark light mode appearance',
    icon: SunMoon,
    action: () => toggleTheme(),
  },
  {
    id: 'act-motion',
    label: 'Toggle 3D Background Motion',
    hint: 'Pause or resume the Three.js 3D geometric scene',
    group: 'Action',
    keywords: '3d motion pause resume animation',
    icon: Sparkles,
    action: () => emit('toggle-motion'),
  },
  {
    id: 'ext-github',
    label: 'Open GitHub Profile',
    hint: 'github.com/AnandaAnugrahHandyanto',
    group: 'Action',
    keywords: 'github code repos source',
    icon: ExternalLink,
    action: () => {
      if (import.meta.client) window.open('https://github.com/AnandaAnugrahHandyanto', '_blank', 'noopener,noreferrer')
    },
  },
  {
    id: 'ext-linkedin',
    label: 'Open LinkedIn Profile',
    hint: 'linkedin.com/in/nandofingerstyle',
    group: 'Action',
    keywords: 'linkedin profile network hr recruiter',
    icon: ExternalLink,
    action: () => {
      if (import.meta.client) window.open('https://www.linkedin.com/in/nandofingerstyle', '_blank', 'noopener,noreferrer')
    },
  },
]

const filteredCommands = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return commands
  return commands.filter(
    (c) =>
      c.label.toLowerCase().includes(q) ||
      c.hint.toLowerCase().includes(q) ||
      c.keywords.toLowerCase().includes(q),
  )
})

watch(filteredCommands, () => {
  selectedIndex.value = 0
})

watch(
  () => props.open,
  async (isOpen) => {
    setScrollLocked(isOpen)
    if (isOpen) {
      query.value = ''
      selectedIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

const moveSelection = (delta: number) => {
  const len = filteredCommands.value.length
  if (len === 0) return
  selectedIndex.value = (selectedIndex.value + delta + len) % len
}

const runCommand = (cmd: CommandItem) => {
  cmd.action()
  if (cmd.id !== 'act-copy-email') {
    emit('close')
  }
}

const executeSelected = () => {
  const cmd = filteredCommands.value[selectedIndex.value]
  if (cmd) runCommand(cmd)
}

const onGlobalKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => {
  if (import.meta.client) window.addEventListener('keydown', onGlobalKeydown)
})

onUnmounted(() => {
  setScrollLocked(false)
  if (import.meta.client) window.removeEventListener('keydown', onGlobalKeydown)
})
</script>
