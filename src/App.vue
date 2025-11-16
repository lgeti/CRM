<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
    <v-bottom-navigation app>
      <v-btn to="/tasks" icon>
        <span>Tasks</span>
      </v-btn>
      <v-btn to="/timer" icon>
        <span>Timer</span>
      </v-btn>
      <v-btn to="/timesheets" icon>
        <span>Timesheets</span>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'App' })
</script>
