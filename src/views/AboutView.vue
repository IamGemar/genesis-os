<script setup>
import SectionHeader from '../components/common/SectionHeader.vue'
import { profile } from '../data/profile'
</script>

<template>
  <div class="page-content">
    <SectionHeader
      eyebrow="PROFILE / 01"
      title="A little about me."
      description="The person, process, and perspective behind the projects."
    />

    <section class="about-intro panel">
      <div class="about-monogram">
        <img
          v-if="profile.avatar"
          :src="profile.avatar"
          alt="Profile portrait"
        >

        <span v-else>
          {{ profile.name === 'Your Name' ? 'YN' : profile.name.split(' ').map(x => x[0]).join('').slice(0, 2) }}
        </span>
      </div>

      <div>
        <div class="eyebrow mono">INTRODUCTION</div>
        <h2>{{ profile.name }}</h2>
        <h3>{{ profile.title }}</h3>
        <p>{{ profile.longerIntro }}</p>

        <div class="about-facts">
          <span>
            <i class="bi bi-geo-alt"></i>
            {{ profile.location }}
          </span>
          <span>
            <i class="bi bi-envelope"></i>
            {{ profile.email }}
          </span>
        </div>
      </div>
    </section>

    <div class="about-columns">
      <section class="content-section">
        <div class="section-kicker">
          <span class="mono">EDUCATION</span>
        </div>

        <article
          v-for="item in profile.education"
          :key="item.title"
          class="timeline-entry"
        >
          <span class="timeline-dot"></span>

          <div>
            <span class="mono timeline-period">{{ item.period }}</span>
            <h3>{{ item.title }}</h3>
            <strong>{{ item.organization }}</strong>
            <p>{{ item.description }}</p>
          </div>
        </article>
      </section>

      <section class="content-section">
        <div class="section-kicker">
          <span class="mono">DEVELOPMENT JOURNEY</span>
        </div>

        <article
          v-for="item in profile.journey"
          :key="item.title"
          class="timeline-entry"
        >
          <span class="timeline-dot"></span>

          <div>
            <span class="mono timeline-period">
              {{ item.period }} · {{ item.kind }}
            </span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </article>
      </section>
    </div>

    <div class="about-bottom-grid">
      <section class="panel">
        <div class="eyebrow mono">TECHNICAL INTERESTS</div>

        <div class="interest-list">
          <span v-for="item in profile.interests" :key="item">
            <i class="bi bi-arrow-up-right"></i>
            {{ item }}
          </span>
        </div>
      </section>

      <section class="panel philosophy-panel">
        <div class="eyebrow mono">WORKING PHILOSOPHY</div>

        <blockquote>“{{ profile.philosophy }}”</blockquote>

        <RouterLink to="/contact" class="text-link">
          Work with me
          <i class="bi bi-arrow-up-right"></i>
        </RouterLink>
      </section>
    </div>
  </div>
</template>