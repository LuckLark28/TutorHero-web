import type { RouteRecordRaw } from 'vue-router'

const becomeTutorRoutes: RouteRecordRaw[] = [
  {
    path: '/become-tutor-progress',
    name: 'become-tutor-progress',
    component: () => import('@/views/customerViews/becomeTutor/index.vue'),
  }
]

export default becomeTutorRoutes
