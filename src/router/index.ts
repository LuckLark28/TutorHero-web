import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import publicRoutes from './publicRouter'
import tutorHelpRoutes from './customer'
import tutorRoutes from './tutor'
import commonRoutes from './common'

const routes: RouteRecordRaw[] = [
  ...tutorHelpRoutes,
  ...publicRoutes,
  ...tutorRoutes,
  ...commonRoutes,
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/customerViews/home/home.vue'),
    meta: {
      title: '首页',
      needAuth: true
    }
  },
  {
    path: '/chatroom',
    name: 'chatroom',
    // TODO-page 聊天室, 注意请求参数会带有哪一个聊天对象的userUuid
    component: () => import('@/views/customerViews/login/index.vue'),
    meta: {
      title: '聊天室',
      needAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
