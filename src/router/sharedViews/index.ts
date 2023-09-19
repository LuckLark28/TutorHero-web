import type { RouteRecordRaw } from 'vue-router'
import accountRoutes from './account'
import serviceRoutes from './serviceGoods'
import orderRoutes from './order'
import chatRoomRoutes from './chatroom'
import walletRoutes from './wallet'

/**
 * tutor 和 customer 公用的一些页面，都需要登录鉴权
 */
const sharedRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'landing',
    redirect: () => {
      const userInfoCache = localStorage.getItem('userInfo')
      if (userInfoCache) {
        const userInfo = JSON.parse(userInfoCache)
        if (userInfo.isTutor) {
          return '/tutor/dashboard'
        }
      }
      return '/v2/dashboard'
    },
    meta: {
      needAuth: false
    }
  },
  ...accountRoutes,
  ...serviceRoutes,
  ...orderRoutes,
  ...chatRoomRoutes,
  ...walletRoutes,
  {
    path: '/about-us',
    name: 'about-us',
    component: () => import('@/views/customerViews/landing/about-us.vue'),
    meta: {
      needAuth: false
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: {
      needAuth: false
    }
  },
  {
    path: '/404',
    component: () => import('@/views/sharedViews/404.vue')
  }
]

export default sharedRoutes
