import type { RouteRecordRaw } from 'vue-router'
import accountRoutes from './account'
import serviceRoutes from './serviceGoods'

/**
 * tutor 和 customer 公用的一些页面，都需要登陆鉴权
 */
const commonRoutes: RouteRecordRaw[] = [...accountRoutes, ...serviceRoutes]

export default commonRoutes
