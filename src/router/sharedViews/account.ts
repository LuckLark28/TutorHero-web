import type { RouteRecordRaw } from 'vue-router'

const accountRoutes: RouteRecordRaw[] = [
  {
    path: '/account/setting',
    name: 'account-setting',
    component: () => import('@/views/sharedViews/account/setting/index.vue'),
    meta: {
      title: '账号设置',
      needAuth: true
    }
  },
  {
    path: '/account/profile/:id',
    name: 'account-profile',
    component: () => import('@/views/sharedViews/account/profile/index.vue'),
    meta: {
      title: '作业/学业帮忙',
      needAuth: false
    }
  }
]

export default accountRoutes
