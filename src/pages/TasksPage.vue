<template>
  <div class="page-container">
    <h2>Tasks</h2>

    <v-card class="pa-4" elevation="1">
      <v-text-field v-model="title" label="Job name" />
      <v-text-field v-model="date" label="Date (YYYY-MM-DD)" />
      <v-textarea v-model="note" label="Note" rows="2" />
      <v-select v-model="priority" :items="priorities" label="Priority" />
      <v-text-field v-model="assigned" label="Assigned workers (comma separated)" />
      <v-btn color="primary" @click="add">Add Task</v-btn>
    </v-card>

    <div style="margin-top:16px">
      <TaskList />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import TaskList from '../components/TaskList.vue'
import { useTaskStore } from '../stores/useTaskStore'

export default defineComponent({
  name: 'TasksPage',
  components: { TaskList },
  setup() {
    const store = useTaskStore()
    const title = ref('')
    const date = ref('')
    const note = ref('')
    const priority = ref('Normal')
    const assigned = ref('')
    const priorities = ['Low', 'Normal', 'High']

    function add() {
      if (!title.value) return
      const task = {
        id: `t_${Date.now()}`,
        title: title.value,
        date: date.value || new Date().toISOString().slice(0,10),
        notes: note.value,
        priority: priority.value,
        assignedWorkers: assigned.value.split(',').map(s => s.trim()).filter(Boolean)
      }
      store.addTask(task)
      title.value = ''
      date.value = ''
      note.value = ''
      assigned.value = ''
      priority.value = 'Normal'
    }

    return { title, date, note, priority, assigned, priorities, add }
  }
})
</script>
