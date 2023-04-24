import type { RouteRecordRaw } from 'vue-router'


const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'landing',
    component: () => import('@/views/customerViews/landing/index.vue'),
    meta: {
      needAuth: false
    }
  },
  {
    path: '/become-tutor',
    name: 'become-tutor',
    component: () => import('@/views/publicViews/becomeTutor/index.vue'),
    meta: {
      needAuth: false
    }
  },
  {
    path: '/error',
    name: 'error',
    component: () => import('@/views/customerViews/landing/index.vue'),
    meta: {
      needAuth: false
    }
  }
]

export default publicRoutes
