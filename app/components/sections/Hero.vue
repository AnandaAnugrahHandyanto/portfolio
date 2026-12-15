<template>
  <section
    id="home"
    class="relative min-h-screen flex items-center overflow-hidden border-b border-border"
    aria-labelledby="hero-title"
    @mousemove="onPointerMove"
  >
    <!-- Interactive Three.js 3D Geometric Scene (pausable, reduced-motion safe) -->
    <div
      ref="threeContainer"
      class="absolute inset-0 w-full h-full pointer-events-none"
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
          <div class="glass-window tilt-3d rounded-2xl overflow-hidden" data-tilt-max="6">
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
                I design and build production web applications with Laravel, Vue, and Nuxt. Focused on clear architecture, measurable performance, and software that stays maintainable after launch.
              </p>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#projects"
                  class="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl bg-accent-solid text-accent-fg font-semibold text-sm sm:text-base hover:bg-accent-hover active:scale-[0.98] transition-all duration-200"
                >
                  Inspect Selected Work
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
                  <span>Read Code on GitHub</span>
                </a>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border text-xs font-mono-meta text-text-muted">
                <span>Available for contract &amp; full-time roles</span>
                <button
                  type="button"
                  @click="toggleMotion"
                  class="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg border border-border hover:border-accent/60 hover:text-text transition-colors"
                  :aria-pressed="isPaused"
                >
                  <span>{{ isPaused ? 'Resume 3D' : 'Pause 3D' }}</span>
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
import * as THREE from 'three'
import MacWindowBar from '~/components/MacWindowBar.vue'

const threeContainer = ref<HTMLElement | null>(null)
const isPaused = ref(false)
const heroCollapsed = ref(false)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let coreGroup: THREE.Group | null = null
let outerRing: THREE.Mesh | null = null
let particles: THREE.Points | null = null
let rafId: number | null = null

let targetRotX = 0
let targetRotY = 0

function onPointerMove(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5
  const ny = (e.clientY - rect.top) / rect.height - 0.5
  targetRotY = nx * 0.65
  targetRotX = ny * 0.45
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

function startLoop() {
  if (rafId !== null) return
  const tick = () => {
    if (!renderer || !scene || !camera || !coreGroup || !outerRing || !particles) return

    coreGroup.rotation.y += 0.0045
    coreGroup.rotation.x += 0.002
    coreGroup.rotation.y += (targetRotY - coreGroup.rotation.y) * 0.03
    coreGroup.rotation.x += (targetRotX - coreGroup.rotation.x) * 0.03

    outerRing.rotation.z -= 0.003
    outerRing.rotation.x += 0.0015

    particles.rotation.y -= 0.0008

    renderer.render(scene, camera)

    if (!isPaused.value) {
      rafId = requestAnimationFrame(tick)
    } else {
      rafId = null
    }
  }
  rafId = requestAnimationFrame(tick)
}

function handleResize() {
  if (!renderer || !camera || !threeContainer.value) return
  const w = threeContainer.value.clientWidth
  const h = threeContainer.value.clientHeight
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  renderer.setSize(w, h)
  if (scene) renderer.render(scene, camera)
}

onMounted(() => {
  if (!import.meta.client || !threeContainer.value) return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  isPaused.value = prefersReduced

  const width = threeContainer.value.clientWidth
  const height = threeContainer.value.clientHeight

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
  camera.position.set(0, 0, 14)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  threeContainer.value.appendChild(renderer.domElement)

  // 3D Wireframe Icosahedron + Inner Octahedron in Warm Orange
  coreGroup = new THREE.Group()
  coreGroup.position.set(2.4, 0.4, 0)

  const icoGeo = new THREE.IcosahedronGeometry(3.2, 1)
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  })
  const icoMesh = new THREE.Mesh(icoGeo, icoMat)
  coreGroup.add(icoMesh)

  const innerGeo = new THREE.OctahedronGeometry(1.7, 0)
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xfb923c,
    wireframe: true,
    transparent: true,
    opacity: 0.4,
  })
  const innerMesh = new THREE.Mesh(innerGeo, innerMat)
  coreGroup.add(innerMesh)

  // Orbiting 3D Torus Ring
  const ringGeo = new THREE.TorusGeometry(4.6, 0.035, 16, 80)
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0.35,
  })
  outerRing = new THREE.Mesh(ringGeo, ringMat)
  outerRing.rotation.x = Math.PI / 3
  coreGroup.add(outerRing)

  scene.add(coreGroup)

  // 3D Floating Dust Field
  const count = 140
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 26
    positions[i * 3 + 1] = (Math.random() - 0.5) * 16
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const pMat = new THREE.PointsMaterial({
    color: 0xf97316,
    size: 0.07,
    transparent: true,
    opacity: 0.45,
  })
  particles = new THREE.Points(pGeo, pMat)
  scene.add(particles)

  renderer.render(scene, camera)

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
  if (renderer) {
    renderer.dispose()
    if (threeContainer.value?.contains(renderer.domElement)) {
      threeContainer.value.removeChild(renderer.domElement)
    }
  }
})
</script>
