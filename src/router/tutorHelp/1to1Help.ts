import type { RouteRecordRaw } from 'vue-router'

const tutorHlepRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help/1to1',
    name: '1to1-tutorial',
    component: () => import('@/views/tutorHelp/1to1.vue')
  },
  {
    path: '/tutor-help/1to1/business',
    name: '1to1-business',
    component: () => import('@/views/tutorHelp/1to1.vue')
  },
  {
    path: '/tutor-help/1to1/science',
    name: '1to1-science',
    component: () => import('@/views/tutorHelp/1to1.vue')
  },
  {
    path: '/tutor-help/1to1/art',
    name: '1to1-art',
    component: () => import('@/views/tutorHelp/1to1.vue')
  },
  {
    path: '/tutor-help/1to1/programming',
    name: '1to1-programming',
    component: () => import('@/views/tutorHelp/1to1.vue')
  }
]

export default tutorHlepRoutes
