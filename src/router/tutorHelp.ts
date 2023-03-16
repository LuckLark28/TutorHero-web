import type { RouteRecordRaw } from 'vue-router'

const tutorHlepRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help',
    name: 'tutor-help',
    component: () => import('@/views/tutorHelp/index.vue')
  },
  {
    path: '/tutor-help/1to1',
    name: '1to1-tutorial',
    component: () => import('@/views/tutorHelp/1to1.vue')
  },
  {
    path: '/tutor-help/1to1/',
    name: '1to1-tutorial',
    component: () => import('@/views/tutorHelp/1to1.vue')
  }
]

export default tutorHlepRoutes
