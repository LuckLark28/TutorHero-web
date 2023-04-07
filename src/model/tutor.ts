import type { UserEducation } from "./user"

export interface Tutor {
  id: number
  nickname: string
  avatar: string
  country: string

  biography?: string
  languages?: string[]
  educationBackground?: UserEducation[]
  level: string
  abilities?: string[]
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
  id: number
  nickname: string
  avatar: string
  level: string
  country: string
}
