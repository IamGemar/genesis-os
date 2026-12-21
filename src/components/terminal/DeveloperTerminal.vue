<script setup>
import { nextTick, ref, watch } from 'vue'
import { runCommand } from '../../composables/useTerminal'
const props = defineProps({open:Boolean})
const emit = defineEmits(['close'])
const command = ref('')
const input = ref(null)
const history = ref([{cmd:'welcome',output:'GEMAR OS terminal ready. This is a safe portfolio command interface.\nType "help" to view available commands.'}])
watch(() => props.open, async v => { if(v){await nextTick();input.value?.focus()} })
function execute() {
  const cmd = command.value.trim(); if(!cmd)return
  const result = runCommand(cmd)
  if(result.clear) history.value = []
  else history.value.push({cmd,output:result.output})
  command.value = ''; nextTick(() => { const el=document.querySelector('.terminal-history'); if(el)el.scrollTop=el.scrollHeight })
}
</script>
<template>
  <Teleport to="body"><Transition name="modal"><div v-if="open" class="dialog-backdrop terminal-backdrop" @mousedown.self="emit('close')">
    <section class="terminal-window" role="dialog" aria-modal="true" aria-label="Developer terminal">
      <header class="terminal-head"><span><i class="bi bi-terminal"></i> gemar-terminal</span><button class="icon-button" @click="emit('close')" aria-label="Close terminal"><i class="bi bi-x-lg"></i></button></header>
      <div class="terminal-history">
        <div v-for="(entry,i) in history" :key="i" class="terminal-entry"><div class="terminal-command"><span>visitor@genesis:~$</span> {{ entry.cmd }}</div><pre>{{ entry.output }}</pre></div>
      </div>
      <form class="terminal-form" @submit.prevent="execute"><label for="terminal-command">visitor@genesis:~$</label><input id="terminal-command" ref="input" v-model="command" autocomplete="off" spellcheck="false" placeholder="Type a command..." /></form>
      <div class="terminal-foot mono">SAFE MODE · ALLOWLISTED COMMANDS ONLY · ESC TO CLOSE</div>
    </section>
  </div></Transition></Teleport>
</template>