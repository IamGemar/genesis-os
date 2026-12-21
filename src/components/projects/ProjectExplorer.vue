<script setup>
import { computed, ref } from 'vue'
import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard.vue'
import EmptyState from '../common/EmptyState.vue'
const query = ref(''), category = ref('All categories'), technology = ref('All technologies'), status = ref('All statuses'), sort = ref('Featured'), mode = ref('grid')
const categories = computed(() => ['All categories', ...new Set(projects.map(p=>p.category))])
const technologies = computed(() => ['All technologies', ...new Set(projects.flatMap(p=>p.technologies))].sort())
const statuses = ['All statuses','In progress','Completed','Planning','On hold']
const filtered = computed(() => {
  let list = projects.filter(p => {
    const q = query.value.toLowerCase()
    return (!q || `${p.name} ${p.summary} ${p.technologies.join(' ')}`.toLowerCase().includes(q)) &&
      (category.value==='All categories'||p.category===category.value) &&
      (technology.value==='All technologies'||p.technologies.includes(technology.value)) &&
      (status.value==='All statuses'||p.status===status.value)
  })
  if(sort.value==='Name A–Z') list=[...list].sort((a,b)=>a.name.localeCompare(b.name))
  if(sort.value==='Name Z–A') list=[...list].sort((a,b)=>b.name.localeCompare(a.name))
  return list
})
function clear(){query.value='';category.value='All categories';technology.value='All technologies';status.value='All statuses';sort.value='Featured'}
</script>
<template>
  <section class="explorer">
    <div class="explorer-toolbar">
      <label class="filter-search"><i class="bi bi-search"></i><input v-model="query" placeholder="Find a project..." aria-label="Search projects"></label>
      <select v-model="category" aria-label="Filter by category"><option v-for="c in categories" :key="c">{{ c }}</option></select>
      <select v-model="technology" aria-label="Filter by technology"><option v-for="t in technologies" :key="t">{{ t }}</option></select>
      <select v-model="status" aria-label="Filter by status"><option v-for="s in statuses" :key="s">{{ s }}</option></select>
      <select v-model="sort" aria-label="Sort projects"><option>Featured</option><option>Name A–Z</option><option>Name Z–A</option></select>
      <div class="view-switch" aria-label="Project display mode"><button :class="{active:mode==='grid'}" @click="mode='grid'" aria-label="Grid view"><i class="bi bi-grid"></i></button><button :class="{active:mode==='list'}" @click="mode='list'" aria-label="List view"><i class="bi bi-list-ul"></i></button></div>
    </div>
    <div class="explorer-summary"><span>{{ filtered.length }} {{ filtered.length===1?'project':'projects' }} found</span><button class="clear-button" @click="clear">Clear filters <i class="bi bi-arrow-counterclockwise"></i></button></div>
    <div v-if="filtered.length" :class="mode==='grid'?'project-grid':'project-list'">
      <ProjectCard v-for="project in filtered" :key="project.slug" :project="project" :compact="mode==='list'" />
    </div>
    <EmptyState v-else title="No projects found" description="Try changing your search terms or clearing the active filters." />
  </section>
</template>