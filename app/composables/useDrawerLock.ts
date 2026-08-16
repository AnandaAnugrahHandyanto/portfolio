import { onMounted, watch } from 'vue'

export function useDrawerLock(isLocked: ReturnType<typeof import('vue').computed<boolean>>) {
  onMounted(() => {
    if (!import.meta.client) return
    
    watch(isLocked, (locked) => {
      if (locked) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }, { immediate: true })
  })
}