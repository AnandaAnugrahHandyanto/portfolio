<template>
  <div
    ref="container"
    class="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const props = defineProps<{
  scrollProgress: number
  paused: boolean
}>()

const container = ref<HTMLElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let heroGroup: THREE.Group | null = null
let midGroup: THREE.Group | null = null
let lowerGroup: THREE.Group | null = null
let particles: THREE.Points | null = null
let rafId: number | null = null

let mouseX = 0
let mouseY = 0
let smoothProgress = 0

function onPointerMove(e: MouseEvent) {
  mouseX = e.clientX / window.innerWidth - 0.5
  mouseY = e.clientY / window.innerHeight - 0.5
}

function renderOnce() {
  if (!renderer || !scene || !camera) return
  renderer.render(scene, camera)
}

function startLoop() {
  if (rafId !== null) return
  const tick = () => {
    if (!renderer || !scene || !camera || !heroGroup || !midGroup || !lowerGroup || !particles) return

    // Smoothly interpolate scroll progress for fluid 3D camera travel
    smoothProgress += (props.scrollProgress - smoothProgress) * 0.08

    // Camera travels vertically through the 3D layers as user scrolls
    camera.position.y = -smoothProgress * 22
    camera.position.x += (mouseX * 2.2 - camera.position.x) * 0.04
    camera.position.z = 14 + Math.sin(smoothProgress * Math.PI * 2) * 1.8
    camera.lookAt(mouseX * 0.8, camera.position.y - 0.5, 0)

    // Layer 1 (Overview / Hero): Icosahedron + Dual Rings
    heroGroup.rotation.y += 0.0045
    heroGroup.rotation.x += 0.002 + mouseY * 0.002
    const ringA = heroGroup.children[2]
    const ringB = heroGroup.children[3]
    if (ringA) ringA.rotation.z -= 0.004
    if (ringB) ringB.rotation.y += 0.005

    // Layer 2 (Projects / Approach / Stack): TorusKnot + Satellites
    midGroup.rotation.y -= 0.0035
    midGroup.rotation.x += 0.0025
    midGroup.rotation.z = smoothProgress * Math.PI

    // Layer 3 (Experience / Credentials / Contact): Architectural Gyroscope Rings
    lowerGroup.rotation.y += 0.004
    lowerGroup.rotation.z -= 0.003

    // Global 3D Orange Particle Field
    particles.rotation.y -= 0.0007
    particles.rotation.x = mouseY * 0.12

    renderer.render(scene, camera)

    if (!props.paused) {
      rafId = requestAnimationFrame(tick)
    } else {
      rafId = null
    }
  }
  rafId = requestAnimationFrame(tick)
}

watch(
  () => props.paused,
  (isPaused) => {
    if (!isPaused) {
      startLoop()
    } else if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  },
)

function handleResize() {
  if (!renderer || !camera) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderOnce()
}

onMounted(() => {
  if (!import.meta.client || !container.value) return

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120)
  camera.position.set(0, 0, 14)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  container.value.appendChild(renderer.domElement)

  // --- Layer 1: Hero Sculpture (y = 0) ---
  heroGroup = new THREE.Group()
  heroGroup.position.set(3.2, 0.3, -1)

  const icoMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(3.1, 1),
    new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true, transparent: true, opacity: 0.28 }),
  )
  heroGroup.add(icoMesh)

  const innerOcta = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.6, 0),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, wireframe: true, transparent: true, opacity: 0.42 }),
  )
  heroGroup.add(innerOcta)

  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, 0.035, 16, 90),
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.36 }),
  )
  ring1.rotation.x = Math.PI / 3
  heroGroup.add(ring1)

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(5.3, 0.02, 12, 90),
    new THREE.MeshBasicMaterial({ color: 0xfdba74, transparent: true, opacity: 0.22 }),
  )
  ring2.rotation.y = Math.PI / 4
  ring2.rotation.x = -Math.PI / 5
  heroGroup.add(ring2)

  scene.add(heroGroup)

  // --- Layer 2: Mid-Page TorusKnot & Orbiting Satellites (y = -11) ---
  midGroup = new THREE.Group()
  midGroup.position.set(-4.2, -11, -2.5)

  const knotMesh = new THREE.Mesh(
    new THREE.TorusKnotGeometry(2.3, 0.55, 84, 14),
    new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true, transparent: true, opacity: 0.2 }),
  )
  midGroup.add(knotMesh)

  const satA = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.75, 0),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, wireframe: true, transparent: true, opacity: 0.38 }),
  )
  satA.position.set(5.2, 1.5, 1.5)
  midGroup.add(satA)

  const satB = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.65, 0),
    new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true, transparent: true, opacity: 0.34 }),
  )
  satB.position.set(-3.6, -2.2, 1)
  midGroup.add(satB)

  scene.add(midGroup)

  // --- Layer 3: Lower-Page Architectural Gyroscope (y = -21.5) ---
  lowerGroup = new THREE.Group()
  lowerGroup.position.set(4.0, -21.5, -2)

  const gyroOuter = new THREE.Mesh(
    new THREE.TorusGeometry(3.8, 0.03, 16, 80),
    new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.32 }),
  )
  lowerGroup.add(gyroOuter)

  const gyroInner = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.025, 16, 72),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.28 }),
  )
  gyroInner.rotation.x = Math.PI / 2.4
  lowerGroup.add(gyroInner)

  const gyroCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 0),
    new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true, transparent: true, opacity: 0.35 }),
  )
  lowerGroup.add(gyroCore)

  scene.add(lowerGroup)

  // --- Full-Depth 3D Orange Particle Field ---
  const count = 260
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 32
    positions[i * 3 + 1] = 8 - Math.random() * 38
    positions[i * 3 + 2] = (Math.random() - 0.5) * 16
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xf97316, size: 0.075, transparent: true, opacity: 0.42 }),
  )
  scene.add(particles)

  renderOnce()

  if (!props.paused) {
    startLoop()
  }

  window.addEventListener('mousemove', onPointerMove, { passive: true })
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (import.meta.client) {
    window.removeEventListener('mousemove', onPointerMove)
    window.removeEventListener('resize', handleResize)
  }
  if (renderer) {
    renderer.dispose()
    if (container.value?.contains(renderer.domElement)) {
      container.value.removeChild(renderer.domElement)
    }
  }
})
</script>
