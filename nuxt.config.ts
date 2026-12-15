// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Ananda Anugrah Handyanto | Software Engineer',
      meta: [
        { name: 'description', content: 'Software engineer building production-grade web applications using Laravel, Vue, and Nuxt ecosystem.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#08070a' },
        { name: 'author', content: 'Ananda Anugrah Handyanto' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://anandaanugrah.me/' },
        { property: 'og:title', content: 'Ananda Anugrah Handyanto | Software Engineer' },
        { property: 'og:description', content: 'Software engineer building production-grade web applications using Laravel, Vue, and Nuxt ecosystem.' },
        { property: 'og:image', content: 'https://anandaanugrah.me/og-image.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Ananda Anugrah Handyanto | Software Engineer' },
        { name: 'twitter:description', content: 'Software engineer building production-grade web applications using Laravel, Vue, and Nuxt ecosystem.' },
        { name: 'twitter:image', content: 'https://anandaanugrah.me/og-image.jpg' },
      ],
      link: [
        { rel: 'canonical', href: 'https://anandaanugrah.me/' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap' },
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Ananda Anugrah Handyanto',
            url: 'https://anandaanugrah.me/',
            jobTitle: 'Software Engineer',
            email: 'mailto:softwareengineer7779@gmail.com',
            sameAs: [
              'https://github.com/AnandaAnugrahHandyanto',
              'https://www.linkedin.com/in/nandofingerstyle',
            ],
            knowsAbout: ['Laravel', 'Vue.js', 'Nuxt', 'TypeScript', 'PHP', 'Python', 'Docker', 'Linux', 'Android'],
          }),
        },
      ],
    },
  },
  typescript: {
    strict: true,
    typeCheck: false,
  },
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: '',
    storageKey: 'nuxt-color-mode',
  },
})