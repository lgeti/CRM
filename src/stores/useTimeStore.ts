import { defineStore } from 'pinia'
import { ref } from 'vue'
import { writeStartEntry, writeStopEntry } from '../services/firestoreClient'

export const useTimeStore = defineStore('time', () => {
  const runningEntry = ref<any | null>(null)
  const entries = ref<any[]>([])

  async function startNew(opts: { taskId?: string; note?: string; isBillable?: boolean } = {}) {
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
      // createdAt will be set server-side when written to Firestore if available
      createdAt: new Date().toISOString()
    }
    runningEntry.value = entry
    entries.value.unshift(entry)

    // one-shot write to Firestore (start event)
    try {
      await writeStartEntry(entry)
    } catch (err) {
      console.error('Failed to write start entry', err)
    }

    return entry
  }

  async function stopCurrent(opts: { note?: string; isBillable?: boolean } = {}) {
    if (!runningEntry.value) return null
    const nowIso = new Date().toISOString()
    const startMs = new Date(runningEntry.value.start).getTime()
    const durationSeconds = Math.max(0, Math.round((new Date(nowIso).getTime() - startMs) / 1000))

    runningEntry.value.end = nowIso
    runningEntry.value.durationSeconds = durationSeconds
    runningEntry.value.description = opts.note || runningEntry.value.description
    runningEntry.value.isBillable = typeof opts.isBillable === 'boolean' ? opts.isBillable : runningEntry.value.isBillable

    const finished = runningEntry.value
    runningEntry.value = null

    // one-shot update to Firestore (stop/finalize)
    try {
      await writeStopEntry(finished.id, { end: finished.end, durationSeconds: finished.durationSeconds, description: finished.description, isBillable: finished.isBillable })
    } catch (err) {
      console.error('Failed to write stop entry', err)
    }

    return finished
  }

  return { runningEntry, entries, startNew, stopCurrent }
})
