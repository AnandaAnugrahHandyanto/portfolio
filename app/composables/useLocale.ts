import { ref, computed, onMounted } from 'vue'

export type Locale = 'en' | 'id'

const locale = ref<Locale>('en')
let initialized = false

const messages = {
  en: {
    nav: {
      navigation: 'Navigation',
      home: 'Overview',
      projects: 'Projects',
      about: 'Approach',
      stack: 'Stack',
      experience: 'Experience',
      certificates: 'Credentials',
      contact: 'Contact',
      spotlight: 'Spotlight',
      terminal: 'Terminal',
      theme: 'Theme',
      appearance: 'Appearance',
      pause3d: 'Pause 3D',
      resume3d: 'Resume 3D',
    },
    hero: {
      role: 'Software Engineer / Laravel & Vue Ecosystem',
      bio: 'I design and build production web applications with Laravel, Vue, and Nuxt. Focused on clear architecture, measurable performance, and software that stays maintainable after launch.',
      ctaWork: 'Inspect Selected Work',
      ctaGithub: 'Read Code on GitHub',
      status: 'Available for contract & full-time roles',
      minimized: 'Overview window minimized',
      restore: 'Restore',
    },
    projects: {
      eyebrow: '01 / Selected Work',
      title: 'Production Systems & Engineering',
      readCaseStudy: 'Read Case Study',
      caseStudy: 'Case Study',
      emptyTitle: 'No projects match this filter.',
      emptySub: 'Reset the filter to view all published engineering work.',
      showAll: 'Show All Projects',
      problem: 'Problem Context',
      scope: 'Delivered Scope',
      archIntro: 'End-to-end request and data flow implemented for',
      coreStack: 'Core Stack',
    },
    github: {
      eyebrow: 'Live Engineering Pulse / GitHub API',
      title: 'Recent Open Source Activity',
      viewProfile: 'View Full GitHub Profile',
      errorTitle: 'Could not load live GitHub activity right now.',
      errorSub: 'GitHub API may be temporarily rate-limited or unreachable.',
      retry: 'Retry Fetch',
      account: 'Account',
      publicRepos: 'Public Repos',
      followers: 'Followers',
      topLangs: 'Top Languages:',
      empty: 'No public source repositories found.',
    },
    about: {
      eyebrow: '02 / Engineering Approach',
      title: 'How I Work',
      subtitle: 'My engineering approach to building reliable, scalable systems that remain understandable months after release.',
      philosophyTitle: 'Core Philosophy',
    },
    stack: {
      eyebrow: '03 / Technical Stack',
      title: 'Tools I Build With Daily',
      subtitle: 'Filter by layer to inspect languages, frameworks, data stores, and infrastructure.',
      all: 'All',
      technologies: 'technologies',
    },
    experience: {
      eyebrow: '04 / Experience',
      title: 'Engineering Track Record',
      industry: 'Industry',
      oss: 'Open Source',
    },
    certificates: {
      eyebrow: '05 / Credentials',
      title: 'Certifications & Courses',
      searchLabel: 'Search credentials',
      searchPlaceholder: 'e.g. DevOps, Docker, CSS',
      inspect: 'Inspect',
      verify: 'Verify',
      showFewer: 'Show Fewer Credentials',
      showAllPrefix: 'Show All',
      credentialsSuffix: 'Credentials',
      resetFilters: 'Reset Filters',
    },
    contact: {
      eyebrow: '06 / Contact',
      title: 'Start a Conversation',
      subtitle: 'Available for freelance, contract, and full-time software engineering roles. Typical response time is within 24 hours.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      formTitle: 'Send a Direct Note',
      formSub: 'Draft your message here and open it directly in your email client.',
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      msgLabel: 'Project or Role Details',
      msgPlaceholder: 'Describe the project scope, timeline, or role...',
      submit: 'Open Email Draft',
      errRequired: 'Please fill in your name, email, and message before continuing.',
      errEmail: 'Please enter a valid email address.',
      sentNotice: 'Email draft opened in your mail client. You can also copy the address on the left.',
    },
    footer: {
      backToTop: 'Back to Top',
    },
  },
  id: {
    nav: {
      navigation: 'Navigasi',
      home: 'Beranda',
      projects: 'Proyek',
      about: 'Pendekatan',
      stack: 'Teknologi',
      experience: 'Pengalaman',
      certificates: 'Sertifikasi',
      contact: 'Kontak',
      spotlight: 'Spotlight',
      terminal: 'Terminal',
      theme: 'Tema',
      appearance: 'Tampilan',
      pause3d: 'Jeda 3D',
      resume3d: 'Lanjut 3D',
    },
    hero: {
      role: 'Software Engineer / Ekosistem Laravel & Vue',
      bio: 'Saya merancang dan membangun aplikasi web siap produksi menggunakan Laravel, Vue, dan Nuxt. Berfokus pada arsitektur bersih, performa terukur, dan kode yang mudah dipelihara jangka panjang.',
      ctaWork: 'Lihat Proyek Pilihan',
      ctaGithub: 'Lihat Kode di GitHub',
      status: 'Tersedia untuk kontrak, freelance & full-time',
      minimized: 'Jendela ringkasan diminimalkan',
      restore: 'Buka lagi',
    },
    projects: {
      eyebrow: '01 / Karya Pilihan',
      title: 'Sistem Produksi & Rekayasa',
      readCaseStudy: 'Baca Studi Kasus',
      caseStudy: 'Studi Kasus',
      emptyTitle: 'Tidak ada proyek yang cocok dengan filter ini.',
      emptySub: 'Reset filter untuk menampilkan seluruh proyek.',
      showAll: 'Tampilkan Semua Proyek',
      problem: 'Latar Belakang Masalah',
      scope: 'Cakupan Implementasi',
      archIntro: 'Alur request dan data end-to-end yang dibangun untuk',
      coreStack: 'Stack Utama',
    },
    github: {
      eyebrow: 'Aktivitas Langsung / GitHub API',
      title: 'Aktivitas Open Source Terbaru',
      viewProfile: 'Buka Profil GitHub',
      errorTitle: 'Aktivitas GitHub sedang tidak dapat dimuat.',
      errorSub: 'GitHub API kemungkinan sedang terkena batas request atau tidak terjangkau.',
      retry: 'Coba Lagi',
      account: 'Akun',
      publicRepos: 'Repo Publik',
      followers: 'Pengikut',
      topLangs: 'Bahasa Utama:',
      empty: 'Belum ada repositori sumber publik ditemukan.',
    },
    about: {
      eyebrow: '02 / Pendekatan Engineering',
      title: 'Cara Saya Bekerja',
      subtitle: 'Pendekatan rekayasa perangkat lunak untuk membangun sistem yang andal, terukur, dan tetap mudah dipahami setelah rilis.',
      philosophyTitle: 'Filosofi Utama',
    },
    stack: {
      eyebrow: '03 / Stack Teknologi',
      title: 'Alat yang Dipakai Sehari-hari',
      subtitle: 'Filter berdasarkan lapisan untuk melihat bahasa, framework, database, dan infrastruktur.',
      all: 'Semua',
      technologies: 'teknologi',
    },
    experience: {
      eyebrow: '04 / Pengalaman',
      title: 'Rekam Jejak Engineering',
      industry: 'Industri',
      oss: 'Open Source',
    },
    certificates: {
      eyebrow: '05 / Kredensial',
      title: 'Sertifikasi & Pelatihan',
      searchLabel: 'Cari sertifikat',
      searchPlaceholder: 'mis. DevOps, Docker, CSS',
      inspect: 'Lihat',
      verify: 'Verifikasi',
      showFewer: 'Tampilkan Lebih Sedikit',
      showAllPrefix: 'Tampilkan Semua',
      credentialsSuffix: 'Sertifikat',
      resetFilters: 'Reset Filter',
    },
    contact: {
      eyebrow: '06 / Kontak',
      title: 'Mulai Diskusi',
      subtitle: 'Terbuka untuk peluang freelance, kontrak, maupun full-time software engineering. Biasanya membalas dalam 24 jam.',
      copyEmail: 'Salin Email',
      copied: 'Tersalin',
      formTitle: 'Kirim Pesan Langsung',
      formSub: 'Tulis pesanmu di sini untuk langsung membuka draf di aplikasi email.',
      nameLabel: 'Nama Anda',
      emailLabel: 'Email Anda',
      msgLabel: 'Detail Proyek atau Posisi',
      msgPlaceholder: 'Jelaskan kebutuhan proyek, jadwal, atau posisi yang ditawarkan...',
      submit: 'Buka Draf Email',
      errRequired: 'Harap isi nama, email, dan pesan terlebih dahulu.',
      errEmail: 'Harap masukkan alamat email yang valid.',
      sentNotice: 'Draf email telah dibuka di aplikasi email Anda. Anda juga bisa menyalin alamat email di sebelah kiri.',
    },
    footer: {
      backToTop: 'Kembali ke Atas',
    },
  },
} as const

function syncHtmlLang(lang: Locale) {
  if (!import.meta.client) return
  document.documentElement.lang = lang
}

export function useLocale() {
  const t = computed(() => messages[locale.value])

  const toggleLocale = () => {
    locale.value = locale.value === 'en' ? 'id' : 'en'
    if (import.meta.client) {
      localStorage.setItem('portfolio-locale', locale.value)
      syncHtmlLang(locale.value)
    }
  }

  onMounted(() => {
    if (!import.meta.client || initialized) return
    initialized = true
    const saved = localStorage.getItem('portfolio-locale')
    if (saved === 'id' || saved === 'en') {
      locale.value = saved
    }
    syncHtmlLang(locale.value)
  })

  return {
    locale,
    t,
    toggleLocale,
  }
}
