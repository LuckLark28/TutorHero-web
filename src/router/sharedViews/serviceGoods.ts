import type { RouteRecordRaw } from 'vue-router'

const serviceRoutes: RouteRecordRaw[] = [
  {
    path: '/service/:id',
    name: 'service',
    component: () => import('@/views/sharedViews/serviceDetail/index.vue'),
    meta: {
      title: '服务详情',
      needAuth: false
    }
  }
]

export default serviceRoutes
