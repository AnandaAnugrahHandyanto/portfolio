<template>
  <section
    id="projects"
    class="py-20 lg:py-32 border-t border-border"
    aria-labelledby="projects-title"
  >
    <div class="container-custom">
      <header class="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
        <h2
          id="projects-title"
          class="font-sans font-light text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-text animate-slide-up"
        >
          Projects
        </h2>
        <p class="mt-4 text-lg lg:text-xl text-text-muted animate-slide-up animate-delay-100">
          Production systems and engineering work
        </p>
      </header>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
        <ProjectCard
          v-for="project in projects"
          :key="project.name"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Github, ExternalLink } from 'lucide-vue-next'
import ProjectCard from '~/components/ProjectCard.vue'

const projects = [
  {
    name: 'Sekolah App',
    description: 'A Laravel 12-based School Management System featuring integrated academic, attendance, financial, and tuition payment processing via Midtrans.',
    technologies: ['Laravel', 'Inertia.js', 'MariaDB', 'Bootstrap CSS', 'PHP', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/pesantren_app-PKM.git', icon: Github },
      { label: 'Live Demo', href: 'https://sekolah.anandaanugrah.me', icon: ExternalLink },
    ],
    image: '/images/projects/sekolah-app.png',
  },
  {
    name: 'Edge Vision',
    description: 'A computer vision research platform providing a Flask-based API for edge detection algorithms, paired with a web interface for real-time analysis.',
    technologies: ['Python', 'Flask', 'OpenCV', 'NumPy', 'Pydantic', 'Gunicorn'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/EdgeVision.git', icon: Github },
      { label: 'Live Demo', href: 'https://edgevision.anandaanugrah.me/', icon: ExternalLink },
    ],
    image: '/images/projects/edgevision.png',
  },
  {
    name: 'Kas MA-Alamanah',
    description: 'A financial record-keeping system for MA-Alamanah, facilitating structured transaction logging and reporting.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/kas-ma-alamanah.git', icon: Github },
      { label: 'Live Demo', href: 'https://pesantrenapp.infinityfreeapp.com/kas-ma', icon: ExternalLink },
    ],
    image: '/images/projects/kas-ma-alamanah.png',
  },
  {
    name: 'Daily Installment Saver',
    description: 'An Android application built with Jetpack Compose designed to help users track and manage daily savings toward financial installment goals.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room Database', 'MVVM Architecture'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/DailyInstallmentSaver.git', icon: Github },
    ],
    image: '/images/projects/dailysaver.png',
  },
  {
    name: 'Sistem Informasi Management',
    description: 'A web-based student information system for academic activity management, including scheduling, personal agenda tracking, and automated class reminders with local storage integration.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/Sistem_Informasi_Management.git', icon: Github },
      { label: 'Live Demo', href: 'https://sistem-informasi-management.vercel.app/', icon: ExternalLink },
    ],
    image: '/images/projects/sim.png',
  },
  {
    name: 'Calendar App',
    description: 'A responsive web-based calendar application featuring national holidays, personal event management, and integration with Javanese calendar dates.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/kalender.git', icon: Github },
      { label: 'Live Demo', href: 'https://kalender-pi.vercel.app/', icon: ExternalLink },
    ],
    image: '/images/projects/calendar.png',
  },
] as const
</script>