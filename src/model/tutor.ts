import type { CourseCategory, UniversityBasicInfo } from './university'

export interface TutorEducation {
  id: string
  tutorId?: string
  universityId: string
  universityBasicInfo: UniversityBasicInfo
  degree: 0 | 1 | 2
  major: string
  startTime: number
  endTime: number
  verified: string
  certificate?: string[]
}

export interface TutorForm {
  nickname: string
  avatar: string
  biography: string
  languages: string[]
}

export interface EducationBackgroundForm {
  universityId?: string
  degree?: number
  major: string
  timeDuration: Date[]
  certificate: string[]
}

export interface Tutor {
  id?: string
  name?: string
  nickname: string
  avatar: string
  country?: string

  biography?: string
  languages?: string[]
  educationBackground?: TutorEducation[]
  level: 0 | 1 | 2
  abilities?: CourseCategory[]
  timeCreated: number
}

export interface TutorStatisticsInfo {
  tutorId: string
  currentLevel: string
  averageRate: number
  rateCount: number // 评价数
  averageRespondTime: number // 单位是 h，四舍五入
  lastOnlineTime?: number // 时间戳
  deliveredOnTimeRate: number // 整数 0-100
  orderCompletedRate: number // 整数 0-100
}

export interface TutorBasicInfo {
  id: string
  nickname: string
  avatar: string
  level: 0 | 1 | 2
  country: string

  averageRate?: number
  rateCount?: number
}
