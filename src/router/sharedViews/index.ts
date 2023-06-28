import type { RouteRecordRaw } from 'vue-router'
import accountRoutes from './account'
import serviceRoutes from './serviceGoods'
import orderRoutes from './order'
import chatRoomRoutes from './chatroom'
import walletRoutes from './wallet'
import commonRoutes from './common'

/**
 * tutor 和 customer 公用的一些页面，都需要登录鉴权
 */
const sharedRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'landing',
    redirect: '/home',
    meta: {
      needAuth: false
    }
  },
  ...accountRoutes,
  ...serviceRoutes,
  ...orderRoutes,
  ...chatRoomRoutes,
  ...walletRoutes,
  ...commonRoutes,
  {
    path: '/error',
    name: 'error',
    component: () => import('@/views/customerViews/landing/index.vue'),
    meta: {
      needAuth: false
    }
  },
  {
    path: '/about-us',
    name: 'about-us',
    component: () => import('@/views/customerViews/landing/about-us.vue'),
    meta: {
      needAuth: false
    }
  }
]

export default sharedRoutes
