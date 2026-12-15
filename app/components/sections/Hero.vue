<template>
  <section
    id="home"
    class="relative min-h-screen flex items-center overflow-hidden border-b border-border"
    aria-labelledby="hero-title"
  >
    <div class="container-editorial relative z-10 py-16 sm:py-24 lg:py-28 w-full">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-10 items-end">
        <!-- Left: Giant Swiss Editorial Display Name -->
        <div class="lg:col-span-7">
          <p class="font-mono-meta text-xs sm:text-sm text-text-muted tracking-wide mb-5 reveal-up">
            {{ t.hero.role }}
          </p>

          <h1
            id="hero-title"
            class="font-display font-extrabold text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.95] tracking-[-0.035em] text-text"
          >
            <span class="block overflow-hidden">
              <span class="block reveal-line">Ananda</span>
            </span>
            <span class="block overflow-hidden">
              <span class="block reveal-line" style="animation-delay: 90ms">Anugrah</span>
            </span>
            <span class="block overflow-hidden">
              <span class="block reveal-line text-accent" style="animation-delay: 180ms">Handyanto</span>
            </span>
          </h1>
        </div>

        <!-- Right: Soft Glass macOS Window with 3D Tilt & interactive traffic lights -->
        <div
          class="lg:col-span-5 lg:pb-2 reveal-up"
          style="animation-delay: 240ms"
        >
          <div class="glass-window tilt-3d rounded-3xl overflow-hidden" data-tilt-max="6">
            <MacWindowBar
              title="ananda@portfolio ~ /overview"
              :badge="heroCollapsed ? 'MINIMIZED' : '3D LIVE'"
              interactive
              @close="heroCollapsed = false"
              @minimize="heroCollapsed = !heroCollapsed"
              @expand="heroCollapsed = false"
            />

            <div v-if="!heroCollapsed" class="p-6 sm:p-7 flex flex-col gap-6">
              <p class="text-base sm:text-lg text-text-muted leading-relaxed">
                {{ t.hero.bio }}
              </p>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#projects"
                  class="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl bg-accent-solid text-accent-fg font-semibold text-sm sm:text-base hover:bg-accent-hover active:scale-[0.98] transition-all duration-200"
                >
                  {{ t.hero.ctaWork }}
                </a>
                <a
                  href="https://github.com/AnandaAnugrahHandyanto"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl border border-border-strong bg-bg-subtle/60 text-text font-medium text-sm sm:text-base hover:border-accent active:scale-[0.98] transition-all duration-200"
                >
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>{{ t.hero.ctaGithub }}</span>
                </a>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border text-xs font-mono-meta text-text-muted">
                <div class="flex flex-wrap items-center gap-2">
                  <span>{{ t.hero.status }}</span>
                  <span class="px-2 py-0.5 rounded bg-bg-subtle border border-border text-text font-medium">
                    {{ jakartaTime || '--:--' }} WIB
                  </span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    @click="$emit('open-recruiter')"
                    class="inline-flex items-center px-2.5 py-1.5 min-h-[36px] rounded-lg border border-accent/40 bg-accent-muted text-accent hover:bg-accent-solid hover:text-accent-fg transition-colors"
                  >
                    Recruiter Brief
                  </button>
                  <button
                    type="button"
                    @click="$emit('toggle-motion')"
                    class="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-border hover:border-accent/60 hover:text-text transition-colors"
                    :aria-pressed="motionPaused"
                  >
                    <span>{{ motionPaused ? t.nav.resume3d : t.nav.pause3d }}</span>
                  </button>
                </div>
              </div>

              <!-- Interactive 3D Shape Switcher -->
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60 text-[11px] font-mono-meta">
                <span class="text-text-muted">3D Geometry:</span>
                <div class="flex flex-wrap gap-1.5">
                  <button
                    v-for="item in shapes"
                    :key="item.id"
                    type="button"
                    @click="$emit('set-shape', item.id)"
                    class="px-2.5 py-1 min-h-[30px] rounded-lg border transition-colors"
                    :class="
                      activeShape === item.id
                        ? 'bg-accent-solid text-accent-fg border-accent-solid'
                        : 'bg-bg-subtle/60 text-text-muted border-border hover:text-text hover:border-accent/50'
                    "
                  >
                    {{ item.label }}
                  </button>
                </div>
              </div>
            </div>

            <div v-else class="px-6 py-4 flex items-center justify-between text-xs font-mono-meta text-text-muted">
              <span>{{ t.hero.minimized }}</span>
              <button
                type="button"
                @click="heroCollapsed = false"
                class="text-accent hover:underline py-1"
              >
                {{ t.hero.restore }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

defineProps<{
  motionPaused: boolean
  activeShape: 'icosahedron' | 'torusknot' | 'cube' | 'helix'
}>()

defineEmits<{
  (e: 'toggle-motion'): void
  (e: 'open-recruiter'): void
  (e: 'set-shape', shape: 'icosahedron' | 'torusknot' | 'cube' | 'helix'): void
}>()

const shapes = [
  { id: 'icosahedron' as const, label: 'Ico' },
  { id: 'torusknot' as const, label: 'Knot' },
  { id: 'cube' as const, label: 'Cube' },
  { id: 'helix' as const, label: 'Helix' },
]

const heroCollapsed = ref(false)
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

onMounted(() => {
  if (!import.meta.client) return
  updateClock()
  clockTimer = setInterval(updateClock, 30000)
})

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer)
})
</script>
