<script setup>
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { activity } from '../data/activity'
import ProjectCard from '../components/projects/ProjectCard.vue'
</script>

<template>
  <div class="page-content home-page">
    <section class="hero-panel">
      <div class="hero-copy">
        <div class="eyebrow mono">
          <span class="eyebrow-line"></span>
          PERSONAL DEVELOPER WORKSPACE
        </div>

        <p class="hero-greeting">{{ profile.greeting }}</p>

        <h1>
          {{ profile.name }}<span class="hero-period">.</span>
        </h1>

        <h2>{{ profile.title }}</h2>
        <p class="hero-intro">{{ profile.intro }}</p>

        <div class="hero-actions">
          <RouterLink to="/projects" class="button-primary">
            Explore my work
            <i class="bi bi-arrow-up-right"></i>
          </RouterLink>

          <RouterLink to="/contact" class="button-secondary">
            Get in touch
            <i class="bi bi-arrow-right"></i>
          </RouterLink>
        </div>

        <div class="hero-status">
          <span class="live-dot"></span>
          {{ profile.availability }}
          <span class="status-divider">/</span>
          <span>{{ profile.location }}</span>
        </div>
      </div>

      <div class="hero-visual">
        <div class="avatar-frame">
          <div v-if="profile.avatar" class="avatar-photo">
            <img :src="profile.avatar" alt="Profile portrait">
          </div>

          <div v-else class="avatar-placeholder">
            <span class="avatar-initial">
              {{ profile.name === 'Your Name' ? 'Y' : profile.name.charAt(0) }}
            </span>
            <span class="mono">PROFILE IMAGE</span>
          </div>

          <span class="avatar-corner top-left"></span>
          <span class="avatar-corner bottom-right"></span>
        </div>

        <div class="visual-index mono">FIG 01 — CREATOR PROFILE</div>

        <div class="visual-note">
          <i class="bi bi-command"></i>
          <span>
            Curiosity in.<br>
            Useful software out.
          </span>
        </div>
      </div>
    </section>

    <section class="home-overview-grid">
      <div class="overview-main">
        <div class="section-kicker">
          <span class="mono">01 / SELECTED WORK</span>
          <RouterLink to="/projects" class="text-link">
            All projects
            <i class="bi bi-arrow-up-right"></i>
          </RouterLink>
        </div>

        <div class="featured-grid">
          <ProjectCard
            v-for="project in projects.slice(0, 2)"
            :key="project.slug"
            :project="project"
          />
        </div>
      </div>

      <aside class="overview-side">
        <div class="section-kicker">
          <span class="mono">02 / WORKSPACE STATUS</span>
          <i class="bi bi-three-dots"></i>
        </div>

        <div class="activity-list">
          <div
            v-for="item in activity"
            :key="item.label"
            class="activity-item"
          >
            <span class="activity-marker"></span>

            <div>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
              <span>{{ item.detail }}</span>
            </div>
          </div>
        </div>

        <div class="quick-links">
          <div class="section-kicker">
            <span class="mono">QUICK ACCESS</span>
          </div>

          <RouterLink
            v-for="link in [
              { t: 'About me', to: '/about', i: 'bi-person' },
              { t: 'Technical skills', to: '/skills', i: 'bi-code-slash' },
              { t: 'Services', to: '/services', i: 'bi-grid' },
              { t: 'Contact', to: '/contact', i: 'bi-envelope' },
            ]"
            :key="link.to"
            :to="link.to"
          >
            <i :class="`bi ${link.i}`"></i>
            {{ link.t }}
            <i class="bi bi-arrow-up-right"></i>
          </RouterLink>
        </div>
      </aside>
    </section>
  </div>
</template>