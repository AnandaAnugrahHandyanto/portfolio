<template>
  <section
    id="notes"
    class="py-20 sm:py-28 lg:py-32 border-b border-border"
    aria-labelledby="notes-title"
  >
    <div class="container-editorial">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-reveal>
        <div>
          <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
            {{ locale === 'id' ? 'Catatan Teknis / Mini Blog' : 'Engineering Notes / Technical Writeups' }}
          </p>
          <h2
            id="notes-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
          >
            {{ locale === 'id' ? 'Dokumentasi & Keputusan Arsitektur' : 'Architecture & Implementation Notes' }}
          </h2>
        </div>

        <p class="text-sm sm:text-base text-text-muted max-w-md">
          {{
            locale === 'id'
              ? 'Ringkasan keputusan teknis dari proyek produksi dan riset yang pernah saya kerjakan.'
              : 'Short technical writeups documenting real tradeoffs from production and research projects.'
          }}
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="(note, idx) in notes"
          :key="note.slug"
          class="group glass-window tilt-3d rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
          data-tilt-max="5"
          data-reveal
          :style="{ '--reveal-delay': `${idx * 70}ms` }"
        >
          <div class="flex items-center justify-between gap-2 font-mono-meta text-xs text-text-muted">
            <span class="text-accent">{{ note.tag }}</span>
            <span>{{ note.readTime }}</span>
          </div>

          <h3 class="font-display font-bold text-xl text-text leading-snug group-hover:text-accent transition-colors">
            {{ note.title }}
          </h3>

          <p class="text-sm text-text-muted leading-relaxed flex-1">
            {{ note.summary }}
          </p>

          <button
            type="button"
            @click="activeNote = note"
            class="self-start inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl border border-border bg-bg-subtle/60 text-sm font-medium text-text hover:border-accent hover:text-accent transition-colors mt-2"
          >
            <span>{{ locale === 'id' ? 'Baca Catatan' : 'Read Note' }}</span>
          </button>
        </article>
      </div>
    </div>

    <!-- Note Reader Modal -->
    <Teleport to="body">
      <Transition name="filter-stage">
        <div
          v-if="activeNote"
          role="dialog"
          aria-modal="true"
          :aria-label="activeNote.title"
          data-lenis-prevent
          class="fixed inset-0 z-[110] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overscroll-none"
          @click.self="activeNote = null"
          @wheel.stop
          @touchmove.stop
        >
          <div class="glass-window rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden border border-border-strong">
            <MacWindowBar
              :title="`notes/${activeNote.slug}.md`"
              :badge="activeNote.tag"
              interactive
              @close="activeNote = null"
              @minimize="activeNote = null"
              @expand="() => {}"
            />

            <article data-lenis-prevent class="p-6 sm:p-8 overflow-y-auto overscroll-contain space-y-5 bg-bg/50">
              <div>
                <p class="font-mono-meta text-xs text-accent uppercase">{{ activeNote.readTime }}</p>
                <h3 class="font-display font-bold text-2xl sm:text-3xl text-text mt-2 leading-tight">
                  {{ activeNote.title }}
                </h3>
              </div>

              <div class="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed">
                <p v-for="(para, i) in activeNote.body" :key="i">
                  {{ para }}
                </p>
              </div>
            </article>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import MacWindowBar from '~/components/MacWindowBar.vue'
import { setScrollLocked } from '~/composables/useSmoothScroll'
import { useLocale } from '~/composables/useLocale'

const { locale } = useLocale()

const notes = [
  {
    slug: 'laravel-12-inertia-midtrans',
    tag: 'Backend / Laravel',
    readTime: '3 min read',
    title: 'Why Inertia.js + Laravel 12 Worked Best for Sekolah App',
    summary:
      'Avoiding API duplication while keeping SPA-like speed and transactional safety for Midtrans tuition webhooks.',
    body: [
      'When building Sekolah App, a school management system covering attendance, academics, and tuition payments, maintaining a separate REST API and frontend auth flow would have doubled development overhead for a small team.',
      'Inertia.js allowed Laravel 12 controllers to pass typed props directly into views while keeping server-side validation, policies, and session security intact.',
      'For Midtrans payment settlement, every webhook callback is verified against its cryptographic signature and processed inside a MariaDB transaction. Even if the payment gateway retries a webhook delivery, the invoice status transition remains idempotent.',
    ],
  },
  {
    slug: 'in-memory-opencv-flask',
    tag: 'Computer Vision',
    readTime: '2 min read',
    title: 'In-Memory OpenCV Edge Detection Pipeline in Flask',
    summary:
      'Processing uploaded research images directly in NumPy memory buffers with strict Pydantic parameter validation.',
    body: [
      'Edge Vision was built to let users compare classical edge detection operators interactively in the browser without installing Python or Jupyter locally.',
      'Instead of writing uploaded files to disk and risking stale temporary files, incoming payloads are decoded straight into NumPy byte arrays in RAM, processed by OpenCV, and streamed back.',
      'Pydantic schemas validate kernel sizes and threshold bounds before OpenCV ever runs, turning invalid inputs into clean 422 JSON responses instead of worker crashes under Gunicorn.',
    ],
  },
  {
    slug: 'offline-first-compose-room',
    tag: 'Android / Kotlin',
    readTime: '2 min read',
    title: 'Offline-First State with Jetpack Compose and Room',
    summary:
      'Structuring unidirectional data flow so Daily Installment Saver starts instantly without network dependency.',
    body: [
      'Users logging small daily savings need immediate feedback even when offline. Requiring cloud authentication or network round-trips would break the habit loop.',
      'Daily Installment Saver uses Room SQLite as the single source of truth, exposing Kotlin Flows through MVVM ViewModels directly into Jetpack Compose screens.',
      'Because every write runs inside coroutine dispatchers off the main thread, UI animations stay responsive while local persistence remains ACID-safe.',
    ],
  },
] as const

type NoteItem = (typeof notes)[number]
const activeNote = ref<NoteItem | null>(null)

watch(activeNote, (val) => {
  setScrollLocked(Boolean(val))
})

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && activeNote.value) {
    activeNote.value = null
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
