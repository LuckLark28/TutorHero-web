import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import publicRoutes from './publicRouter'
import tutorHelpRoutes from './customer'
import tutorRoutes from './tutor'
import commonRoutes from './common'
import { useStore } from 'vuex'

const routes: RouteRecordRaw[] = [
  ...tutorHelpRoutes,
  ...publicRoutes,
  ...tutorRoutes,
  ...commonRoutes,
  {
    path: '/home',
    name: 'home',
    component: () => import('@/views/customerViews/home/home.vue')
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (About.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import('@/views/customerViews/login/index.vue')
  },
  {
    path: '/chatroom',
    name: 'chatroom',
    // TODO-page 聊天室, 注意请求参数会带有哪一个聊天对象的userUuid
    component: () => import('@/views/customerViews/login/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
