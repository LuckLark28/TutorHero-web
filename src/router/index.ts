import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import tutorHelpRoutes from './customer'
import tutorRoutes from './tutor'
import commonRoutes from './common'
import chatRoomRoutes from './common/chatroom'

const routes: RouteRecordRaw[] = [
  ...commonRoutes,
  ...tutorHelpRoutes,
  ...tutorRoutes,
  ...chatRoomRoutes,
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/customerViews/home/home.vue'),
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
