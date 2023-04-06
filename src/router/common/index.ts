import type { RouteRecordRaw } from 'vue-router'
import accountRoutes from './account'

/**
 * tutor 和 customer 公用的一些页面，都需要登陆鉴权
 */
const commonRoutes: RouteRecordRaw[] = [
  ...accountRoutes,
]

export default commonRoutes
