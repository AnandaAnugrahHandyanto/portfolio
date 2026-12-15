import { ref, onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'

let sharedLenis: Lenis | null = null

export function setScrollLocked(locked: boolean) {
  if (!import.meta.client) return
  if (locked) {
    sharedLenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
  } else {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    sharedLenis?.start()
  }
}

export function useSmoothScroll() {
  const scrollProgress = ref(0)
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
      sharedLenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      sharedLenis.on('scroll', updateProgress)

      const raf = (time: number) => {
        sharedLenis?.raf(time)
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
    sharedLenis?.destroy()
    sharedLenis = null
    if (import.meta.client) {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      window.removeEventListener('scroll', updateProgress)
    }
  })

  return { scrollProgress }
}
