<template>
  <section
    id="home"
    class="min-h-screen flex items-center justify-center relative overflow-hidden"
    aria-labelledby="hero-title"
  >
    <!-- Background particles -->
    <div class="absolute inset-0" ref="particlesContainer" />

    <div class="container-custom relative z-10 py-20 lg:py-32">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Eyebrow label -->
        <div class="mb-6 animate-slide-up">
          <span class="inline-block px-4 py-1.5 bg-accent-muted/30 border border-accent/30 rounded-full">
            <span class="text-xs font-medium uppercase tracking-wider text-accent">SOFTWARE ENGINEER</span>
          </span>
        </div>

        <!-- Title -->
        <h1
          id="hero-title"
          class="font-sans font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-text animate-slide-up"
        >
          <span class="block mb-2 md:mb-2">Ananda</span>
          <span class="block mb-2 md:mb-2">Anugrah</span>
          <span class="block">Handyanto</span>
        </h1>

        <!-- Description -->
        <p
          class="mt-8 lg:mt-10 max-w-2xl mx-auto text-lg lg:text-xl text-text-muted leading-relaxed animate-slide-up animate-delay-200"
        >
          Software engineer building production-grade web applications using Laravel and Vue ecosystem.
        </p>

        <!-- Buttons -->
        <div class="mt-12 lg:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-300">
          <a
            href="#"
            class="px-8 py-4 rounded-lg bg-accent text-bg font-medium text-base hover:bg-accent-hover transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
            download
          >
            Download Resume
          </a>
          <a
            href="https://github.com/AnandaAnugrahHandyanto"
            target="_blank"
            rel="noopener noreferrer"
            class="px-8 py-4 rounded-lg border border-border bg-bg-elevated/50 text-text font-medium text-base hover:border-accent/50 hover:bg-bg-elevated transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            View GitHub
          </a>
        </div>

        <!-- Scroll indicator -->
        <div class="mt-20 lg:mt-24 animate-fade-in animate-delay-400">
          <div class="flex flex-col items-center gap-2 text-text-muted text-sm">
            <span>Scroll to explore</span>
            <div class="w-px h-8 bg-gradient-to-b from-accent to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const particlesContainer = ref<HTMLElement | null>(null)
let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let particles: THREE.Points | null = null
let animationId: number | null = null
let geometry: THREE.BufferGeometry | null = null
let material: THREE.PointsMaterial | null = null

onMounted(() => {
  if (!particlesContainer.value) return

  // Three.js setup
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 60

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  particlesContainer.value.appendChild(renderer.domElement)

  // Particles
  const count = 200
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    const radius = 30 + Math.random() * 40
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)

    const color = new THREE.Color()
    color.setHSL(0.55, 0.7, 0.5)
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b

    sizes[i] = 0.8
  }

  geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

  material = new THREE.PointsMaterial({
    size: 1,
    vertexColors: true,
    transparent: true,
    opacity: 0.12,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })

  particles = new THREE.Points(geometry, material)
  scene.add(particles)

  function animate() {
    if (!particles || !renderer || !scene || !camera) return
    animationId = requestAnimationFrame(animate)
    particles.rotation.x += 0.00003
    particles.rotation.y += 0.00005
    renderer.render(scene, camera)
  }
  animate()
  window.addEventListener('resize', onResize)
})

function onResize() {
  if (!renderer || !camera || !particlesContainer.value) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  if (renderer) {
    renderer.dispose()
    if (particlesContainer.value?.contains(renderer.domElement)) {
      particlesContainer.value.removeChild(renderer.domElement)
    }
  }
  if (geometry) geometry.dispose()
  if (material) material.dispose()
  window.removeEventListener('resize', onResize)
})
</script>