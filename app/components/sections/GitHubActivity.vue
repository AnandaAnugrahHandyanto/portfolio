<template>
  <section
    id="github-activity"
    class="py-20 sm:py-28 lg:py-32 border-b border-border"
    aria-labelledby="github-title"
  >
    <div class="container-editorial">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" data-reveal>
        <div>
          <p class="font-mono-meta text-xs text-accent tracking-wider uppercase mb-3">
            {{ t.github.eyebrow }}
          </p>
          <h2
            id="github-title"
            class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text"
          >
            {{ t.github.title }}
          </h2>
        </div>

        <a
          href="https://github.com/AnandaAnugrahHandyanto"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-border-strong bg-bg-elevated text-sm font-medium text-text hover:border-accent hover:text-accent transition-colors self-start md:self-auto"
        >
          <span>{{ t.github.viewProfile }}</span>
          <ExternalLink class="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <!-- Loading state (R-27) -->
      <div v-if="pending" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-busy="true">
        <div
          v-for="n in 6"
          :key="n"
          class="glass-window rounded-2xl p-6 space-y-3"
        >
          <div class="h-4 w-1/2 rounded bg-bg-subtle" />
          <div class="h-3 w-full rounded bg-bg-subtle" />
          <div class="h-3 w-2/3 rounded bg-bg-subtle" />
        </div>
      </div>

      <!-- Error state with Retry (R-27) -->
      <div
        v-else-if="error"
        class="glass-window rounded-2xl p-8 text-center"
      >
        <p class="text-base font-medium text-text mb-2">
          Could not load live GitHub activity right now.
        </p>
        <p class="text-sm text-text-muted mb-6">
          GitHub API may be temporarily rate-limited or unreachable.
        </p>
        <button
          type="button"
          @click="refresh()"
          class="px-5 py-2.5 min-h-[44px] rounded-xl bg-accent-solid text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors"
        >
          Retry Fetch
        </button>
      </div>

      <!-- Loaded state -->
      <div v-else-if="data" class="space-y-8">
        <!-- Real verified GitHub summary bar -->
        <div class="glass-window rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-6">
          <div class="flex flex-wrap items-center gap-6 sm:gap-10">
            <div>
              <p class="font-mono-meta text-[11px] text-text-muted uppercase">Account</p>
              <p class="font-display font-bold text-lg text-text">@{{ data.profile.login }}</p>
            </div>
            <div>
              <p class="font-mono-meta text-[11px] text-text-muted uppercase">Public Repos</p>
              <p class="font-display font-bold text-lg text-accent">{{ data.profile.publicRepos }}</p>
            </div>
            <div>
              <p class="font-mono-meta text-[11px] text-text-muted uppercase">Followers</p>
              <p class="font-display font-bold text-lg text-text">{{ data.profile.followers }}</p>
            </div>
          </div>

          <div v-if="data.topLanguages.length > 0" class="flex flex-wrap items-center gap-2">
            <span class="font-mono-meta text-[11px] text-text-muted uppercase mr-1">Top Languages:</span>
            <span
              v-for="lang in data.topLanguages"
              :key="lang.name"
              class="font-mono-meta text-xs px-2.5 py-1 rounded-lg bg-bg-subtle border border-border text-text"
            >
              {{ lang.name }}
            </span>
          </div>
        </div>

        <!-- Empty repos fallback (R-27) -->
        <div
          v-if="data.repos.length === 0"
          class="glass-window rounded-2xl p-8 text-center text-sm text-text-muted"
        >
          No public source repositories found.
        </div>

        <!-- Real recently updated repositories -->
        <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <a
            v-for="repo in data.repos"
            :key="repo.id"
            :href="repo.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group glass-window tilt-3d rounded-2xl p-6 flex flex-col gap-3 hover:border-accent/50 transition-all"
            data-tilt-max="5"
          >
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-display font-bold text-base sm:text-lg text-text group-hover:text-accent transition-colors truncate">
                {{ repo.name }}
              </h3>
              <ExternalLink class="w-4 h-4 text-text-muted group-hover:text-accent shrink-0 mt-0.5" aria-hidden="true" />
            </div>

            <p class="text-sm text-text-muted leading-relaxed flex-1 line-clamp-2">
              {{ repo.description || 'Repository source code and documentation.' }}
            </p>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-xs font-mono-meta text-text-muted">
              <span v-if="repo.language" class="text-accent">{{ repo.language }}</span>
              <span v-else>Source</span>
              <div class="flex items-center gap-3">
                <span class="inline-flex items-center gap-1">
                  <Star class="w-3.5 h-3.5" aria-hidden="true" />
                  {{ repo.stars }}
                </span>
                <span class="inline-flex items-center gap-1">
                  <GitFork class="w-3.5 h-3.5" aria-hidden="true" />
                  {{ repo.forks }}
                </span>
                <span>{{ formatDate(repo.updatedAt) }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ExternalLink, Star, GitFork } from 'lucide-vue-next'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const { data, pending, error, refresh } = useFetch('/api/github', {
  lazy: true,
  server: false,
})

const formatDate = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(iso))
  } catch {
    return ''
  }
}
</script>
