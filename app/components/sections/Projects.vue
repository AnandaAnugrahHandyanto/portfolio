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
    description: 'Sistem Informasi Manajemen Sekolah berbasis Laravel 12 yang mendukung pengelolaan akademik, absensi, keuangan, serta pembayaran SPP secara terintegrasi menggunakan Midtrans.',
    technologies: ['Laravel', 'Sweet Alert2', 'Bootstrap CSS', 'Inertia.js', 'MariaDB', 'Blade', 'PHP',],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/pesantren_app-PKM.git', icon: Github },
      { label: 'Live Demo', href: 'https://sekolah.anandaanugrah.me', icon: ExternalLink },
    ],
    image: '/images/projects/sekolah-app.png',
  },
  {
    name: 'Edge Vision',
    description: 'Foundation setup for an edge vision project, providing a Flask API for various image edge detection algorithms, now with a modern web interface.',
    technologies: ['HTML', 'Python', 'Flask', 'OpenCV', 'Numpy', 'Pydantic', 'Pillow', 'Gunicorn'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/EdgeVision.git', icon: Github },
      { label: 'Live Demo', href: 'https://edgevision.anandaanugrah.me/', icon: ExternalLink },
    ],
    image: '/images/projects/edgevision.png',
  },
  {
    name: 'Kas MA-Alamanah',
    description: 'Computer vision pipeline for edge deployment. ONNX/TensorRT optimization, real-time inference on Jetson/Qualcomm NPU, gRPC microservices, monitoring stack.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/kas-ma-alamanah.git', icon: Github },
      { label: 'Live Demo', href: 'https://pesantrenapp.infinityfreeapp.com/kas-ma', icon: ExternalLink },
    ],
    image: '/images/projects/kas-ma-alamanah.png',
  },
  {
    name: 'Daily Installment Saver',
    description: 'DailyInstallmentSaver is a simple yet powerful Android app built with Jetpack Compose to help you track and manage your daily savings for various installments. It calculates exactly how much you need to save every day based on your target amount and due date.',
    technologies: ['GitHub Actions', 'Kotlin', 'Room Database', 'MVVM Architecture', 'Android Studio'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/DailyInstallmentSaver.git', icon: Github },
    ],
    image: '/images/projects/dailysaver.png',
  },
  {
    name: 'Sistem Informasi Management',
    description: 'Sistem Informasi Management adalah aplikasi berbasis web yang dirancang untuk membantu mahasiswa dalam mengelola kegiatan akademik sehari-hari. Aplikasi ini memungkinkan pengguna untuk mencatat jadwal kuliah, mengelola agenda pribadi, memantau kehadiran, serta menerima pengingat otomatis sebelum kelas dimulai. Data disimpan secara lokal (localStorage) per pengguna, sehingga setiap akun memiliki data yang terpisah.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/Sistem_Informasi_Management.git', icon: Github },
      { label: 'Live Demo', href: 'https://sistem-informasi-management.vercel.app/', icon: ExternalLink },
    ],
    image: '/images/projects/sim.png',
  },
  {
    name: 'Calendar App',
    description: 'Sebuah aplikasi kalender berbasis web yang modern dan responsif. Dibuat dengan Vanilla JavaScript, aplikasi ini menampilkan hari libur nasional Indonesia, memungkinkan pengguna mengelola acara pribadi, dan menyertakan penanggalan Jawa (pasaran).',
    technologies: ['HTML', 'CSS', 'JavaScript', 'API', 'Jawa Calendar'],
    links: [
      { label: 'GitHub', href: 'https://github.com/AnandaAnugrahHandyanto/kalender.git', icon: Github },
      { label: 'Live Demo', href: 'https://kalender-pi.vercel.app/', icon: ExternalLink },
    ],
    image: '/images/projects/calendar.png',
  },
] as const
</script>