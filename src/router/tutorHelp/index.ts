import type { RouteRecordRaw } from 'vue-router'

const tutorHlepRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help',
    name: 'tutor-help',
    component: () => import('@/views/tutorHelp/index.vue')
  }
]

export default tutorHlepRoutes
