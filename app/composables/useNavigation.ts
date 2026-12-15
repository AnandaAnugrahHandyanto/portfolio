import { ref, computed, onMounted, onUnmounted } from 'vue'

const sections = [
  { id: 'home', num: '00', label: 'Overview', path: '/#home' },
  { id: 'projects', num: '01', label: 'Projects', path: '/#projects' },
  { id: 'about', num: '02', label: 'Approach', path: '/#about' },
  { id: 'tech-stack', num: '03', label: 'Stack', path: '/#tech-stack' },
  { id: 'experience', num: '04', label: 'Experience', path: '/#experience' },
  { id: 'certificates', num: '05', label: 'Credentials', path: '/#certificates' },
  { id: 'contact', num: '06', label: 'Contact', path: '/#contact' },
] as const

export type SectionID = (typeof sections)[number]['id']

const activeSection = ref<SectionID>('home')
const isScrolling = ref(false)
let scrollTimer: ReturnType<typeof setTimeout> | null = null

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

export function scrollToSection(id: string) {
  if (!import.meta.client) return

  const target = document.getElementById(id)
  if (!target) return

  isScrolling.value = true
  activeSection.value = id as SectionID

  target.scrollIntoView({ behavior: 'smooth' })
  window.history.replaceState(null, '', `#${id}`)

  if (scrollTimer) clearTimeout(scrollTimer)
  scrollTimer = setTimeout(() => {
    isScrolling.value = false
  }, 700)
}

export function useNavigation() {
  const onScroll = () => {
    if (!isScrolling.value) {
      activeSection.value = getCurrentSection()
    }
  }

  onMounted(() => {
    if (!import.meta.client) return
    activeSection.value = getCurrentSection()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    if (import.meta.client) {
      window.removeEventListener('scroll', onScroll)
    }
    if (scrollTimer) {
      clearTimeout(scrollTimer)
      scrollTimer = null
    }
  })

  return {
    activeSection,
    navItems: computed(() => sections),
    scrollToSection,
  }
}
