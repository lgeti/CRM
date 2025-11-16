import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import TimerPage from './pages/TimerPage.vue'
import TasksPage from './pages/TasksPage.vue'
import TimesheetsPage from './pages/TimesheetsPage.vue'

// Vuetify (explicit components/directives)
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
  defaults: {
    VBtn: { variant: 'contained' }
  }
})

const pinia = createPinia()

const routes = [
  { path: '/', redirect: '/timer' },
  { path: '/timer', component: TimerPage },
  { path: '/tasks', component: TasksPage },
  { path: '/timesheets', component: TimesheetsPage }
]

const router = createRouter({ history: createWebHistory(), routes })

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(vuetify)
app.mount('#app')
