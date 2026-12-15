import { onMounted, onUnmounted } from 'vue'

export function useTilt3D() {
  const cleanups: Array<() => void> = []

  onMounted(() => {
    if (!import.meta.client) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isCoarsePointer) return

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.tilt-3d'))

    elements.forEach((el) => {
      const maxTilt = Number(el.dataset.tiltMax || 7)

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect()
        const px = ((e.clientX - rect.left) / rect.width) * 100
        const py = ((e.clientY - rect.top) / rect.height) * 100
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        const rotateY = (x * maxTilt * 2).toFixed(2)
        const rotateX = (-y * maxTilt * 2).toFixed(2)

        el.style.setProperty('--tilt-x', `${px.toFixed(1)}%`)
        el.style.setProperty('--tilt-y', `${py.toFixed(1)}%`)
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(14px)`
      }

      const onLeave = () => {
        el.style.transform = ''
      }

      el.addEventListener('mousemove', onMove, { passive: true })
      el.addEventListener('mouseleave', onLeave)

      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
        el.style.transform = ''
      })
    })
  })

  onUnmounted(() => {
    cleanups.forEach((fn) => fn())
  })
}
