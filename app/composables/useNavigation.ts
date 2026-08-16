import { ref, computed, onMounted, onUnmounted } from 'vue'

const sections = [
  { id: 'home', label: 'Home', path: '/#home' },
  { id: 'about', label: 'About', path: '/#about' },
  { id: 'projects', label: 'Projects', path: '/#projects' },
  { id: 'tech-stack', label: 'Tech Stack', path: '/#tech-stack' },
  { id: 'experience', label: 'Experience', path: '/#experience' },
  { id: 'certificates', label: 'Certificates', path: '/#certificates' },
  { id: 'contact', label: 'Contact', path: '/#contact' },
] as const

type SectionID = typeof sections[number]['id']

// Module-level shared state
const activeSection = ref<SectionID>('home')
const isScrolling = ref(false)
let observer: IntersectionObserver | null = null

function getCurrentSection(): SectionID {
  if (!import.meta.client) return 'home'
  
  const scrollY = window.scrollY + window.innerHeight * 0.35

  for (const item of [...sections].reverse()) {
    const el = document.getElementById(item.id)
    if (el && el.offsetTop <= scrollY) {
      return item.id
    }
  }
  return 'home'
}

function setupObserver() {
  if (!import.meta.client) return
  if (observer) return

  observer = new IntersectionObserver(
    (entries) => {
      if (isScrolling.value) return

      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id as SectionID
        }
      }
    },
    {
      rootMargin: '-35% 0px -60% 0px',
      threshold: [0, 0.1, 0.5, 1],
    }
  )

  sections.forEach((item) => {
    const el = document.getElementById(item.id)
    if (el) observer!.observe(el)
  })
}

export function scrollToSection(id: string) {
  if (!import.meta.client) return

  const target = document.getElementById(id)
  if (!target) return

  isScrolling.value = true
  activeSection.value = id as SectionID

  target.scrollIntoView({ behavior: 'smooth' })
  window.history.pushState(null, '', `#${id}`)

  setTimeout(() => {
    isScrolling.value = false
  }, 800)
}

export function useNavigation() {
  onMounted(() => {
    if (!import.meta.client) return
    activeSection.value = getCurrentSection()
    setupObserver()
    window.addEventListener('scroll', () => {
      if (!isScrolling.value) activeSection.value = getCurrentSection()
    }, { passive: true })
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  })

  return {
    activeSection,
    navItems: computed(() => sections),
    scrollToSection,
  }
}
