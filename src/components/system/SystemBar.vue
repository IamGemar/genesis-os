<script setup>
import { computed } from 'vue'
import { useClock } from '../../composables/useClock'
import { profile } from '../../data/profile'
defineProps({ pageName: String })
const emit = defineEmits(['open-search','open-terminal'])
const { now } = useClock()
const dateTime = computed(() => new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(now.value))
</script>
<template>
  <header class="system-bar">
    <RouterLink to="/" class="brand-lockup" aria-label="Genesis OS home"><span class="brand-mark">G</span><span><strong>GEMAR</strong><small>PERSONAL OS</small></span></RouterLink>
    <div class="system-current"><span class="system-dot"></span><span>{{ pageName }}</span></div>
    <div class="system-actions">
      <span class="availability"><i class="bi bi-circle-fill"></i>{{ profile.availability }}</span>
      <button class="icon-button search-trigger" type="button" @click="emit('open-search')" aria-label="Open universal search"><i class="bi bi-search"></i><kbd>⌘ K</kbd></button>
      <button class="icon-button terminal-trigger" type="button" @click="emit('open-terminal')" aria-label="Open developer terminal"><i class="bi bi-terminal"></i></button>
      <span class="system-clock mono">{{ dateTime }}</span>
      <RouterLink class="system-contact" to="/contact">Let's talk <i class="bi bi-arrow-up-right"></i></RouterLink>
    </div>
  </header>
</template>