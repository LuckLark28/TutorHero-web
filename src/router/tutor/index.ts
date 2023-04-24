import type { RouteRecordRaw } from 'vue-router'

const tutorRoutes: RouteRecordRaw[] = [
  {
    path: '/tutor/dashboard',
    name: 'tutor',
    component: () => import('@/views/tutorViews/dashboard/index.vue'),
    meta: {
      title: 'Tutor Dashboard',
      needAuth: true
    }
  },
  {
    path: '/tutor/service-goods',
    name: 'tutor-service-goods',
    component: () => import('@/views/tutorViews/serviceGoods/index.vue'),
    meta: {
      title: 'Service Goods',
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
  {
    path: '/tutor/tutor-rank',
    name: 'tutor-tutor-rank',
    // TODO-page /tutor/tutor-rank 页面
    component: () => import('@/views/customerViews/serviceDetail/index.vue'),
    meta: {
      title: 'Tutor 等级',
      needAuth: true
    }
  },
  {
    path: '/tutor/publish-service',
    name: 'tutor-publish-service',
    component: () => import('@/views/tutorViews/publishService/index.vue'),
    meta: {
      title: '发布服务',
      needAuth: true
    }
  }
]

export default tutorRoutes
