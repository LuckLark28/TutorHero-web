import type { RouteRecordRaw } from 'vue-router'

const oneToOneRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help/one-to-one',
    name: 'course-tutorial',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '课程一对一',
      subTitle:
        '一对一的定制化课程辅导, tutor 会根据同学的具体课程内容和学习情况, 针对性地备课上课。',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/one-to-one/business',
    name: 'course-tutorial-business',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '商科(Business)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/one-to-one/science',
    name: 'course-tutorial-science',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '理工科(Science & Engieering)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/one-to-one/art',
    name: 'course-tutorial-art',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '艺术(Art)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/one-to-one/programming',
    name: 'course-tutorial-programming',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '计算机(Computer Science)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/one-to-one/humanities',
    name: 'course-tutorial-humanities',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '社科(Humanties)',
      needAuth: true
    }
  }
]

export default oneToOneRoutes
