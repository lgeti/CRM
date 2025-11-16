<template>
  <v-list>
    <v-list-item v-for="task in tasks" :key="task.id" @click="open(task)">
      <v-list-item-content>
        <v-list-item-title>{{ task.title }}</v-list-item-title>
        <v-list-item-subtitle v-if="task.notes">{{ task.notes }}</v-list-item-subtitle>
      </v-list-item-content>
      <v-list-item-action>
        <v-btn icon @click.stop="start(task)">Start</v-btn>
      </v-list-item-action>
    </v-list-item>
  </v-list>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useTaskStore } from '../stores/useTaskStore'
import { useTimeStore } from '../stores/useTimeStore'

export default defineComponent({
  name: 'TaskList',
  setup() {
    const taskStore = useTaskStore()
    const timeStore = useTimeStore()

    function open(task: any) {
      // placeholder: navigate to task detail
      console.log('open', task.id)
    }

    function start(task: any) {
      timeStore.startNew({ taskId: task.id, note: `Working on ${task.title}` })
    }

    return { tasks: taskStore.tasks, open, start }
  }
})
</script>
