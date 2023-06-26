import type { RouteRecordRaw } from 'vue-router'

const walletRoutes: RouteRecordRaw[] = [
  {
    path: '/wallet',
    name: 'wallet',
    component: () => import('@/views/sharedViews/wallet/index.vue'),
    meta: {
      title: '我的钱包',
      needAuth: true
    }
  }
]

export default walletRoutes
