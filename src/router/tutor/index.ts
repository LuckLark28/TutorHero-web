import type { RouteRecordRaw } from 'vue-router'

const tutorRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor/dashboard',
    name: 'tutor',
    component: () => import('@/views/tutorViews/dashboard/index.vue'),
    meta: {
      title: 'Tutor Dashboard'
    }
  },
  {
    path: '/service-detail',
    name: 'service-detail',
    component: () => import('@/views/customerViews/serviceDetail/index.vue'),
    meta: {
      title: '作业/学业帮忙'
    }
  },
]

export default tutorRoutes
