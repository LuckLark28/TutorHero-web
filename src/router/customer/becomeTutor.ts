import type { RouteRecordRaw } from 'vue-router'

const becomeTutorRoutes: RouteRecordRaw[] = [
  {
    path: '/become-tutor-breakdown',
    name: 'become-tutor-breakdown',
    component: () => import('@/views/customerViews/becomeTutor/breakdown.vue'),
    meta: {
      title: '成为tutor',
      needAuth: true
    }
  },
  {
    path: '/become-tutor-progress',
    name: 'become-tutor-progress',
    component: () => import('@/views/customerViews/becomeTutor/index.vue'),
    meta: {
      title: '成为tutor'
      // needAuth: true
    }
  }
]

export default becomeTutorRoutes
