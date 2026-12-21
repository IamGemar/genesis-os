<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'
import StatusIndicator from '../components/common/StatusIndicator.vue'
import EmptyState from '../components/common/EmptyState.vue'

const route = useRoute()

const project = computed(() =>
  projects.find((p) => p.slug === route.params.slug),
)
</script>

<template>
  <div class="page-content" v-if="project">
    <RouterLink to="/projects" class="back-link">
      <i class="bi bi-arrow-left"></i>
      Back to project explorer
    </RouterLink>

    <div class="detail-heading">
      <div>
        <div class="eyebrow mono">
          {{ project.category }} / PROJECT FILE
        </div>

        <h1>{{ project.name }}</h1>
        <p>{{ project.summary }}</p>

        <div class="detail-status">
          <StatusIndicator :status="project.status" />
          <span class="mono">{{ project.type }}</span>
        </div>
      </div>

      <div class="detail-actions">
        <a
          v-if="project.repository"
          :href="project.repository"
          target="_blank"
          rel="noopener noreferrer"
          class="button-secondary"
        >
          Repository
          <i class="bi bi-github"></i>
        </a>

        <a
          v-if="project.live"
          :href="project.live"
          target="_blank"
          rel="noopener noreferrer"
          class="button-primary"
        >
          Live preview
          <i class="bi bi-arrow-up-right"></i>
        </a>
      </div>
    </div>

    <div class="detail-cover">
      <img
        :src="project.image"
        :alt="`${project.name} project cover`"
      >
    </div>

    <div class="detail-layout">
      <main class="detail-main">
        <section class="detail-section">
          <div class="eyebrow mono">OVERVIEW</div>
          <p>{{ project.overview }}</p>
        </section>

        <section class="detail-section">
          <div class="eyebrow mono">THE PROBLEM</div>
          <p>{{ project.problem }}</p>
        </section>

        <section class="detail-section">
          <div class="eyebrow mono">OBJECTIVES</div>
          <ul>
            <li v-for="item in project.objectives" :key="item">
              {{ item }}
            </li>
          </ul>
        </section>

        <section class="detail-section">
          <div class="eyebrow mono">MAIN FEATURES</div>
          <ul>
            <li v-for="item in project.features" :key="item">
              {{ item }}
            </li>
          </ul>
        </section>

        <section class="detail-section">
          <div class="eyebrow mono">DEVELOPMENT APPROACH</div>
          <p>{{ project.approach }}</p>
        </section>

        <div class="detail-two-col">
          <section class="detail-section">
            <div class="eyebrow mono">CHALLENGES</div>
            <ul>
              <li v-for="item in project.challenges" :key="item">
                {{ item }}
              </li>
            </ul>
          </section>

          <section class="detail-section">
            <div class="eyebrow mono">SOLUTIONS</div>
            <ul>
              <li v-for="item in project.solutions" :key="item">
                {{ item }}
              </li>
            </ul>
          </section>
        </div>

        <section class="detail-section">
          <div class="eyebrow mono">CONTRIBUTION</div>
          <p>{{ project.contribution }}</p>
        </section>
      </main>

      <aside class="detail-sidebar panel">
        <div class="eyebrow mono">PROJECT INFORMATION</div>

        <div class="info-row">
          <small>STATUS</small>
          <StatusIndicator :status="project.status" />
        </div>

        <div class="info-row">
          <small>TYPE</small>
          <strong>{{ project.type }}</strong>
        </div>

        <div class="info-row">
          <small>LAST UPDATED</small>
          <strong>{{ project.updated }}</strong>
        </div>

        <div class="info-row">
          <small>TECHNOLOGIES</small>
          <div class="tag-row">
            <span
              v-for="tech in project.technologies"
              :key="tech"
              class="tech-tag"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <div v-else class="page-content">
    <EmptyState
      title="Project not found"
      description="This project may have moved or the address may be incorrect."
    />

    <RouterLink to="/projects" class="button-secondary">
      Return to projects
    </RouterLink>
  </div>
</template>