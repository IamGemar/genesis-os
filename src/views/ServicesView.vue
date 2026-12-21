<script setup>
import SectionHeader from '../components/common/SectionHeader.vue'
import { services } from '../data/services'
</script>

<template>
  <div class="page-content">
    <SectionHeader
      eyebrow="SERVICE DIRECTORY / 05"
      title="What I can help build."
      description="Practical development support for ideas that need a thoughtful, maintainable technical solution."
    />

    <div class="services-grid">
      <article
        v-for="(service, index) in services"
        :key="service.id"
        class="service-card panel"
      >
        <div class="service-top">
          <span class="service-icon">
            <i :class="`bi ${service.icon}`"></i>
          </span>

          <span class="mono service-number">
            0{{ index + 1 }}
          </span>
        </div>

        <h2>{{ service.title }}</h2>
        <p>{{ service.description }}</p>

        <div class="service-detail">
          <strong>What's included</strong>
          <ul>
            <li v-for="item in service.includes" :key="item">
              {{ item }}
            </li>
          </ul>
        </div>

        <div class="service-detail">
          <strong>Suitable for</strong>
          <p>{{ service.useCases }}</p>
        </div>

        <div class="tag-row">
          <span
            v-for="tech in service.technologies"
            :key="tech"
            class="tech-tag"
          >
            {{ tech }}
          </span>
        </div>

        <RouterLink
          :to="`/contact?service=${service.id}`"
          class="text-link"
        >
          Discuss this service
          <i class="bi bi-arrow-up-right"></i>
        </RouterLink>
      </article>
    </div>

    <div class="services-footnote">
      <i class="bi bi-chat-square-text"></i>

      <span>
        Have a different idea? Send a short description and we can discuss its scope.
      </span>

      <RouterLink to="/contact" class="button-secondary">
        Start an inquiry
        <i class="bi bi-arrow-right"></i>
      </RouterLink>
    </div>
  </div>
</template>