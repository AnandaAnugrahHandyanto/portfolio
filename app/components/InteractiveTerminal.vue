<template>
  <Teleport to="body">
    <Transition name="filter-stage">
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive portfolio terminal"
        data-lenis-prevent
        class="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-none"
        @click.self="$emit('close')"
        @wheel.stop
        @touchmove.stop
      >
        <div
          class="glass-window rounded-3xl w-full max-w-3xl h-[75vh] max-h-[620px] flex flex-col overflow-hidden border border-border-strong"
          @click="focusInput"
        >
          <MacWindowBar
            title="ananda@portfolio ~ zsh"
            badge="INTERACTIVE"
            interactive
            @close="$emit('close')"
            @minimize="$emit('close')"
            @expand="() => {}"
          />

          <!-- Quick tap command chips (great for mobile & HRD) -->
          <div class="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-b border-border bg-bg-subtle/50">
            <span class="font-mono-meta text-[11px] text-text-muted mr-1">Quick run:</span>
            <button
              v-for="cmd in quickCommands"
              :key="cmd"
              type="button"
              @click.stop="executeCommand(cmd)"
              class="font-mono-meta text-xs px-2.5 py-1 min-h-[32px] rounded-lg border border-border bg-bg-elevated text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
            >
              {{ cmd }}
            </button>
          </div>

          <!-- Terminal Output -->
          <div
            ref="outputRef"
            data-lenis-prevent
            class="flex-1 overflow-y-auto overscroll-contain p-5 font-mono-meta text-xs sm:text-sm space-y-3 bg-bg/75"
          >
            <div v-for="(entry, i) in history" :key="i" class="space-y-1">
              <div v-if="entry.command" class="flex items-center gap-2">
                <span class="text-accent font-semibold">ananda@portfolio</span>
                <span class="text-text-muted">~ $</span>
                <span class="text-text">{{ entry.command }}</span>
              </div>
              <pre
                v-if="entry.output"
                class="whitespace-pre-wrap break-words leading-relaxed"
                :class="entry.isError ? 'text-red-400' : 'text-text-muted'"
              >{{ entry.output }}</pre>
            </div>

            <!-- Active prompt line -->
            <form @submit.prevent="handleSubmit" class="flex items-center gap-2 pt-1">
              <span class="text-accent font-semibold shrink-0">ananda@portfolio</span>
              <span class="text-text-muted shrink-0">~ $</span>
              <label for="terminal-cmd-input" class="sr-only">Terminal command</label>
              <input
                id="terminal-cmd-input"
                ref="inputRef"
                v-model="input"
                type="text"
                autocomplete="off"
                autocapitalize="off"
                spellcheck="false"
                placeholder="type 'help' or press Tab..."
                class="w-full bg-transparent text-text placeholder:text-text-muted/50 focus:outline-none"
                @keydown.tab.prevent="autocomplete"
                @keydown.up.prevent="browseHistory(-1)"
                @keydown.down.prevent="browseHistory(1)"
              />
            </form>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useTheme } from '~/composables/useTheme'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { toggleTheme, isDark } = useTheme()
const inputRef = ref<HTMLInputElement | null>(null)
const outputRef = ref<HTMLElement | null>(null)
const input = ref('')

const quickCommands = ['help', 'neofetch', 'whoami', 'projects', 'stack', 'contact', 'clear'] as const
const allCommands = ['help', 'whoami', 'neofetch', 'projects', 'stack', 'certs', 'contact', 'theme', 'clear', 'exit']

interface TerminalEntry {
  command?: string
  output?: string
  isError?: boolean
}

const history = ref<TerminalEntry[]>([
  {
    output: 'Ananda Anugrah Handyanto Portfolio Shell v2.0\nType "help" to list available commands, or click a quick command above.',
  },
])

const commandLog = ref<string[]>([])
const logIndex = ref(-1)

const scrollToBottom = async () => {
  await nextTick()
  if (outputRef.value) {
    outputRef.value.scrollTop = outputRef.value.scrollHeight
  }
}

const focusInput = () => {
  inputRef.value?.focus()
}

const executeCommand = async (raw: string) => {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return

  commandLog.value.push(cmd)
  logIndex.value = commandLog.value.length

  if (cmd === 'clear') {
    history.value = []
    input.value = ''
    return
  }

  if (cmd === 'exit') {
    input.value = ''
    emit('close')
    return
  }

  let output = ''
  let isError = false

  switch (cmd) {
    case 'help':
      output = [
        'Available commands:',
        '  whoami     Display engineer profile summary',
        '  neofetch   Show system & engineering stack overview',
        '  projects   List production projects & live links',
        '  stack      List core languages, frameworks, and DevOps tools',
        '  certs      Show certification summary',
        '  contact    Display direct email, GitHub, and LinkedIn',
        '  theme      Toggle Light / Dark frosted glass mode',
        '  clear      Clear terminal output',
        '  exit       Close terminal window',
      ].join('\n')
      break
    case 'whoami':
      output = [
        'Name   : Ananda Anugrah Handyanto',
        'Role   : Software Engineer (Laravel, Vue/Nuxt, Backend & Systems)',
        'Status : Available for freelance, contract, and full-time roles',
      ].join('\n')
      break
    case 'neofetch':
      output = [
        '    /\\       ananda@portfolio',
        '   /  \\      ----------------',
        '  / /\\ \\     OS       : Linux / Android (AOSP & LineageOS)',
        ' / ____ \\    Backend  : Laravel 12, PHP, Node.js, Go, Python',
        '/_/    \\_\\   Frontend : Vue 3, Nuxt 4, TypeScript, Tailwind CSS',
        '             Data     : PostgreSQL, MariaDB, MySQL, Redis, SQLite',
        '             Infra    : Docker, Podman, Nginx, Terraform, Ansible',
      ].join('\n')
      break
    case 'projects':
      output = [
        '01. Sekolah App          Laravel 12 + Inertia.js + Midtrans (sekolah.anandaanugrah.me)',
        '02. Edge Vision          Python + Flask + OpenCV + NumPy    (edgevision.anandaanugrah.me)',
        '03. Kas MA-Alamanah      PHP Financial Record System',
        '04. Daily Installment    Kotlin + Jetpack Compose + Room MVVM',
        '05. SIM Akademik         Web Student Information System',
        '06. Calendar App         Web Calendar + Javanese Pasaran Dates',
      ].join('\n')
      break
    case 'stack':
      output = [
        'Languages : PHP, TypeScript, JavaScript, SQL, Go, Python, C++, Bash',
        'Frontend  : Vue, Nuxt, Tailwind CSS, Inertia.js, Pinia, Vitest',
        'Backend   : Laravel, Node.js, REST API, GraphQL',
        'Database  : MySQL, PostgreSQL, Redis, SQLite',
        'DevOps    : Linux, Docker, Podman, Nginx, GitHub Actions, Terraform, Ansible',
        'Mobile    : Android, AOSP, LineageOS, Kernel Development, SELinux',
      ].join('\n')
      break
    case 'certs':
      output = [
        'Verified Credentials (16 total):',
        '  - Alibaba Cloud Certified Developer (2024)',
        '  - Alibaba Cloud Academy: ACK, Ansible, ARMS, CLI, Function Compute, DevOps, Git, IaC, Jenkins, ROS, Serverless',
        '  - CODEPOLITAN: HTML, CSS, Bootstrap CSS, JavaScript',
      ].join('\n')
      break
    case 'contact':
      output = [
        'Email    : softwareengineer7779@gmail.com',
        'GitHub   : https://github.com/AnandaAnugrahHandyanto',
        'LinkedIn : https://www.linkedin.com/in/nandofingerstyle',
      ].join('\n')
      break
    case 'theme':
      toggleTheme()
      output = `Theme switched to ${isDark.value ? 'Dark' : 'Light'} mode.`
      break
    default:
      output = `zsh: command not found: ${cmd}. Type "help" for available commands.`
      isError = true
  }

  history.value.push({ command: cmd, output, isError })
  input.value = ''
  await scrollToBottom()
}

const handleSubmit = () => {
  executeCommand(input.value)
}

const autocomplete = () => {
  const q = input.value.trim().toLowerCase()
  if (!q) return
  const match = allCommands.find((c) => c.startsWith(q))
  if (match) input.value = match
}

const browseHistory = (delta: number) => {
  if (commandLog.value.length === 0) return
  const next = Math.min(commandLog.value.length, Math.max(0, logIndex.value + delta))
  logIndex.value = next
  input.value = next < commandLog.value.length ? commandLog.value[next] : ''
}

watch(
  () => props.open,
  async (isOpen) => {
    setScrollLocked(isOpen)
    if (isOpen) {
      await nextTick()
      inputRef.value?.focus()
      await scrollToBottom()
    }
  },
)

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => {
  if (import.meta.client) window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  setScrollLocked(false)
  if (import.meta.client) window.removeEventListener('keydown', onKeydown)
})
</script>
