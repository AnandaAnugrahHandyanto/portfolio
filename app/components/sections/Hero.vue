<template>
  <section
    id="home"
    class="relative min-h-[calc(100vh-4.5rem)] flex items-center overflow-hidden border-b border-border"
    aria-labelledby="hero-title"
    @mousemove="onPointerMove"
  >
    <!-- Interactive architectural node field (subtle, pausable, reduced-motion safe) -->
    <canvas
      ref="canvasRef"
      class="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      aria-hidden="true"
    />

    <div class="container-editorial relative z-10 py-16 sm:py-24 lg:py-28 w-full">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-10 items-end">
        <!-- Left: Giant Swiss Editorial Display Name -->
        <div class="lg:col-span-7">
          <p class="font-mono-meta text-xs sm:text-sm text-text-muted tracking-wide mb-5 reveal-up">
            Software Engineer / Laravel &amp; Vue Ecosystem
          </p>

          <h1
            id="hero-title"
            class="font-display font-extrabold text-[clamp(2.85rem,7.2vw,6.25rem)] leading-[0.95] tracking-[-0.035em] text-text"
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

        <!-- Right: Soft Glass macOS Window with interactive traffic lights -->
        <div
          class="lg:col-span-5 lg:pb-2 reveal-up"
          style="animation-delay: 240ms"
        >
          <div class="glass-window rounded-2xl overflow-hidden transition-all duration-300">
            <MacWindowBar
              title="ananda@portfolio ~ /overview"
              :badge="heroCollapsed ? 'MINIMIZED' : 'LIVE'"
              interactive
              @close="heroCollapsed = false"
              @minimize="heroCollapsed = !heroCollapsed"
              @expand="heroCollapsed = false"
            />

            <div v-if="!heroCollapsed" class="p-6 sm:p-7 flex flex-col gap-6">
              <p class="text-base sm:text-lg text-text-muted leading-relaxed">
                I design and build production web applications with Laravel, Vue, and Nuxt. Focused on clear architecture, measurable performance, and software that stays maintainable after launch.
              </p>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#projects"
                  class="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl bg-accent text-accent-fg font-semibold text-sm sm:text-base hover:bg-accent-hover active:scale-[0.98] transition-all duration-200"
                >
                  Inspect Selected Work
                </a>
                <a
                  href="https://github.com/AnandaAnugrahHandyanto"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl border border-border-strong bg-bg-subtle/60 text-text font-medium text-sm sm:text-base hover:border-text active:scale-[0.98] transition-all duration-200"
                >
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>Read Code on GitHub</span>
                </a>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border text-xs font-mono-meta text-text-muted">
                <span>Available for contract &amp; full-time roles</span>
                <button
                  type="button"
                  @click="toggleMotion"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-border hover:border-border-strong hover:text-text transition-colors"
                  :aria-pressed="isPaused"
                >
                  <span>{{ isPaused ? 'Resume motion' : 'Pause motion' }}</span>
                </button>
              </div>
            </div>

            <div v-else class="px-6 py-4 flex items-center justify-between text-xs font-mono-meta text-text-muted">
              <span>Overview window minimized</span>
              <button
                type="button"
                @click="heroCollapsed = false"
                class="text-accent hover:underline py-1"
              >
                Restore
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

const canvasRef = ref<HTMLCanvasElement | null>(null)
const isPaused = ref(false)
const heroCollapsed = ref(false)

let rafId: number | null = null
let pointerX = -999
let pointerY = -999

interface NodePoint {
  x: number
  y: number
  vx: number
  vy: number
}

let nodes: NodePoint[] = []

function onPointerMove(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  pointerX = e.clientX - rect.left
  pointerY = e.clientY - rect.top
}

function toggleMotion() {
  isPaused.value = !isPaused.value
  if (!isPaused.value) {
    startLoop()
  } else if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function initNodes(width: number, height: number) {
  const count = Math.min(36, Math.max(16, Math.floor((width * height) / 38000)))
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
  }))
}

function drawFrame() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const styles = getComputedStyle(document.documentElement)
  const borderColor = styles.getPropertyValue('--color-border-strong').trim() || '#3f3f46'
  const accentColor = styles.getPropertyValue('--color-accent').trim() || '#3b82f6'

  ctx.clearRect(0, 0, width, height)

  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i]
    if (!isPaused.value) {
      n.x += n.vx
      n.y += n.vy
      if (n.x < 0 || n.x > width) n.vx *= -1
      if (n.y < 0 || n.y > height) n.vy *= -1
    }

    // Subtle pointer attraction
    const dx = pointerX - n.x
    const dy = pointerY - n.y
    const dist = Math.hypot(dx, dy)
    const isNearPointer = dist < 170

    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j]
      const segDist = Math.hypot(n.x - m.x, n.y - m.y)
      if (segDist < 150) {
        ctx.beginPath()
        ctx.moveTo(n.x, n.y)
        ctx.lineTo(m.x, m.y)
        ctx.strokeStyle = isNearPointer ? accentColor : borderColor
        ctx.globalAlpha = (1 - segDist / 150) * (isNearPointer ? 0.35 : 0.22)
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }

    ctx.beginPath()
    ctx.arc(n.x, n.y, isNearPointer ? 2.5 : 1.75, 0, Math.PI * 2)
    ctx.fillStyle = isNearPointer ? accentColor : borderColor
    ctx.globalAlpha = isNearPointer ? 0.75 : 0.45
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function startLoop() {
  if (rafId !== null) return
  const tick = () => {
    drawFrame()
    if (!isPaused.value) {
      rafId = requestAnimationFrame(tick)
    } else {
      rafId = null
    }
  }
  rafId = requestAnimationFrame(tick)
}

function handleResize() {
  const canvas = canvasRef.value
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  canvas.width = width * dpr
  canvas.height = height * dpr
  const ctx = canvas.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  initNodes(width, height)
  drawFrame()
}

onMounted(() => {
  if (!import.meta.client) return
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  isPaused.value = prefersReduced
  handleResize()
  if (!prefersReduced) {
    startLoop()
  }
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (import.meta.client) {
    window.removeEventListener('resize', handleResize)
  }
})
</script>
