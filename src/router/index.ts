import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import publicRoutes from './publicRouter'
import tutorHelpRoutes from './customer'
import tutorRoutes from './tutor'
import commonRoutes from './common'
import chatRoomRoutes from './common/chatroom'

const routes: RouteRecordRaw[] = [
  ...tutorHelpRoutes,
  ...publicRoutes,
  ...tutorRoutes,
  ...commonRoutes,
  ...chatRoomRoutes,
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/customerViews/home/home.vue'),
    meta: {
      title: '首页',
      needAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
