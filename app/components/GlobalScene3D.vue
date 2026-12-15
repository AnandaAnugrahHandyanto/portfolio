<template>
  <div
    ref="container"
    class="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import type * as ThreeNS from 'three'

export type Shape3D = 'icosahedron' | 'torusknot' | 'cube' | 'helix'

const props = defineProps<{
  scrollProgress: number
  paused: boolean
  shape: Shape3D
}>()

const container = ref<HTMLElement | null>(null)

let THREE: typeof ThreeNS | null = null
let renderer: ThreeNS.WebGLRenderer | null = null
let scene: ThreeNS.Scene | null = null
let camera: ThreeNS.PerspectiveCamera | null = null
let heroGroup: ThreeNS.Group | null = null
let midGroup: ThreeNS.Group | null = null
let lowerGroup: ThreeNS.Group | null = null
let particles: ThreeNS.Points | null = null
let rafId: number | null = null
let isDestroyed = false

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

function disposeObject3D(obj: ThreeNS.Object3D) {
  if (!THREE) return
  if (obj instanceof THREE.Mesh) {
    obj.geometry.dispose()
    if (Array.isArray(obj.material)) {
      obj.material.forEach((m) => m.dispose())
    } else {
      obj.material.dispose()
    }
  }
  obj.children.forEach(disposeObject3D)
}

function buildHeroGeometry(shape: Shape3D) {
  if (!THREE || !heroGroup) return

  while (heroGroup.children.length > 0) {
    const child = heroGroup.children[0]
    heroGroup.remove(child)
    disposeObject3D(child)
  }

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    wireframe: true,
    transparent: true,
    opacity: 0.3,
  })
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xfb923c,
    wireframe: true,
    transparent: true,
    opacity: 0.44,
  })

  if (shape === 'torusknot') {
    heroGroup.add(new THREE.Mesh(new THREE.TorusKnotGeometry(2.4, 0.55, 96, 16), wireMat))
    heroGroup.add(new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), innerMat))
  } else if (shape === 'cube') {
    const outer = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.8, 3.8, 3, 3, 3), wireMat)
    const inner = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 2.0, 2, 2, 2), innerMat)
    inner.rotation.set(Math.PI / 4, Math.PI / 4, 0)
    heroGroup.add(outer, inner)
  } else if (shape === 'helix') {
    const helixGroup = new THREE.Group()
    for (let i = 0; i < 24; i++) {
      const t = (i / 24) * Math.PI * 4
      const y = (i - 12) * 0.32
      const r = 2.0
      const nodeA = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), wireMat)
      nodeA.position.set(Math.cos(t) * r, y, Math.sin(t) * r)
      const nodeB = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), innerMat)
      nodeB.position.set(Math.cos(t + Math.PI) * r, y, Math.sin(t + Math.PI) * r)
      helixGroup.add(nodeA, nodeB)
    }
    heroGroup.add(helixGroup)
  } else {
    heroGroup.add(new THREE.Mesh(new THREE.IcosahedronGeometry(3.1, 1), wireMat))
    heroGroup.add(new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 0), innerMat))
  }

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

  renderOnce()
}

function startLoop() {
  if (rafId !== null || isDestroyed) return
  const tick = () => {
    if (!renderer || !scene || !camera || !heroGroup || !midGroup || !lowerGroup || !particles) return

    smoothProgress += (props.scrollProgress - smoothProgress) * 0.08

    camera.position.y = -smoothProgress * 22
    camera.position.x += (mouseX * 2.2 - camera.position.x) * 0.04
    camera.position.z = 14 + Math.sin(smoothProgress * Math.PI * 2) * 1.8
    camera.lookAt(mouseX * 0.8, camera.position.y - 0.5, 0)

    heroGroup.rotation.y += 0.0045
    heroGroup.rotation.x += 0.002 + mouseY * 0.002
    const len = heroGroup.children.length
    if (len >= 2) {
      heroGroup.children[len - 2].rotation.z -= 0.004
      heroGroup.children[len - 1].rotation.y += 0.005
    }

    midGroup.rotation.y -= 0.0035
    midGroup.rotation.x += 0.0025
    midGroup.rotation.z = smoothProgress * Math.PI

    lowerGroup.rotation.y += 0.004
    lowerGroup.rotation.z -= 0.003

    particles.rotation.y -= 0.0007
    particles.rotation.x = mouseY * 0.12

    renderer.render(scene, camera)

    if (!props.paused && !isDestroyed) {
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

watch(
  () => props.shape,
  (nextShape) => {
    buildHeroGeometry(nextShape)
  },
)

function handleResize() {
  if (!renderer || !camera) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderOnce()
}

onMounted(async () => {
  if (!import.meta.client || !container.value) return

  // Dynamic code-split import so Three.js never blocks initial page paint
  THREE = await import('three')
  if (isDestroyed || !container.value) return

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120)
  camera.position.set(0, 0, 14)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  container.value.appendChild(renderer.domElement)

  heroGroup = new THREE.Group()
  heroGroup.position.set(3.2, 0.3, -1)
  scene.add(heroGroup)
  buildHeroGeometry(props.shape)

  midGroup = new THREE.Group()
  midGroup.position.set(-4.2, -11, -2.5)
  midGroup.add(
    new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.3, 0.55, 84, 14),
      new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true, transparent: true, opacity: 0.2 }),
    ),
  )
  const satA = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.75, 0),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, wireframe: true, transparent: true, opacity: 0.38 }),
  )
  satA.position.set(5.2, 1.5, 1.5)
  midGroup.add(satA)
  scene.add(midGroup)

  lowerGroup = new THREE.Group()
  lowerGroup.position.set(4.0, -21.5, -2)
  lowerGroup.add(
    new THREE.Mesh(
      new THREE.TorusGeometry(3.8, 0.03, 16, 80),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.32 }),
    ),
  )
  const gyroInner = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.025, 16, 72),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.28 }),
  )
  gyroInner.rotation.x = Math.PI / 2.4
  lowerGroup.add(gyroInner)
  lowerGroup.add(
    new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.35, 0),
      new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true, transparent: true, opacity: 0.35 }),
    ),
  )
  scene.add(lowerGroup)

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
  isDestroyed = true
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (import.meta.client) {
    window.removeEventListener('mousemove', onPointerMove)
    window.removeEventListener('resize', handleResize)
  }
  if (scene) {
    scene.children.forEach(disposeObject3D)
  }
  if (renderer) {
    renderer.dispose()
    if (container.value?.contains(renderer.domElement)) {
      container.value.removeChild(renderer.domElement)
    }
  }
})
</script>
