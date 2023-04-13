import type { RouteRecordRaw } from 'vue-router'

const homeworkHelpRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor-help/homework-help',
    name: 'homework-help',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '作业帮忙',
      subTitle: '专业 tutor 辅助作业完成, 最快 30 分钟获得作业的解答过程, 附带思路讲解和答疑。'
    }
  },
  {
    path: '/tutor-help/homework-help/business',
    name: 'homework-help-business',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '商科(Business)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/homework-help/science',
    name: 'homework-help-science',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '理工科(Science & Engieering)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/homework-help/art',
    name: 'homework-help-art',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '艺术(Art)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/homework-help/programming',
    name: 'homework-help-programming',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '计算机(Computer Science)',
      needAuth: true
    }
  },
  {
    path: '/tutor-help/homework-help/humanities',
    name: 'homework-help-humanities',
    component: () => import('@/views/customerViews/tutorHelp/oneToOne.vue'),
    meta: {
      title: '社科(Humanties)',
      needAuth: true
    }
  }
]

export default homeworkHelpRoutes
