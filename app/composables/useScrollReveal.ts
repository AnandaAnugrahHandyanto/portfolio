import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  let io: IntersectionObserver | null = null
  let mo: MutationObserver | null = null

  const observeElement = (el: HTMLElement) => {
    if (el.getAttribute('data-reveal') === 'visible') return
    if (io) {
      io.observe(el)
    } else {
      el.setAttribute('data-reveal', 'visible')
    }
  }

  onMounted(() => {
    if (!import.meta.client) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const allElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      allElements.forEach((el) => el.setAttribute('data-reveal', 'visible'))
      return
    }

    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible')
            io?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    )

    allElements.forEach(observeElement)

    // Automatically observe any dynamically rendered [data-reveal] nodes (e.g. after filter changes)
    mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node.hasAttribute('data-reveal')) observeElement(node)
          node.querySelectorAll<HTMLElement>('[data-reveal]').forEach(observeElement)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })
  })

  onUnmounted(() => {
    io?.disconnect()
    mo?.disconnect()
    io = null
    mo = null
  })
}
