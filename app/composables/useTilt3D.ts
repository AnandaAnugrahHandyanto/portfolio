import { onMounted, onUnmounted } from 'vue'

export function useTilt3D() {
  let activeEl: HTMLElement | null = null

  const resetActive = () => {
    if (activeEl) {
      activeEl.style.transform = ''
      activeEl = null
    }
  }

  const onPointerMove = (e: MouseEvent) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.tilt-3d') || null

    if (activeEl && activeEl !== target) {
      activeEl.style.transform = ''
    }

    activeEl = target
    if (!target) return

    const rect = target.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return

    const maxTilt = Number(target.dataset.tiltMax || 7)
    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    const rotateY = (x * maxTilt * 2).toFixed(2)
    const rotateX = (-y * maxTilt * 2).toFixed(2)

    target.style.setProperty('--tilt-x', `${px.toFixed(1)}%`)
    target.style.setProperty('--tilt-y', `${py.toFixed(1)}%`)
    target.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(14px)`
  }

  onMounted(() => {
    if (!import.meta.client) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isCoarsePointer) return

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('mouseleave', resetActive)
  })

  onUnmounted(() => {
    if (import.meta.client) {
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('mouseleave', resetActive)
    }
    resetActive()
  })
}
