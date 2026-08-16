<template>
  <nav class="flex-1 overflow-hidden py-6">
    <TransitionGroup
      tag="ul"
      name="menu-stagger"
      appear
      class="space-y-2"
    >
      <li 
        v-for="(item, index) in items" 
        :key="item.id"
        :style="{ '--index': index }"
      >
        <a
          class="group flex items-center justify-start gap-3 px-6 py-3 rounded-xl transition-all duration-300 ease-out border-l-3"
          :class="[
            activeSection === item.id 
              ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400 font-semibold translate-x-1' 
              : 'border-transparent text-text/70 hover:text-text hover:bg-accent/10'
          ]"
          :href="item.path"
          @click.prevent="handleNav(item.id)"
        >
          <component 
            :is="iconMap[item.id]" 
            class="w-4 h-4 shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:scale-110" 
          />
          {{ item.label }}
        </a>
      </li>
    </TransitionGroup>
  </nav>
</template>

<script setup lang="ts">
import { useNavigation } from '~/composables/useNavigation'
import { House, User, FolderGit2, Cpu, BriefcaseBusiness, Award, Mail } from 'lucide-vue-next'

defineProps<{
  items: ReadonlyArray<{ id: string; label: string; path: string }>
  activeSection: string
}>()

const emit = defineEmits<{
  close: []
}>()

const iconMap: Record<string, any> = {
  home: House,
  about: User,
  projects: FolderGit2,
  'tech-stack': Cpu,
  experience: BriefcaseBusiness,
  certificates: Award,
  contact: Mail,
}

const { scrollToSection } = useNavigation()

const handleNav = (id: string) => {
  scrollToSection(id)
  emit('close')
}
</script>

<style scoped>
.menu-stagger-enter-active {
  transition:
    opacity 350ms ease,
    transform 350ms cubic-bezier(0.16,1,0.3,1);
  transition-delay: calc(var(--index) * 70ms);
}

.menu-stagger-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
</style>