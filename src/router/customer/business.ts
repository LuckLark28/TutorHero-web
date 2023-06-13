import type { RouteRecordRaw } from 'vue-router'

const applicationRoutes: RouteRecordRaw[] = [
  /**
   * 留学申请页面的路由
   */
  {
    path: '/application',
    name: 'application',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '留学申请',
      subTitle: '申请过的学长姐带你避坑！',
      businessType: 1,
      needAuth: false,
    }
  },
  {
    path: '/application/:courseCategoryId',
    name: 'application-courseCategory',
    component: () => import('@/views/customerViews/tutorHelp/business.vue'),
    meta: {
      title: '留学申请',
      businessType: 1,
      needAuth: false,
    }
  },
  /**
   * 作业辅导页面的路由
   */
  {
    path: '/homework',
    name: 'homework',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '作业辅导',
      subTitle: '最快 30 分钟获得解答过程, 附带思路讲解和答疑。',
      businessType: 2,
      needAuth: false
    }
  },
  {
    path: '/homework/:courseCategoryId',
    name: 'homework-courseCategory',
    component: () => import('@/views/customerViews/tutorHelp/business.vue'),
    meta: {
      title: '作业辅导',
      businessType: 2,
      needAuth: false
    }
  },
  /**
   * 课程辅导页面的路由
   */
  {
    path: '/tutorial',
    name: 'tutorial',
    component: () => import('@/views/customerViews/tutorHelp/index.vue'),
    meta: {
      title: '课程辅导',
      subTitle: '一对一的定制化课程辅导',
      businessType: 3,
      needAuth: false
    }
  },
  {
    path: '/tutorial/:courseCategoryId',
    name: 'tutorial-courseCategory',
    component: () => import('@/views/customerViews/tutorHelp/business.vue'),
    meta: {
      title: '课程辅导',
      businessType: 3,
      needAuth: false
    }
  }
]

export default applicationRoutes
