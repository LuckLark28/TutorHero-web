import type { RouteRecordRaw } from 'vue-router'

const commonRoutes: RouteRecordRaw[] = [
  {
    path: '/c2/:couponHash',
    name: 'coupon-claim',
    component: () => import('@/views/sharedViews/emptyPage/emptyPage.vue'),
    meta: {
      title: '领取优惠券',
      needAuth: true
    }
  },
]

export default commonRoutes
