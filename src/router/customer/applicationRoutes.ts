import type { RouteRecordRaw } from 'vue-router'

const applicationRoutes: RouteRecordRaw[] = [
  {
    path: '/application',
    name: 'application',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '留学申请',
      subTitle: '申请过的学长姐带你避坑！',
      needAuth: true
    }
  },
  {
    path: '/application/:courseCategoryId',
    name: 'application-courseCategory',
    component: () => import('@/views/customerViews/tutorHelp/business.vue'),
    meta: {
      title: '留学申请',
      needAuth: true
    }
  }
]

export default applicationRoutes
