import type { RouteRecordRaw } from 'vue-router'
import oneToOneRoutes from './oneToOne'
import homeworkHelpRoutes from './homeworkHelp'
import becomeTutorRoutes from './becomeTutor'

const tutorHelpRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help',
    name: 'tutor-help',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '作业/学业帮忙',
      needAuth: true
    }
  },
  {
    path: '/service-detail',
    name: 'service-detail',
    component: () => import('@/views/customerViews/serviceDetail/index.vue'),
    meta: {
      title: '作业/学业帮忙',
      needAuth: true
    }
  },
  ...becomeTutorRoutes,
  ...oneToOneRoutes,
  ...homeworkHelpRoutes
]

export default tutorHelpRoutes
