import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<any[]>([
    { id: 't_1', title: 'Landing page hero section', notes: 'Use marketing copy', projectId: 'p_1' },
    { id: 't_2', title: 'Add CSV export', notes: 'Timezone conversion issue', projectId: 'p_2' }
  ])

  function addTask(task: any) { tasks.value.unshift(task) }
  function updateTask(id: string, patch: any) {
    const idx = tasks.value.findIndex(t => t.id === id)
    if (idx >= 0) tasks.value[idx] = { ...tasks.value[idx], ...patch }
  }
  function removeTask(id: string) { tasks.value = tasks.value.filter(t => t.id !== id) }

  return { tasks, addTask, updateTask, removeTask }
})
