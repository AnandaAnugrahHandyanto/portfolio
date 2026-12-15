<template>
  <section
    id="projects"
    class="py-20 sm:py-28 lg:py-36 border-b border-border"
    aria-labelledby="projects-title"
  >
    <div class="container-editorial">
      <!-- Editorial section header with interactive category filter -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-20" data-reveal>
        <div>
          <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
            01 / Selected Work
          </p>
          <h2
            id="projects-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
          >
            Production Systems &amp; Engineering
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          class="flex flex-wrap gap-2"
        >
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat"
            @click="activeCategory = cat"
            class="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-sm font-medium border transition-all duration-200 active:scale-95"
            :class="
              activeCategory === cat
                ? 'bg-accent-solid text-accent-fg border-accent-solid shadow-sm'
                : 'bg-bg-elevated text-text-muted border-border hover:text-text hover:border-accent/50'
            "
          >
            <span>{{ cat }}</span>
            <span
              class="font-mono-meta text-[11px] px-1.5 py-0.5 rounded-md"
              :class="activeCategory === cat ? 'bg-black/20 text-white' : 'bg-bg-subtle text-text-muted'"
            >
              {{ getCategoryCount(cat) }}
            </span>
          </button>
        </div>
      </div>

      <!-- Empty state (R-27) -->
      <div
        v-if="filteredProjects.length === 0"
        class="border border-border rounded-lg p-12 text-center bg-bg-elevated"
      >
        <p class="text-base font-medium text-text mb-2">
          No projects match the "{{ activeCategory }}" filter.
        </p>
        <p class="text-sm text-text-muted mb-6">
          Reset the filter to view all published engineering work.
        </p>
        <button
          type="button"
          @click="activeCategory = 'All'"
          class="px-5 py-2.5 min-h-[44px] rounded-md bg-accent-solid text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors"
        >
          Show All Projects
        </button>
      </div>

      <Transition name="filter-stage" mode="out-in">
        <div v-if="filteredProjects.length > 0" :key="activeCategory">
          <!-- Flagship Featured Project (Soft Glass macOS Window) -->
          <article
            v-if="featuredProject"
            class="group glass-window tilt-3d rounded-2xl overflow-hidden mb-10 lg:mb-14 hover:border-border-strong transition-colors duration-300"
            data-tilt-max="4"
          >
          <MacWindowBar
            :title="`${featuredProject.name.toLowerCase().replace(/\s+/g, '-')}.app`"
            badge="FEATURED CASE"
          />

          <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-8 lg:p-10">
          <div class="lg:col-span-7 overflow-hidden rounded-md border border-border bg-bg-subtle aspect-[16/10]">
            <img
              :src="featuredProject.image"
              :alt="`${featuredProject.name} application interface`"
              width="960"
              height="600"
              fetchpriority="high"
              class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
          </div>

          <div class="lg:col-span-5 flex flex-col gap-5">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono-meta text-xs text-accent">FEATURED CASE</span>
              <span class="font-mono-meta text-xs text-text-muted">{{ featuredProject.category }}</span>
            </div>

            <h3 class="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text">
              {{ featuredProject.name }}
            </h3>

            <p class="text-sm sm:text-base text-text-muted leading-relaxed">
              {{ featuredProject.description }}
            </p>

            <ul class="flex flex-wrap gap-2" aria-label="Technologies used">
              <li
                v-for="tech in featuredProject.technologies"
                :key="tech"
                class="font-mono-meta text-xs px-2.5 py-1 rounded bg-bg-subtle border border-border text-text-muted"
              >
                {{ tech }}
              </li>
            </ul>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a
                v-for="link in featuredProject.links"
                :key="link.label"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md text-sm font-medium transition-colors duration-200"
                :class="
                  link.label === 'Live Demo'
                    ? 'bg-accent-solid text-accent-fg hover:bg-accent-hover'
                    : 'border border-border-strong bg-bg text-text hover:border-text'
                "
              >
                <component :is="link.icon" class="w-4 h-4" aria-hidden="true" />
                <span>{{ link.label }}</span>
              </a>
              <button
                type="button"
                @click="selectedProject = featuredProject"
                class="inline-flex items-center px-4 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-text-muted hover:text-text hover:bg-bg-subtle transition-colors"
              >
                Preview Screenshot
              </button>
            </div>
          </div>
          </div>
          </article>

          <!-- Remaining Projects: Asymmetric 2-column magazine grid -->
          <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
            <article
              v-for="(project, idx) in remainingProjects"
              :key="project.name"
              class="group flex flex-col glass-window tilt-3d rounded-2xl overflow-hidden hover:border-border-strong transition-all duration-300"
              data-tilt-max="6"
            >
            <button
              type="button"
              @click="selectedProject = project"
              class="relative block w-full overflow-hidden bg-bg-subtle aspect-[16/10] border-b border-border text-left"
              :aria-label="`Inspect ${project.name} screenshot`"
            >
              <img
                :src="project.image"
                :alt="`${project.name} application screenshot`"
                width="800"
                height="500"
                loading="lazy"
                class="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
              />
            </button>

            <div class="p-6 sm:p-7 flex flex-col flex-1 gap-4">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono-meta text-xs text-text-muted">{{ project.category }}</span>
                <span class="font-mono-meta text-xs text-text-muted/70">0{{ idx + 2 }}</span>
              </div>

              <h3 class="font-display font-bold text-xl sm:text-2xl tracking-tight text-text">
                {{ project.name }}
              </h3>

              <p class="text-sm text-text-muted leading-relaxed flex-1">
                {{ project.description }}
              </p>

              <ul class="flex flex-wrap gap-1.5" aria-label="Technologies used">
                <li
                  v-for="tech in project.technologies"
                  :key="tech"
                  class="font-mono-meta text-[11px] px-2 py-0.5 rounded bg-bg-subtle border border-border text-text-muted"
                >
                  {{ tech }}
                </li>
              </ul>

              <div class="flex flex-wrap items-center gap-3 pt-3 border-t border-border">
                <a
                  v-for="link in project.links"
                  :key="link.label"
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-md text-sm font-medium border border-border hover:border-border-strong hover:text-accent transition-colors"
                >
                  <component :is="link.icon" class="w-4 h-4" aria-hidden="true" />
                  <span>{{ link.label }}</span>
                </a>
              </div>
            </div>
            </article>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Accessible Project Screenshot Lightbox Modal (R-26, R-32) -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="selectedProject"
          role="dialog"
          aria-modal="true"
          :aria-label="`${selectedProject.name} preview`"
          class="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          @click.self="selectedProject = null"
        >
          <div class="glass-window rounded-2xl max-w-4xl w-full overflow-hidden">
            <MacWindowBar
              :title="`${selectedProject.name} (${selectedProject.category})`"
              interactive
              @close="selectedProject = null"
              @minimize="selectedProject = null"
              @expand="() => {}"
            />
            <div class="p-4 sm:p-6 bg-bg/60">
              <img
                :src="selectedProject.image"
                :alt="`${selectedProject.name} full interface preview`"
                width="1200"
                height="750"
                class="w-full h-auto max-h-[70vh] object-contain rounded-lg border border-border"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Github, ExternalLink } from 'lucide-vue-next'
import MacWindowBar from '~/components/MacWindowBar.vue'

const categories = ['All', 'Web', 'Computer Vision', 'Mobile'] as const
type Category = (typeof categories)[number]

const activeCategory = ref<Category>('All')

const projects = [
  {
    name: 'Sekolah App',
    category: 'Web' as const,
    description:
      'A Laravel 12-based School Management System featuring integrated academic, attendance, financial, and tuition payment processing via Midtrans.',
    technologies: ['Laravel', 'Inertia.js', 'MariaDB', 'Bootstrap CSS', 'PHP', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/pesantren_app-PKM.git', icon: Github },
      { label: 'Live Demo', href: 'https://sekolah.anandaanugrah.me', icon: ExternalLink },
    ],
    image: '/images/projects/sekolah-app.png',
  },
  {
    name: 'Edge Vision',
    category: 'Computer Vision' as const,
    description:
      'A computer vision research platform providing a Flask-based API for edge detection algorithms, paired with a web interface for real-time analysis.',
    technologies: ['Python', 'Flask', 'OpenCV', 'NumPy', 'Pydantic', 'Gunicorn'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/EdgeVision.git', icon: Github },
      { label: 'Live Demo', href: 'https://edgevision.anandaanugrah.me/', icon: ExternalLink },
    ],
    image: '/images/projects/edgevision.png',
  },
  {
    name: 'Kas MA-Alamanah',
    category: 'Web' as const,
    description:
      'A financial record-keeping system for MA-Alamanah, facilitating structured transaction logging and reporting.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/kas-ma-alamanah.git', icon: Github },
      { label: 'Live Demo', href: 'https://pesantrenapp.infinityfreeapp.com/kas-ma', icon: ExternalLink },
    ],
    image: '/images/projects/kas-ma-alamanah.png',
  },
  {
    name: 'Daily Installment Saver',
    category: 'Mobile' as const,
    description:
      'An Android application built with Jetpack Compose designed to help users track and manage daily savings toward financial installment goals.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room Database', 'MVVM Architecture'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/DailyInstallmentSaver.git', icon: Github },
    ],
    image: '/images/projects/dailysaver.png',
  },
  {
    name: 'Sistem Informasi Management',
    category: 'Web' as const,
    description:
      'A web-based student information system for academic activity management, including scheduling, personal agenda tracking, and automated class reminders with local storage integration.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/Sistem_Informasi_Management.git', icon: Github },
      { label: 'Live Demo', href: 'https://sistem-informasi-management.vercel.app/', icon: ExternalLink },
    ],
    image: '/images/projects/sim.png',
  },
  {
    name: 'Calendar App',
    category: 'Web' as const,
    description:
      'A responsive web-based calendar application featuring national holidays, personal event management, and integration with Javanese calendar dates.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/kalender.git', icon: Github },
      { label: 'Live Demo', href: 'https://kalender-pi.vercel.app/', icon: ExternalLink },
    ],
    image: '/images/projects/calendar.png',
  },
] as const

type ProjectItem = (typeof projects)[number]
const selectedProject = ref<ProjectItem | null>(null)

const getCategoryCount = (cat: Category) =>
  cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length

const filteredProjects = computed(() =>
  activeCategory.value === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory.value),
)

const featuredProject = computed(() =>
  activeCategory.value === 'All' ? filteredProjects.value[0] : null,
)

const remainingProjects = computed(() =>
  activeCategory.value === 'All' ? filteredProjects.value.slice(1) : filteredProjects.value,
)

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedProject.value) {
    selectedProject.value = null
  }
}

onMounted(() => {
  if (import.meta.client) window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  if (import.meta.client) window.removeEventListener('keydown', onKeydown)
})
</script>
