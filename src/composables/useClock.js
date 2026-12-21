import { onMounted, onUnmounted, ref } from 'vue'
export function useClock() {
  const now = ref(new Date())
  let timer
  onMounted(() => { timer = window.setInterval(() => { now.value = new Date() }, 1000) })
  onUnmounted(() => window.clearInterval(timer))
  return { now }
}