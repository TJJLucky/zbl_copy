import { createRouter, createWebHistory } from 'vue-router'
import OfficialHome from '../views/OfficialHome.vue'
const routes = [
  {
    path: '/',
    redirect: '/officialHome'
  },
  {
    path: '/officialHome',
    name: 'home',
    component: OfficialHome,
  },
]


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes
})

export default router
