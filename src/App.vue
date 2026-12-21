<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterView } from 'vue-router'
import SystemShell from './components/system/SystemShell.vue'
import SearchDialog from './components/common/SearchDialog.vue'
import DeveloperTerminal from './components/terminal/DeveloperTerminal.vue'
const searchOpen = ref(false)
const terminalOpen = ref(false)
function onKeydown(event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); searchOpen.value = !searchOpen.value
  }
  if (event.key === 'Escape') { searchOpen.value = false; terminalOpen.value = false }
  if (event.altKey && event.key.toLowerCase() === 't') { event.preventDefault(); terminalOpen.value = !terminalOpen.value }
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>
<template>
  <SystemShell @open-search="searchOpen = true" @open-terminal="terminalOpen = true">
    <RouterView v-slot="{ Component }"><Transition name="view" mode="out-in"><component :is="Component" /></Transition></RouterView>
  </SystemShell>
  <SearchDialog :open="searchOpen" @close="searchOpen = false" />
  <DeveloperTerminal :open="terminalOpen" @close="terminalOpen = false" />
</template>