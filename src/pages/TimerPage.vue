<template>
  <div class="page-container">
    <TimerComponent />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import TimerComponent from '../components/Timer.vue'

export default defineComponent({
  name: 'TimerPage',
  components: { TimerComponent }
})
</script>
