<template>
  <div class="page-container">
    <TaskList />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import TaskList from '../components/TaskList.vue'

export default defineComponent({
  name: 'TasksPage',
  components: { TaskList }
})
</script>
