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
            {{ t.projects.eyebrow }}
          </p>
          <h2
            id="projects-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
          >
            {{ t.projects.title }}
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
                @click="openCaseStudy(featuredProject)"
                class="inline-flex items-center px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold border border-accent/40 bg-accent-muted text-accent hover:bg-accent-solid hover:text-accent-fg transition-colors"
              >
                {{ t.projects.readCaseStudy }}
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
              @click="openCaseStudy(project)"
              class="relative block w-full overflow-hidden bg-bg-subtle aspect-[16/10] border-b border-border text-left"
              :aria-label="`Open ${project.name} case study`"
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
                <button
                  type="button"
                  @click="openCaseStudy(project)"
                  class="ml-auto inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-md text-sm font-medium text-accent hover:bg-accent-muted transition-colors"
                >
                  {{ t.projects.caseStudy }}
                </button>
              </div>
            </div>
            </article>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Engineering Case Study Modal (R-26, R-32) -->
    <Teleport to="body">
      <Transition name="filter-stage">
        <div
          v-if="selectedProject"
          role="dialog"
          aria-modal="true"
          :aria-label="`${selectedProject.name} engineering case study`"
          data-lenis-prevent
          class="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-none"
          @click.self="selectedProject = null"
          @wheel.stop
          @touchmove.stop
        >
          <div class="glass-window rounded-3xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden border border-border-strong">
            <MacWindowBar
              :title="`${selectedProject.name.toLowerCase().replace(/\s+/g, '-')}.case-study`"
              :badge="selectedProject.category"
              interactive
              @close="selectedProject = null"
              @minimize="selectedProject = null"
              @expand="() => {}"
            />

            <!-- Case Study Tabs -->
            <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-border bg-bg-subtle/40">
              <div role="tablist" aria-label="Case study sections" class="flex flex-wrap gap-1.5">
                <button
                  v-for="tab in caseStudyTabs"
                  :key="tab"
                  type="button"
                  role="tab"
                  :aria-selected="caseStudyTab === tab"
                  @click="caseStudyTab = tab"
                  class="px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium transition-colors"
                  :class="
                    caseStudyTab === tab
                      ? 'bg-accent-solid text-accent-fg'
                      : 'text-text-muted hover:text-text hover:bg-bg-elevated'
                  "
                >
                  {{ tab }}
                </button>
              </div>

              <div class="flex items-center gap-2">
                <a
                  v-for="link in selectedProject.links"
                  :key="link.label"
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-border text-xs font-medium text-text hover:border-accent/60 hover:text-accent transition-colors"
                >
                  <component :is="link.icon" class="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{{ link.label }}</span>
                </a>
              </div>
            </div>

            <!-- Tab Content -->
            <div data-lenis-prevent class="p-5 sm:p-7 overflow-y-auto overscroll-contain flex-1 bg-bg/50">
              <!-- Tab 1: Overview -->
              <div v-if="caseStudyTab === 'Overview'" class="space-y-6">
                <div class="overflow-hidden rounded-xl border border-border bg-bg-subtle aspect-[16/9]">
                  <img
                    :src="selectedProject.image"
                    :alt="`${selectedProject.name} full interface preview`"
                    width="1200"
                    height="675"
                    class="w-full h-full object-cover object-top"
                  />
                </div>

                <div class="grid md:grid-cols-2 gap-6">
                  <div class="p-5 rounded-2xl border border-border bg-bg-elevated">
                    <p class="font-mono-meta text-xs text-accent uppercase mb-2">Problem Context</p>
                    <p class="text-sm text-text-muted leading-relaxed">
                      {{ selectedProject.caseStudy.problem }}
                    </p>
                  </div>
                  <div class="p-5 rounded-2xl border border-border bg-bg-elevated">
                    <p class="font-mono-meta text-xs text-accent uppercase mb-2">Delivered Scope</p>
                    <p class="text-sm text-text-muted leading-relaxed">
                      {{ selectedProject.caseStudy.scope }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Tab 2: System Architecture -->
              <div v-else-if="caseStudyTab === 'Architecture'" class="space-y-6">
                <p class="text-sm text-text-muted leading-relaxed">
                  End-to-end request and data flow implemented for {{ selectedProject.name }}:
                </p>

                <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div
                    v-for="(node, i) in selectedProject.caseStudy.architecture"
                    :key="node.layer"
                    class="p-4 rounded-2xl border border-border bg-bg-elevated flex flex-col gap-2"
                  >
                    <span class="font-mono-meta text-[11px] text-accent">0{{ i + 1 }} / {{ node.layer }}</span>
                    <p class="font-display font-bold text-sm text-text">{{ node.component }}</p>
                    <p class="text-xs text-text-muted leading-relaxed">{{ node.detail }}</p>
                  </div>
                </div>

                <div class="pt-4 border-t border-border">
                  <p class="font-mono-meta text-xs text-text-muted uppercase mb-3">Core Stack</p>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="tech in selectedProject.technologies"
                      :key="tech"
                      class="font-mono-meta text-xs px-3 py-1.5 rounded-lg bg-bg-elevated border border-border text-text"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Tab 3: Key Engineering Decisions -->
              <div v-else class="space-y-4">
                <div
                  v-for="(item, i) in selectedProject.caseStudy.decisions"
                  :key="item.title"
                  class="p-5 rounded-2xl border border-border bg-bg-elevated flex items-start gap-4"
                >
                  <span class="font-mono-meta text-xs text-accent pt-0.5 shrink-0">0{{ i + 1 }}</span>
                  <div>
                    <h4 class="font-display font-bold text-base text-text">{{ item.title }}</h4>
                    <p class="text-sm text-text-muted leading-relaxed mt-1">{{ item.rationale }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { Github, ExternalLink } from 'lucide-vue-next'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const categories = ['All', 'Web', 'Computer Vision', 'Mobile'] as const
type Category = (typeof categories)[number]

const caseStudyTabs = ['Overview', 'Architecture', 'Key Decisions'] as const
type CaseStudyTab = (typeof caseStudyTabs)[number]

const activeCategory = ref<Category>('All')
const caseStudyTab = ref<CaseStudyTab>('Overview')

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
    caseStudy: {
      problem:
        'School administration handled attendance, academic records, and tuition billing across disconnected spreadsheets, causing reconciliation delays and manual payment verification.',
      scope:
        'Built a unified multi-role web platform covering student academics, daily attendance, financial ledger reporting, and automated online tuition settlement via Midtrans.',
      architecture: [
        { layer: 'Presentation', component: 'Inertia.js + Bootstrap', detail: 'SPA-like page transitions without maintaining a separate REST API layer.' },
        { layer: 'Application', component: 'Laravel 12 MVC', detail: 'Role-based authorization policies, form requests, and transactional service classes.' },
        { layer: 'Payments', component: 'Midtrans Snap & Webhook', detail: 'Asynchronous payment status callbacks with signature verification.' },
        { layer: 'Persistence', component: 'MariaDB Relational Schema', detail: 'Normalized tables for students, classes, invoices, and payment audit logs.' },
      ],
      decisions: [
        { title: 'Inertia.js over decoupled SPA', rationale: 'Eliminated duplicate client/server validation and auth boilerplate while keeping fast client-side navigation.' },
        { title: 'Idempotent webhook handling', rationale: 'Midtrans payment callbacks update invoice states inside database transactions so duplicate retries never double-credit tuition.' },
      ],
    },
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
    caseStudy: {
      problem:
        'Comparing classical edge detection operators (such as Canny, Sobel, and Laplacian) typically requires running local Python notebooks, making interactive inspection slow for research demos.',
      scope:
        'Designed a production-served Flask API and web interface allowing users to upload images, tune operator parameters, and inspect processed outputs immediately.',
      architecture: [
        { layer: 'Web Client', component: 'Interactive Preview UI', detail: 'Image upload, parameter controls, and side-by-side result inspection.' },
        { layer: 'API Layer', component: 'Flask + Pydantic', detail: 'Strict request schema validation for image payloads and threshold parameters.' },
        { layer: 'Vision Engine', component: 'OpenCV + NumPy', detail: 'In-memory matrix preprocessing, grayscale conversion, and edge operator execution.' },
        { layer: 'Runtime', component: 'Gunicorn WSGI', detail: 'Multi-worker production serving behind a reverse proxy.' },
      ],
      decisions: [
        { title: 'Pydantic validation at API boundary', rationale: 'Prevents malformed kernel sizes or invalid thresholds from crashing OpenCV routines.' },
        { title: 'In-memory buffer processing', rationale: 'Processes uploaded images in RAM via NumPy buffers instead of writing temporary files to disk.' },
      ],
    },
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
    caseStudy: {
      problem:
        'Manual cashbook tracking for school treasury operations made monthly summaries error-prone and difficult to audit.',
      scope:
        'Delivered a lightweight PHP web ledger for structured income/expense entry, balance calculation, and printable financial summaries.',
      architecture: [
        { layer: 'Frontend', component: 'HTML / CSS / JS', detail: 'Lightweight form workflows optimized for low-bandwidth school computers.' },
        { layer: 'Backend', component: 'PHP Server Scripts', detail: 'Server-rendered transaction processing and report generation.' },
        { layer: 'Hosting', component: 'Shared LAMP Stack', detail: 'Zero-overhead deployment compatible with standard PHP hosting.' },
        { layer: 'Reporting', component: 'Structured Ledger Views', detail: 'Chronological cashflow summaries for treasury review.' },
      ],
      decisions: [
        { title: 'Zero-build PHP architecture', rationale: 'Ensured the school could host and maintain the tool on affordable shared hosting without Node or Docker.' },
      ],
    },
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
    caseStudy: {
      problem:
        'Users setting aside small daily amounts for recurring installments often lose track of remaining targets when relying on generic notes.',
      scope:
        'Built an offline-first Android app with declarative UI, local persistence, and progress tracking per savings goal.',
      architecture: [
        { layer: 'UI Layer', component: 'Jetpack Compose', detail: 'Reactive Material UI components driven by unidirectional state.' },
        { layer: 'State', component: 'MVVM ViewModels', detail: 'Lifecycle-aware state holders exposing reactive flows to screens.' },
        { layer: 'Storage', component: 'Room SQLite', detail: 'Compile-time verified SQL queries and offline-first local persistence.' },
        { layer: 'Language', component: 'Kotlin Coroutines', detail: 'Non-blocking database reads and writes off the main UI thread.' },
      ],
      decisions: [
        { title: 'Offline-first with Room', rationale: 'Guarantees instant startup and full functionality without requiring user accounts or cloud connectivity.' },
      ],
    },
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
    caseStudy: {
      problem:
        'Students needed a fast, zero-login workspace to organize class schedules, assignments, and reminders directly in the browser.',
      scope:
        'Created a client-side academic organizer with schedule views, personal agenda items, and persistent browser storage.',
      architecture: [
        { layer: 'UI', component: 'Responsive HTML / CSS', detail: 'Clean dashboard layout accessible on mobile and desktop browsers.' },
        { layer: 'Logic', component: 'Vanilla JavaScript', detail: 'Event scheduling, filtering, and reminder state management.' },
        { layer: 'Persistence', component: 'Web LocalStorage', detail: 'Instant client-side data retention with zero backend latency.' },
        { layer: 'Delivery', component: 'Static Edge Hosting', detail: 'Deployed on Vercel for fast global static asset delivery.' },
      ],
      decisions: [
        { title: 'Client-side LocalStorage', rationale: 'Removed signup friction so students can start organizing schedules immediately.' },
      ],
    },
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
    caseStudy: {
      problem:
        'Standard digital calendars rarely display Indonesian national holidays alongside traditional Javanese Pasaran dates in one clean interface.',
      scope:
        'Engineered a responsive web calendar computing Javanese calendar cycles, highlighting national holidays, and supporting personal event notes.',
      architecture: [
        { layer: 'View', component: 'Responsive Grid UI', detail: 'Month navigation and clear daily cells for dual calendar metadata.' },
        { layer: 'Date Engine', component: 'JavaScript Date & Pasaran', detail: 'Deterministic calculation mapping Gregorian dates to Javanese Pasaran cycles.' },
        { layer: 'Events', component: 'Local Event Store', detail: 'Client-side CRUD for personal notes tied to specific dates.' },
        { layer: 'Hosting', component: 'Vercel Static', detail: 'Lightweight static bundle with fast initial paint.' },
      ],
      decisions: [
        { title: 'Deterministic Pasaran calculation', rationale: 'Computes Javanese dates mathematically rather than relying on hardcoded yearly lookup tables.' },
      ],
    },
  },
] as const

type ProjectItem = (typeof projects)[number]
const selectedProject = ref<ProjectItem | null>(null)

const openCaseStudy = (project: ProjectItem) => {
  caseStudyTab.value = 'Overview'
  selectedProject.value = project
}

watch(selectedProject, (val) => {
  setScrollLocked(Boolean(val))
})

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
  setScrollLocked(false)
  if (import.meta.client) window.removeEventListener('keydown', onKeydown)
})
</script>
