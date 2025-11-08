import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Reports from '../views/Reports.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/reports', component: Reports }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
