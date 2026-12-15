<template>
  <Teleport to="body">
    <Transition name="filter-stage">
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-label="Recruiter Quick View"
        data-lenis-prevent
        class="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-none"
        @click.self="$emit('close')"
        @wheel.stop
        @touchmove.stop
      >
        <div class="glass-window rounded-3xl w-full max-w-2xl max-h-[86vh] flex flex-col overflow-hidden border border-border-strong">
          <MacWindowBar
            title="recruiter-brief ~ summary"
            badge="15s BRIEF"
            interactive
            @close="$emit('close')"
            @minimize="$emit('close')"
            @expand="() => {}"
          />

          <div data-lenis-prevent class="p-6 sm:p-8 overflow-y-auto overscroll-contain space-y-6 bg-bg/50">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p class="font-mono-meta text-xs text-accent uppercase tracking-wider">
                  {{ locale === 'id' ? 'Ringkasan Kandidat' : 'Candidate Snapshot' }}
                </p>
                <h2 class="font-display font-bold text-2xl sm:text-3xl text-text mt-1">
                  Ananda Anugrah Handyanto
                </h2>
                <p class="text-sm text-text-muted mt-1">
                  Software Engineer (Fullstack / Backend, Laravel &amp; Vue/Nuxt)
                </p>
              </div>

              <button
                type="button"
                @click="copySummary"
                class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-accent-solid text-accent-fg text-sm font-semibold hover:bg-accent-hover active:scale-95 transition-all"
              >
                <Check v-if="copied" class="w-4 h-4" aria-hidden="true" />
                <Copy v-else class="w-4 h-4" aria-hidden="true" />
                <span>
                  {{ copied ? (locale === 'id' ? 'Tersalin' : 'Copied') : (locale === 'id' ? 'Salin Ringkasan' : 'Copy Summary') }}
                </span>
              </button>
            </div>

            <div class="grid sm:grid-cols-2 gap-4">
              <div class="p-4 rounded-2xl border border-border bg-bg-elevated">
                <p class="font-mono-meta text-[11px] text-accent uppercase mb-1.5">
                  {{ locale === 'id' ? 'Posisi Target' : 'Target Roles' }}
                </p>
                <p class="text-sm text-text font-medium">
                  Fullstack Engineer, Backend Engineer (Laravel / Node / Go)
                </p>
              </div>

              <div class="p-4 rounded-2xl border border-border bg-bg-elevated">
                <p class="font-mono-meta text-[11px] text-accent uppercase mb-1.5">
                  {{ locale === 'id' ? 'Ketersediaan & Zona Waktu' : 'Availability & Timezone' }}
                </p>
                <p class="text-sm text-text font-medium">
                  Freelance, Contract, Full-Time
                </p>
                <p class="font-mono-meta text-xs text-accent mt-1">
                  Local time: {{ jakartaTime || '--:--' }} WIB (UTC+7)
                </p>
              </div>
            </div>

            <div class="p-5 rounded-2xl border border-border bg-bg-elevated space-y-2">
              <p class="font-mono-meta text-[11px] text-accent uppercase">
                {{ locale === 'id' ? 'Stack Produksi Utama' : 'Core Production Stack' }}
              </p>
              <p class="text-sm text-text-muted leading-relaxed">
                Laravel 12, PHP, Vue 3, Nuxt 4, TypeScript, Inertia.js, PostgreSQL, MariaDB, MySQL, Redis, Python (Flask/OpenCV), Kotlin (Jetpack Compose), Docker, Linux, GitHub Actions.
              </p>
            </div>

            <div class="p-5 rounded-2xl border border-border bg-bg-elevated space-y-3">
              <p class="font-mono-meta text-[11px] text-accent uppercase">
                {{ locale === 'id' ? 'Bukti Sistem Produksi' : 'Key Production Proof' }}
              </p>
              <ul class="space-y-2 text-sm text-text-muted">
                <li>
                  <strong class="text-text">Sekolah App:</strong> Laravel 12 + Inertia.js + MariaDB + Midtrans payment gateway (sekolah.anandaanugrah.me)
                </li>
                <li>
                  <strong class="text-text">Edge Vision:</strong> Python + Flask + OpenCV + NumPy computer vision API &amp; web UI (edgevision.anandaanugrah.me)
                </li>
                <li>
                  <strong class="text-text">Credentials:</strong> Alibaba Cloud Certified Developer (2024) + 15 technical certifications
                </li>
              </ul>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border text-xs font-mono-meta text-text-muted">
              <span>softwareengineer7779@gmail.com</span>
              <div class="flex items-center gap-4">
                <a
                  href="https://github.com/AnandaAnugrahHandyanto"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-accent hover:underline"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/nandofingerstyle"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-accent hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { Copy, Check } from 'lucide-vue-next'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useLocale } from '~/composables/useLocale'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { locale } = useLocale()
const copied = ref(false)
const jakartaTime = ref('')
let clockTimer: ReturnType<typeof setInterval> | null = null

const updateClock = () => {
  try {
    jakartaTime.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    jakartaTime.value = ''
  }
}

const summaryText = [
  'Candidate: Ananda Anugrah Handyanto',
  'Role: Software Engineer (Fullstack / Backend: Laravel, Vue/Nuxt)',
  'Availability: Freelance, Contract, Full-Time (WIB / UTC+7)',
  'Core Stack: Laravel 12, PHP, Vue 3, Nuxt 4, TypeScript, PostgreSQL, MariaDB, Redis, Python/OpenCV, Docker, Linux',
  'Featured Work: Sekolah App (https://sekolah.anandaanugrah.me), Edge Vision (https://edgevision.anandaanugrah.me)',
  'Portfolio: https://anandaanugrah.me/',
  'Email: softwareengineer7779@gmail.com',
  'GitHub: https://github.com/AnandaAnugrahHandyanto',
  'LinkedIn: https://www.linkedin.com/in/nandofingerstyle',
].join('\n')

const copySummary = async () => {
  if (!import.meta.client || !navigator.clipboard) return
  await navigator.clipboard.writeText(summaryText)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

watch(
  () => props.open,
  (isOpen) => {
    setScrollLocked(isOpen)
  },
)

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => {
  if (import.meta.client) {
    updateClock()
    clockTimer = setInterval(updateClock, 30000)
    window.addEventListener('keydown', onKeydown)
  }
})

onUnmounted(() => {
  setScrollLocked(false)
  if (clockTimer) clearInterval(clockTimer)
  if (import.meta.client) window.removeEventListener('keydown', onKeydown)
})
</script>
