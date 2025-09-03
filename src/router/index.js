import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage // Pastikan jalur komponen ini benar
    }
  ]
})

export default router