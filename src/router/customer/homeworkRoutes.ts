import type { RouteRecordRaw } from 'vue-router'

const homeworkRoutes: RouteRecordRaw[] = [
  {
    path: '/homework',
    name: 'homework',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '作业辅导',
      subTitle: '最快 30 分钟获得解答过程, 附带思路讲解和答疑。',
      needAuth: true
    }
  },
  {
    path: '/homework/:courseCategoryId',
    name: 'homework-courseCategory',
    component: () => import('@/views/customerViews/tutorHelp/business.vue'),
    meta: {
      title: '作业辅导',
      needAuth: true
    }
  }
]

export default homeworkRoutes
