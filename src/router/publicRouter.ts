import type { RouteRecordRaw } from 'vue-router'

const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'landing',
    component: () => import('@/views/landing/index.vue'),
    meta: {}
  },
  {
    path: '/resources',
    name: 'resources',
    component: () => import('@/views/landing/index.vue')
  },
  {
    path: '/become-tutor',
    name: 'become-tutor',
    component: () => import('@/views/landing/index.vue')
  },
  {
    path: '/error',
    name: 'error',
    component: () => import('@/views/landing/index.vue')
  }
]

export default publicRoutes
