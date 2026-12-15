import { ref, onMounted } from 'vue'

const isDark = ref(true)
let initialized = false

function applyTheme(theme: 'dark' | 'light') {
  if (!import.meta.client) return
  if (theme === 'dark') {
    document.documentElement.classList.remove('light')
    document.documentElement.classList.add('dark')
    document.documentElement.style.colorScheme = 'dark'
  } else {
    document.documentElement.classList.add('light')
    document.documentElement.classList.remove('dark')
    document.documentElement.style.colorScheme = 'light'
  }
}

export function useTheme() {
  const toggleTheme = () => {
    isDark.value = !isDark.value
    const next = isDark.value ? 'dark' : 'light'
    if (import.meta.client) {
      localStorage.setItem('theme', next)
      applyTheme(next)
    }
  }

  onMounted(() => {
    if (!import.meta.client || initialized) return
    initialized = true
    const saved = localStorage.getItem('theme')
    const initial: 'dark' | 'light' = saved === 'light' ? 'light' : 'dark'
    isDark.value = initial === 'dark'
    applyTheme(initial)
  })

  return { isDark, toggleTheme }
}
