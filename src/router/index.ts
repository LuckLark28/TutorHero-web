import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import tutorHelpRoutes from './customer'
import tutorRoutes from './tutor'
import commonRoutes from './sharedViews'

const routes: RouteRecordRaw[] = [
  ...commonRoutes,
  ...tutorHelpRoutes,
  ...tutorRoutes,
  {
    path: '/home',
    name: 'home',
    // component: () => import('@/views/customerViews/home/home.vue'),
    redirect: '/v2/dashboard',
    meta: {
      title: '首页',
      needAuth: false
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
