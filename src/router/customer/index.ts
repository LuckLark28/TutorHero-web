import type { RouteRecordRaw } from 'vue-router'
import oneToOneRoutes from './tutorialRoutes'
import homeworkHelpRoutes from './homeworkRoutes'
import becomeTutorRoutes from './becomeTutor'
import applicationRoutes from './applicationRoutes'

const tutorHelpRoutes: RouteRecordRaw[] = [
  ...becomeTutorRoutes,
  ...oneToOneRoutes,
  ...homeworkHelpRoutes,
  ...applicationRoutes
]

export default tutorHelpRoutes
