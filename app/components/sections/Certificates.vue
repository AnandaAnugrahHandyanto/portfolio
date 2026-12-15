<template>
  <section
    id="certificates"
    class="py-20 sm:py-28 lg:py-36 border-b border-border"
    aria-labelledby="certificates-title"
  >
    <div class="container-editorial">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16" data-reveal>
        <div>
          <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
            {{ t.certificates.eyebrow }}
          </p>
          <h2
            id="certificates-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
          >
            {{ t.certificates.title }}
          </h2>
        </div>

        <!-- Filter & Search Controls -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
          <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates by issuer">
            <button
              v-for="issuer in issuers"
              :key="issuer"
              type="button"
              role="tab"
              :aria-selected="selectedIssuer === issuer"
              @click="selectedIssuer = issuer"
              class="px-4 py-2 min-h-[44px] rounded-xl text-sm font-medium border transition-all duration-200 active:scale-95"
              :class="
                selectedIssuer === issuer
                  ? 'bg-accent-solid text-accent-fg border-accent-solid shadow-sm'
                  : 'bg-bg-elevated text-text-muted border-border hover:text-text hover:border-accent/50'
              "
            >
              {{ issuer }}
            </button>
          </div>

          <div class="flex flex-col gap-1">
            <label for="cert-search" class="text-xs font-mono-meta text-text-muted">
              {{ t.certificates.searchLabel }}
            </label>
            <input
              id="cert-search"
              v-model="searchQuery"
              type="search"
              :placeholder="t.certificates.searchPlaceholder"
              class="px-3.5 py-2 min-h-[44px] rounded-md border border-border bg-bg-elevated text-sm text-text placeholder:text-text-muted/60 focus:border-accent"
            />
          </div>
        </div>
      </div>

      <!-- Empty state (R-27) -->
      <div
        v-if="filteredCertificates.length === 0"
        class="border border-border rounded-lg p-12 text-center bg-bg-elevated"
      >
        <p class="text-base font-medium text-text mb-2">
          No certificates match "{{ searchQuery }}" in {{ selectedIssuer }}.
        </p>
        <p class="text-sm text-text-muted mb-6">
          Clear the search term or switch back to all issuers.
        </p>
        <button
          type="button"
          @click="resetFilters"
          class="px-5 py-2.5 min-h-[44px] rounded-md bg-accent-solid text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors"
        >
          Reset Filters
        </button>
      </div>

      <!-- Credential Grid -->
      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <article
          v-for="cert in visibleCertificates"
          :key="cert.id"
          class="group flex flex-col glass-window tilt-3d rounded-2xl overflow-hidden hover:border-border-strong transition-all duration-200"
          data-tilt-max="6"
        >
          <button
            type="button"
            @click="activeCert = cert"
            class="block w-full aspect-[4/3] overflow-hidden bg-bg-subtle border-b border-border"
            :aria-label="`Inspect ${cert.name} certificate`"
          >
            <img
              :src="cert.image"
              :alt="`${cert.name} certificate from ${cert.issuer}`"
              width="480"
              height="360"
              loading="lazy"
              class="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300 ease-out"
            />
          </button>

          <div class="p-4 flex flex-col flex-1 gap-2">
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono-meta text-text-muted">
              <span class="truncate">{{ cert.issuer }}</span>
              <span>{{ cert.year }}</span>
            </div>

            <h3 class="font-display font-semibold text-sm sm:text-base text-text leading-snug flex-1">
              {{ cert.name }}
            </h3>

            <p class="font-mono-meta text-[11px] text-text-muted truncate" :title="cert.credentialId">
              ID: {{ cert.credentialId }}
            </p>

            <div class="flex items-center gap-2 pt-2 border-t border-border mt-1">
              <button
                type="button"
                @click="activeCert = cert"
                class="text-xs font-medium text-text hover:text-accent py-1.5 min-h-[36px] transition-colors"
              >
                Inspect
              </button>
              <a
                v-if="cert.verifyUrl"
                :href="cert.verifyUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ml-auto inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline py-1.5 min-h-[36px]"
              >
                <span>Verify</span>
                <ExternalLink class="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Expand / Collapse for long list -->
      <div v-if="filteredCertificates.length > 8" class="mt-10 text-center">
        <button
          type="button"
          @click="showAll = !showAll"
          class="px-6 py-3 min-h-[44px] rounded-md border border-border-strong bg-bg-elevated text-sm font-medium text-text hover:border-text transition-colors"
        >
          {{ showAll ? 'Show Fewer Credentials' : `Show All ${filteredCertificates.length} Credentials` }}
        </button>
      </div>
    </div>

    <!-- Certificate Inspection Modal (R-26, R-32) -->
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
          v-if="activeCert"
          role="dialog"
          aria-modal="true"
          :aria-label="`${activeCert.name} certificate`"
          data-lenis-prevent
          class="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-none"
          @click.self="activeCert = null"
          @wheel.stop
          @touchmove.stop
        >
          <div class="glass-window rounded-2xl max-w-3xl w-full overflow-hidden">
            <MacWindowBar
              :title="`${activeCert.name} (${activeCert.issuer})`"
              :badge="activeCert.year"
              interactive
              @close="activeCert = null"
              @minimize="activeCert = null"
              @expand="() => {}"
            />
            <div class="p-4 sm:p-6 bg-bg/60">
              <img
                :src="activeCert.image"
                :alt="`${activeCert.name} full certificate`"
                width="960"
                height="720"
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
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { ExternalLink } from 'lucide-vue-next'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const issuers = ['All', 'Alibaba Cloud', 'CODEPOLITAN'] as const
type IssuerFilter = (typeof issuers)[number]

const selectedIssuer = ref<IssuerFilter>('All')
const searchQuery = ref('')
const showAll = ref(false)

const certificates = [
  {
    id: '1',
    name: 'Introduction to ACK',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2782409001383384',
    verifyUrl: '',
    image: '/images/certificates/certification-ack.png',
  },
  {
    id: '2',
    name: 'Introduction to Ansible',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2742409001392027',
    verifyUrl: '',
    image: '/images/certificates/certification-ansible.png',
  },
  {
    id: '3',
    name: 'Introduction to ARMS',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2762409001392022',
    verifyUrl: '',
    image: '/images/certificates/certification-arms.png',
  },
  {
    id: '4',
    name: 'Belajar Bootstrap CSS Framework',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: 'XZV9AQE',
    verifyUrl: 'https://codepolitan.com/c/XZV9AQE',
    image: '/images/certificates/certification-bootstrapcss.png',
  },
  {
    id: '5',
    name: 'Introduction to Alibaba Cloud CLI',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW279240900138325',
    verifyUrl: '',
    image: '/images/certificates/certification-cloudcli.png',
  },
  {
    id: '6',
    name: 'Introduction to Function Compute',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW277240900139016',
    verifyUrl: '',
    image: '/images/certificates/certification-compute.png',
  },
  {
    id: '7',
    name: 'Belajar Dasar CSS',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: '6ZPXU9T',
    verifyUrl: 'https://codepolitan.com/c/6ZPXU9T',
    image: '/images/certificates/certification-css.png',
  },
  {
    id: '8',
    name: 'Certified Developer',
    issuer: 'Alibaba Cloud',
    year: '2024',
    credentialId: 'ACCD0129580700011822',
    verifyUrl: '',
    image: '/images/certificates/certification-developaplication.png',
  },
  {
    id: '9',
    name: 'Introduction to DevOps',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW269240900138317',
    verifyUrl: '',
    image: '/images/certificates/certification-devops.png',
  },
  {
    id: '10',
    name: 'Introduction to Git',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2732409001139035',
    verifyUrl: '',
    image: '/images/certificates/certification-git.png',
  },
  {
    id: '11',
    name: 'Belajar Dasar HTML',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: '9PKVU2O',
    verifyUrl: 'https://codepolitan.com/c/9PKVU2O',
    image: '/images/certificates/certification-html.png',
  },
  {
    id: '12',
    name: 'Introduction to IaC',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW271240900140666',
    verifyUrl: '',
    image: '/images/certificates/certification-iac.png',
  },
  {
    id: '13',
    name: 'Belajar JavaScript',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: 'JIQCZ5U',
    verifyUrl: 'https://codepolitan.com/c/JIQCZ5U',
    image: '/images/certificates/certification-javascript.png',
  },
  {
    id: '14',
    name: 'Introduction to Jenkins',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2722409001406663',
    verifyUrl: '',
    image: '/images/certificates/certification-jenkins.png',
  },
  {
    id: '15',
    name: 'Introduction to Alibaba Cloud ROS',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2752409001390025',
    verifyUrl: '',
    image: '/images/certificates/certification-ros.png',
  },
  {
    id: '16',
    name: 'Introduction to Serverless Computing',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW285240900138336',
    verifyUrl: '',
    image: '/images/certificates/certification-serverlesscomputing.png',
  },
] as const

type CertItem = (typeof certificates)[number]
const activeCert = ref<CertItem | null>(null)

watch(activeCert, (val) => {
  setScrollLocked(Boolean(val))
})

const filteredCertificates = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return certificates.filter((c) => {
    const matchesIssuer =
      selectedIssuer.value === 'All' ||
      c.issuer.toLowerCase().includes(selectedIssuer.value.toLowerCase())
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.issuer.toLowerCase().includes(q) ||
      c.credentialId.toLowerCase().includes(q)
    return matchesIssuer && matchesQuery
  })
})

const visibleCertificates = computed(() =>
  showAll.value ? filteredCertificates.value : filteredCertificates.value.slice(0, 8),
)

const resetFilters = () => {
  selectedIssuer.value = 'All'
  searchQuery.value = ''
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && activeCert.value) {
    activeCert.value = null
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
