<script setup>
import StatusIndicator from '../common/StatusIndicator.vue'
defineProps({project:Object,compact:Boolean})
</script>
<template>
  <article class="project-card" :class="{compact}">
    <RouterLink :to="`/projects/${project.slug}`" class="project-image-link" :aria-label="`View ${project.name} details`"><img :src="project.image" :alt="`${project.name} project cover`" loading="lazy"><span class="image-open"><i class="bi bi-arrow-up-right"></i></span></RouterLink>
    <div class="project-card-body">
      <div class="project-meta"><span class="mono">{{ project.category }}</span><StatusIndicator :status="project.status" /></div>
      <h3><RouterLink :to="`/projects/${project.slug}`">{{ project.name }}</RouterLink></h3>
      <p>{{ project.summary }}</p>
      <div class="tag-row"><span v-for="tech in project.technologies.slice(0,4)" :key="tech" class="tech-tag">{{ tech }}</span></div>
      <RouterLink :to="`/projects/${project.slug}`" class="text-link">Explore project <i class="bi bi-arrow-up-right"></i></RouterLink>
    </div>
  </article>
</template>