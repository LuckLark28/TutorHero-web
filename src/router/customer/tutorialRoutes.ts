import type { RouteRecordRaw } from 'vue-router'

const tutorialRoutes: RouteRecordRaw[] = [
  {
    path: '/tutorial',
    name: 'tutorial',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '课程辅导',
      subTitle: '一对一的定制化课程辅导',
      needAuth: true
    }
  },
  {
    path: '/tutorial/:courseCategoryId',
    name: 'tutorial-courseCategory',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '课程辅导',
      needAuth: true
    }
  }
]

export default tutorialRoutes
