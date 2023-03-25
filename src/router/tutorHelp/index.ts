import type { RouteRecordRaw } from 'vue-router'
import oneToOneRoutes from './oneToOne'
import homeworkHelpRoutes from './homeworkHelp'

const tutorHelpRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help',
    name: 'tutor-help',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '作业/学业帮忙'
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
  ...oneToOneRoutes,
  ...homeworkHelpRoutes,
]

export default tutorHelpRoutes
