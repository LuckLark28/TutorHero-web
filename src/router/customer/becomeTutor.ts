import type { RouteRecordRaw } from 'vue-router'

const becomeTutorRoutes: RouteRecordRaw[] = [
  {
    path: '/become-tutor-progress',
    name: 'become-tutor-progress',
    component: () => import('@/views/customerViews/becomeTutor/index.vue'),
    redirect: '/become-tutor-progress/step1',
    children: [
      {
        path: 'step1',
        name: 'become-tutor-progress-1',
        component: () => import('@/views/customerViews/becomeTutor/breakdown.vue'),
        meta: {
          title: '成为 tutor',
          needAuth: true
        }
      },
      {
        path: 'step2',
        name: 'become-tutor-progress-2',
        component: () => import('@/views/customerViews/becomeTutor/tutorProfileForm.vue'),
        meta: {
          title: '成为 tutor',
          needAuth: true
        }
      },
      {
        path: 'step3',
        name: 'become-tutor-progress-3',
        component: () => import('@/views/customerViews/becomeTutor/educationBackground.vue'),
        meta: {
          title: '成为 tutor',
          needAuth: true
        }
      },
      {
        path: 'step4',
        name: 'become-tutor-progress-4',
        component: () => import('@/views/customerViews/becomeTutor/accountSecurity.vue'),
        meta: {
          title: '成为 tutor',
          needAuth: true
        }
      }
    ]
  }
]

export default becomeTutorRoutes
