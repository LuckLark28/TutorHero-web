import type { RouteRecordRaw } from 'vue-router'
import becomeTutorRoutes from './becomeTutor'
import businessRoutes from './business'

const tutorHelpRoutes: RouteRecordRaw[] = [
  ...becomeTutorRoutes,
  ...businessRoutes
]

export default tutorHelpRoutes
