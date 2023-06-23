import type { RouteRecordRaw } from 'vue-router'
import becomeTutorRoutes from './becomeTutor'
import businessRoutes from './business'
import demandRoutes from './demand'

const tutorHelpRoutes: RouteRecordRaw[] = [...becomeTutorRoutes, ...businessRoutes, ...demandRoutes]

export default tutorHelpRoutes
