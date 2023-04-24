import type { RouteRecordRaw } from 'vue-router'

const becomeTutorRoutes: RouteRecordRaw[] = [
  {
    path: '/become-tutor-breakdown',
    name: 'become-tutor-breakdown',
    component: () => import('@/views/customerViews/becomeTutor/breakdown.vue')
  },
  {
    path: '/become-tutor-progress',
    name: 'become-tutor-progress',
    component: () => import('@/views/customerViews/becomeTutor/index.vue')
  }
]

export default becomeTutorRoutes
