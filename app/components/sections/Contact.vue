<template>
  <section
    id="contact"
    class="py-20 sm:py-28 lg:py-36 bg-bg-elevated/40"
    aria-labelledby="contact-title"
  >
    <div class="container-editorial">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <!-- Left: Direct Contact Channels -->
        <div class="lg:col-span-6 space-y-8" data-reveal>
          <div>
            <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
              06 / Contact
            </p>
            <h2
              id="contact-title"
              class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text leading-[1.08]"
            >
              Start a Conversation
            </h2>
            <p class="mt-5 text-base sm:text-lg text-text-muted leading-relaxed">
              Available for freelance, contract, and full-time software engineering roles. Typical response time is within 24 hours.
            </p>
          </div>

          <div class="divide-y divide-border border-t border-b border-border">
            <div class="py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p class="font-mono-meta text-xs text-text-muted uppercase">Email</p>
                <a
                  href="mailto:softwareengineer7779@gmail.com"
                  class="text-base sm:text-lg font-medium text-text hover:text-accent transition-colors break-all"
                >
                  softwareengineer7779@gmail.com
                </a>
              </div>
              <button
                type="button"
                @click="copyEmail"
                class="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-md border border-border-strong bg-bg-elevated text-sm font-medium text-text hover:border-text transition-colors"
              >
                <Check v-if="copied" class="w-4 h-4 text-accent" aria-hidden="true" />
                <Copy v-else class="w-4 h-4" aria-hidden="true" />
                <span>{{ copied ? 'Copied' : 'Copy Email' }}</span>
              </button>
            </div>

            <a
              href="https://github.com/AnandaAnugrahHandyanto"
              target="_blank"
              rel="noopener noreferrer"
              class="py-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <p class="font-mono-meta text-xs text-text-muted uppercase">GitHub</p>
                <p class="text-base sm:text-lg font-medium text-text group-hover:text-accent transition-colors">
                  AnandaAnugrahHandyanto
                </p>
              </div>
              <ExternalLink class="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/nandofingerstyle"
              target="_blank"
              rel="noopener noreferrer"
              class="py-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <p class="font-mono-meta text-xs text-text-muted uppercase">LinkedIn</p>
                <p class="text-base sm:text-lg font-medium text-text group-hover:text-accent transition-colors">
                  Ananda Anugrah Handyanto
                </p>
              </div>
              <ExternalLink class="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Right: Functional Quick-Message Form in Soft Glass macOS Window -->
        <div class="lg:col-span-6" data-reveal style="--reveal-delay: 100ms">
          <div class="glass-window tilt-3d rounded-2xl overflow-hidden" data-tilt-max="4">
            <MacWindowBar title="new-message.draft" badge="MAILTO" />
            <form
              @submit.prevent="handleSubmit"
              novalidate
              class="p-6 sm:p-8 space-y-5"
            >
            <div>
              <h3 class="font-display font-bold text-xl text-text">Send a Direct Note</h3>
              <p class="text-sm text-text-muted mt-1">
                Draft your message here and open it directly in your email client.
              </p>
            </div>

            <div class="space-y-1.5">
              <label for="contact-name" class="block text-sm font-medium text-text">
                Your Name
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                required
                placeholder="Your Name"
                class="w-full px-4 py-3 min-h-[44px] rounded-md border border-border bg-bg text-sm text-text placeholder:text-text-muted/60 focus:border-accent"
              />
            </div>

            <div class="space-y-1.5">
              <label for="contact-email" class="block text-sm font-medium text-text">
                Your Email
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                required
                placeholder="email@example.com"
                class="w-full px-4 py-3 min-h-[44px] rounded-md border border-border bg-bg text-sm text-text placeholder:text-text-muted/60 focus:border-accent"
              />
            </div>

            <div class="space-y-1.5">
              <label for="contact-message" class="block text-sm font-medium text-text">
                Project or Role Details
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="4"
                required
                placeholder="Describe the project scope, timeline, or role..."
                class="w-full px-4 py-3 rounded-md border border-border bg-bg text-sm text-text placeholder:text-text-muted/60 focus:border-accent resize-y"
              />
            </div>

            <p v-if="errorMessage" role="alert" class="text-sm text-red-500 font-medium">
              {{ errorMessage }}
            </p>

            <p v-if="submitted" role="status" class="text-sm text-accent font-medium">
              Email draft opened in your mail client. You can also copy the address on the left.
            </p>

            <button
              type="submit"
              class="w-full px-6 py-3.5 min-h-[44px] rounded-xl bg-accent-solid text-accent-fg font-semibold text-sm sm:text-base hover:bg-accent-hover active:scale-[0.99] transition-all"
            >
              Open Email Draft
            </button>
          </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Copy, Check, ExternalLink } from 'lucide-vue-next'
import MacWindowBar from '~/components/MacWindowBar.vue'

const copied = ref(false)
const submitted = ref(false)
const errorMessage = ref('')

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const copyEmail = async () => {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText('softwareengineer7779@gmail.com')
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Fallback if clipboard API is restricted
    window.location.href = 'mailto:softwareengineer7779@gmail.com'
  }
}

const handleSubmit = () => {
  errorMessage.value = ''
  submitted.value = false

  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    errorMessage.value = 'Please fill in your name, email, and message before continuing.'
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`)
  const body = encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
  )

  if (import.meta.client) {
    window.location.href = `mailto:softwareengineer7779@gmail.com?subject=${subject}&body=${body}`
  }
  submitted.value = true
}
</script>
