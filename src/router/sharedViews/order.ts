import type { RouteRecordRaw } from 'vue-router'

const orderRoutes: RouteRecordRaw[] = [
  {
    path: '/orders',
    name: 'orders',
    component: () => import('@/views/sharedViews/orderManage/index.vue'),
    meta: {
      title: '订单管理',
      needAuth: true
    }
  },
  {
    path: '/tutor/orders',
    name: 'tutor::orders',
    component: () => import('@/views/sharedViews/orderManage/index.vue'),
    meta: {
      title: '订单管理',
      needAuth: true,
      isTutor: true
    }
  },
  {
    path: '/order-detail/:id',
    name: 'order::detail',
    component: () => import('@/views/sharedViews/orderDetail/index.vue'),
    meta: {
      title: '订单详情',
      needAuth: true,
      isTutor: true
    }
  }
]

export default orderRoutes
