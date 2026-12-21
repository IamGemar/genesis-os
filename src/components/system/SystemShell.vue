<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SystemBar from './SystemBar.vue'
import AppDock from './AppDock.vue'
const emit = defineEmits(['open-search','open-terminal'])
const route = useRoute()
const pageName = computed(() => route.meta.title || 'Workspace')
</script>
<template>
  <div class="os-shell">
    <SystemBar :page-name="pageName" @open-search="emit('open-search')" @open-terminal="emit('open-terminal')" />
    <div class="os-body">
      <AppDock />
      <main id="main-content" class="workspace" tabindex="-1">
        <div class="workspace-topline"><span class="mono">WORKSPACE / {{ pageName.toUpperCase() }}</span><span class="workspace-path"><i class="bi bi-shield-check"></i> Personal portfolio environment</span></div>
        <slot />
        <footer class="workspace-footer"><span>GEMAR OS <span class="muted">/ Personal developer workspace</span></span><span class="mono">BUILT WITH VUE · VITE · JAVASCRIPT</span></footer>
      </main>
    </div>
  </div>
</template>