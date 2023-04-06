import type { RouteRecordRaw } from 'vue-router'

const accountRoutes: RouteRecordRaw[] = [
  {
    path: '/account/setting',
    name: 'account-setting',
    component: () => import('@/views/account/setting/index.vue'),
    meta: {
      title: '账号设置'
    }
  },
  {
    path: '/account/profile',
    name: 'account-profile',
    component: () => import('@/views/account/setting/index.vue'),
    meta: {
      title: '作业/学业帮忙'
    }
  },
]

export default accountRoutes
