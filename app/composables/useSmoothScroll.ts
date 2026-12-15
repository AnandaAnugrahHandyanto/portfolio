import { ref, onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'

export function useSmoothScroll() {
  const scrollProgress = ref(0)
  let lenis: Lenis | null = null
  let rafId: number | null = null

  const updateProgress = () => {
    const doc = document.documentElement
    const maxScroll = doc.scrollHeight - window.innerHeight
    scrollProgress.value = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
  }

  onMounted(() => {
    if (!import.meta.client) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      lenis.on('scroll', updateProgress)

      const raf = (time: number) => {
        lenis?.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    } else {
      window.addEventListener('scroll', updateProgress, { passive: true })
    }

    updateProgress()
  })

  onUnmounted(() => {
    if (rafId !== null) cancelAnimationFrame(rafId)
    lenis?.destroy()
    lenis = null
    if (import.meta.client) {
      window.removeEventListener('scroll', updateProgress)
    }
  })

  return { scrollProgress }
}
