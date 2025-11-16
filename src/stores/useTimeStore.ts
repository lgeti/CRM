import { defineStore } from 'pinia'
import { ref } from 'vue'
import { v4 as uuid } from 'uuid'

export const useTimeStore = defineStore('time', () => {
  const runningEntry = ref<any | null>(null)
  const entries = ref<any[]>([])

  function startNew(opts: { taskId?: string; note?: string; isBillable?: boolean } = {}) {
    const id = `e_${Date.now()}`
    const entry = {
      id,
      userId: 'u_1',
      taskId: opts.taskId || null,
      projectId: null,
      start: new Date().toISOString(),
      end: null,
      durationSeconds: null,
      description: opts.note || '',
      isBillable: !!opts.isBillable,
      createdAt: new Date().toISOString()
    }
    runningEntry.value = entry
    entries.value.unshift(entry)
    // TODO: persist to Firestore: write start event
    return entry
  }

  function stopCurrent(opts: { note?: string; isBillable?: boolean } = {}) {
    if (!runningEntry.value) return null
    const now = new Date().toISOString()
    const start = new Date(runningEntry.value.start).getTime()
    const durationSeconds = Math.max(0, Math.round((new Date(now).getTime() - start) / 1000))
    runningEntry.value.end = now
    runningEntry.value.durationSeconds = durationSeconds
    runningEntry.value.description = opts.note || runningEntry.value.description
    runningEntry.value.isBillable = typeof opts.isBillable === 'boolean' ? opts.isBillable : runningEntry.value.isBillable

    // Update entries array (already points to object in array)
    const finished = runningEntry.value
    runningEntry.value = null
    // TODO: persist stop event to Firestore or call finalize Cloud Function
    return finished
  }

  return { runningEntry, entries, startNew, stopCurrent }
})
