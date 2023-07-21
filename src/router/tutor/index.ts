import type { RouteRecordRaw } from 'vue-router'

const tutorRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor/dashboard',
    name: 'tutor',
    component: () => import('@/views/tutorViews/dashboard/index.vue'),
    meta: {
      title: 'Tutor Dashboard',
      needAuth: true,
      isTutor: true
    }
  },
  {
    path: '/tutor/service-goods',
    name: 'tutor-service-goods',
    component: () => import('@/views/tutorViews/serviceGoods/index.vue'),
    meta: {
      title: 'Service Goods',
      needAuth: true,
      isTutor: true
    }
  },
  {
    path: '/tutor/publish-service',
    name: 'tutor-publish-service',
    component: () => import('@/views/tutorViews/publishService/index.vue'),
    meta: {
      title: '发布服务',
      needAuth: true,
      isTutor: true
    }
  },
  {
    path: '/tutor/offer-manage',
    name: 'tutor-offer-manage',
    component: () => import('@/views/tutorViews/customOfferManage/index.vue'),
    meta: {
      title: '竞价管理',
      needAuth: true,
      isTutor: true
    }
  },
  {
    path: '/tutor/global-demand',
    name: 'tutor-global-demand',
    component: () => import('@/views/tutorViews/publicDemandDomain/index.vue'),
    meta: {
      title: '竞价管理',
      needAuth: true,
      isTutor: true
    }
  },
  {
    path: '/tutor/cases',
    name: 'tutor-cases',
    component: () => import('@/views/tutorViews/cases/index.vue'),
    meta: {
      title: '案例库',
      needAuth: true,
      isTutor: true
    }
  }
]

export default tutorRoutes
