<template>
  <div class="timer-root">
    <div class="elapsed" aria-live="polite">{{ formattedElapsed }}</div>
      <v-btn color="primary" large @click="toggle">
        {{ running ? 'Stop' : 'Start' }}
      </v-btn>
      <div class="controls">
        <v-switch v-model="isBillable" label="Billable" />
        <v-text-field v-model="note" label="Note" placeholder="Short note..." />
      </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, watch, onBeforeUnmount } from 'vue'
import { useTimeStore } from '../stores/useTimeStore'

export default defineComponent({
  name: 'TimerComponent',
  setup() {
    const store = useTimeStore()
    const note = ref('')
    const isBillable = ref(false)

    const running = computed(() => !!store.runningEntry)

    // reactive clock tick so formattedElapsed updates every second while timer is running
    const now = ref(Date.now())
    let tickHandle: number | null = null
    watch(running, (r) => {
      if (r) {
        // start ticking
        if (tickHandle == null) {
          tickHandle = window.setInterval(() => { now.value = Date.now() }, 1000)
        }
      } else {
        if (tickHandle != null) {
          clearInterval(tickHandle)
          tickHandle = null
        }
      }
    }, { immediate: true })

    const formattedElapsed = computed(() => {
      if (!store.runningEntry) return '00:00:00'
      const start = new Date(store.runningEntry.start).getTime()
      const diff = Math.max(0, now.value - start)
      const s = Math.floor(diff / 1000)
      const hh = String(Math.floor(s / 3600)).padStart(2, '0')
      const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
      const ss = String(s % 60).padStart(2, '0')
      return `${hh}:${mm}:${ss}`
    })

    function toggle() {
      if (store.runningEntry) {
        store.stopCurrent({ note: note.value, isBillable: isBillable.value })
      } else {
        store.startNew({ note: note.value, isBillable: isBillable.value })
      }
    }

    onBeforeUnmount(() => {
      if (tickHandle != null) clearInterval(tickHandle)
    })

    return { note, isBillable, running, formattedElapsed, toggle }
  }
})
</script>

<style scoped>
.timer-root { display:flex; flex-direction:column; gap:12px; align-items:center; padding:16px }
.elapsed { font-size:48px; font-weight:600 }
.controls { width:100%; display:flex; gap:12px; flex-direction:column }
</style>
