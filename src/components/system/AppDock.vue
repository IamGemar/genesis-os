<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const apps = [
  {label:'Home',to:'/',icon:'bi-house-door'},
  {label:'About',to:'/about',icon:'bi-person'},
  {label:'Projects',to:'/projects',icon:'bi-folder2-open'},
  {label:'Skills',to:'/skills',icon:'bi-code-slash'},
  {label:'Services',to:'/services',icon:'bi-grid'},
  {label:'Contact',to:'/contact',icon:'bi-envelope'}
]
function active(to) { return to === '/' ? route.path === '/' : route.path === to || (to === '/projects' && route.path.startsWith('/projects/')) }
</script>
<template>
  <nav class="app-dock" aria-label="Main applications">
    <div class="dock-caption mono">APPS</div>
    <RouterLink v-for="app in apps" :key="app.to" :to="app.to" class="dock-item" :class="{active:active(app.to)}" :aria-current="active(app.to) ? 'page' : undefined">
      <span class="dock-icon"><i :class="`bi ${app.icon}`"></i></span><span class="dock-label">{{ app.label }}</span><span v-if="active(app.to)" class="dock-active"></span>
    </RouterLink>
    <div class="dock-bottom"><span class="dock-version mono">v1.0</span><span class="dock-status" title="System ready"></span></div>
  </nav>
</template>