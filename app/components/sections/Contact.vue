<template>
  <section
    id="contact"
    class="py-20 lg:py-32 border-t border-border"
    aria-labelledby="contact-title"
  >
    <div class="container-custom">
      <header class="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
        <h2
          id="contact-title"
          class="font-sans font-light text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-text animate-slide-up"
        >
          Contact
        </h2>
        <p class="mt-4 text-lg lg:text-xl text-text-muted animate-slide-up animate-delay-100">
          Let\'s build something great together
        </p>
      </header>

      <div class="max-w-2xl mx-auto">
        <div class="bg-bg-elevated/50 border border-border rounded-2xl p-8 lg:p-10 animate-slide-up animate-delay-200">
          <div class="space-y-6">
            <ContactItem
              v-for="item in contacts"
              :key="item.label"
              :label="item.label"
              :value="item.value"
              :icon="item.icon"
              :href="item.href"
            />
          </div>

          <div class="mt-10 pt-8 border-t border-border/50">
            <p class="text-text-muted text-sm text-center">
              Available for freelance, contract, and full-time opportunities.
              <br class="hidden sm:block" />
              Response time: usually within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Mail, Github, Linkedin } from 'lucide-vue-next'
import ContactItem from '~/components/ContactItem.vue'

const contacts = [
  {
    label: 'Email',
    value: 'softwareengineer7779@gmail.com',
    icon: Mail,
    href: 'mailto:softwareengineer7779@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/AnandaAnugrahHandyanto',
    icon: Github,
    href: 'https://github.com/AnandaAnugrahHandyanto',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/anandaanugrah',
    icon: Linkedin,
    href: 'https://linkedin.com/in/anandaanugrah',
  },
] as const
</script>