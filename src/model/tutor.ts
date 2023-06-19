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
  gender: string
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
  id: string
  // name?: string
  nickname: string
  avatar: string
  gender: string
  // country?: string

  biography?: string
  languages?: string[]
  // educationBackground?: TutorEducation[]
  level: string
  abilities?: CourseCategory[]

  rateCount?: number
  averageRate?: number
  timeCreated: number
}

export interface TutorStatisticsInfo {
  id: string
  rateCount: number // 评价数
  averageRate: number
  deliverOnTimeRate: number // 整数 0-100

  averageRespondTime?: number // 单位是 h，四舍五入

  // currentLevel: string
  // orderCompletedRate: number // 整数 0-100
}

export interface TutorBasicInfo {
  id: string
  nickname: string
  avatar: string
  level: string

  highestEducation?: TutorEducation

  averageRate?: number
  rateCount?: number
}
