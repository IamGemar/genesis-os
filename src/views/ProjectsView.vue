<script setup>
import SectionHeader from '../components/common/SectionHeader.vue'
import ProjectExplorer from '../components/projects/ProjectExplorer.vue'
</script>

<template>
  <div class="page-content">
    <SectionHeader
      eyebrow="FILE SYSTEM / 03"
      title="Project explorer."
      description="A collection of applications, experiments, and software built around practical problems."
    />

    <ProjectExplorer />
  </div>
</template>