import type { RouteRecordRaw } from 'vue-router'
import becomeTutorRoutes from './becomeTutor'
import businessRoutes from './business'
import demandRoutes from './demand'

const tutorHelpRoutes: RouteRecordRaw[] = [
  ...becomeTutorRoutes,
  ...businessRoutes,
  ...demandRoutes,
  {
    path: '/v2',
    name: 'v2',
    redirect: '/v2/dashboard',
    meta: {
      needAuth: false
    },
    children: [{
      path: '/v2/dashboard',
      name: 'dashboardV2',
      component: () => import('@/views/customerViews/dashboard/index.vue'),
      meta: {
        needAuth: false
      }
    }, {
      path: '/v2/demands',
      name: 'demandsV2',
      component: () => import('@/views/customerViews/demandManage/index2.vue'),
    }, {
      path: '/v2/chatroom',
      name: 'chatroomV2',
      component: () => import('@/views/sharedViews/chatroom/indexV2.vue'),
    }, {
      path: '/v2/wallet',
      name: 'walletV2',
      component: () => import('@/views/sharedViews/wallet/indexV2.vue'),
    }, {
      path: '/v2/account',
      name: 'accountV2',
      component: () => import('@/views/sharedViews/account/setting/indexV2.vue'),
    }]
  }
]

export default tutorHelpRoutes
