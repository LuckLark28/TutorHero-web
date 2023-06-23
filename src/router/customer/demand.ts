import type { RouteRecordRaw } from 'vue-router'

const demandRoutes: RouteRecordRaw[] = [
  {
    path: '/demands',
    name: 'demand',
    component: () => import('@/views/customerViews/demandManage/index.vue'),
    meta: {
      needAuth: true
    }
  },
  {
    path: '/demands/:id',
    name: 'demandDetail',
    component: () => import('@/views/sharedViews/demand/demandDetail/index.vue'),
    meta: {
      needAuth: true
    }
  }
]

export default demandRoutes
