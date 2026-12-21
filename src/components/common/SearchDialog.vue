<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getSearchItems } from '../../composables/useSearch'
const props = defineProps({open:Boolean})
const emit = defineEmits(['close'])
const router = useRouter()
const query = ref('')
const selected = ref(0)
const input = ref(null)
const items = getSearchItems()
const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return (q ? items.filter(x => `${x.title} ${x.type} ${x.description}`.toLowerCase().includes(q)) : items.slice(0,8)).slice(0,12)
})
watch(() => props.open, async value => { if(value){query.value='';selected.value=0;await nextTick();input.value?.focus()} })
watch(results, () => selected.value = 0)
function move(delta) { if(results.value.length) selected.value = (selected.value + delta + results.value.length) % results.value.length }
function choose(item=results.value[selected.value]) { if(!item)return; router.push(item.to); emit('close') }
function keydown(e) { if(e.key==='ArrowDown'){e.preventDefault();move(1)} else if(e.key==='ArrowUp'){e.preventDefault();move(-1)} else if(e.key==='Enter')choose(); else if(e.key==='Escape')emit('close') }
</script>
<template>
  <Teleport to="body"><Transition name="modal"><div v-if="open" class="dialog-backdrop" @mousedown.self="emit('close')">
    <section class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <h2 id="search-title" class="visually-hidden">Universal search</h2>
      <div class="search-input-wrap"><i class="bi bi-search"></i><input ref="input" v-model="query" @keydown="keydown" placeholder="Search applications, projects, skills..." aria-label="Search portfolio"><kbd>ESC</kbd></div>
      <div class="search-results-label mono">{{ query ? 'SEARCH RESULTS' : 'QUICK ACCESS' }}</div>
      <div v-if="results.length" class="search-results" role="listbox">
        <button v-for="(item,index) in results" :key="item.type+item.title" type="button" class="search-result" :class="{selected:index===selected}" @mouseenter="selected=index" @click="choose(item)" role="option" :aria-selected="index===selected">
          <span class="result-icon"><i :class="item.type==='Project'?'bi bi-file-earmark-code':item.type==='Skill'?'bi bi-code-slash':item.type==='Service'?'bi bi-grid':'bi bi-app'"></i></span>
          <span class="result-copy"><strong>{{ item.title }}</strong><small>{{ item.description }}</small></span><span class="result-type">{{ item.type }}</span><i class="bi bi-arrow-return-left result-enter"></i>
        </button>
      </div>
      <div v-else class="search-empty">No matching items. Try another keyword.</div>
      <div class="search-hints mono"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Open</span><span><kbd>ESC</kbd> Close</span></div>
    </section>
  </div></Transition></Teleport>
</template>