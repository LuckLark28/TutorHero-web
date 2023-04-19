import type { TutorBasicInfo } from './tutor'
import type { CourseCategory } from './university'

export interface ServicePricePackage {
  id?: string
  name: string
  detail: string
  deliveryTime: string
  price: string
  // 课程辅导相关的字段
  tutorialExtraFields?: {
    lessonCount?: number
    includingPlayback?: boolean
    isFreeAnswer?: boolean
    isCustomize?: boolean
    isExplainQuestion?: boolean
  }
  // 文书申请相关的字段
  applicationExtraFields?: {
    personalStatementCount: number // ps
    resumeCount: number // cv
    recommendLetterCount: number // rl
    researchProposalCount: number // 是否
    includingDraft: boolean // 是否提供初稿
    revisionTimes: number // 提供修改次数
    country: string[]
    degree: string[]
  }
  // 作业辅导相关的字段
  homeworkExtraFields?: {
    homeworkCount?: number
    includingOriginal?: boolean // 是否提供原稿
    includingTutorial?: boolean // 是否提供讲解
    revisionTimes?: number // 提供修改次数
  }
}

export interface Service {
  id: string
  tutorBasicInfo?: TutorBasicInfo
  // 这个是主图的 url

  title: string
  description: string
  pricePackages: ServicePricePackage[]
  images: string[]
  video?: string
  courseCategory: CourseCategory

  averageRate?: number
  rateCount?: number

  businessType: string

  timeCreated?: number // 时间戳
}

export interface ServiceBasicInfo {
  id: string
  tutorBasicInfo: TutorBasicInfo
  title: string
  image: string
  courseCategoryChineseName: string
  rateCount: number
  averageRate: number
  price: string
  status: number
}

/**
 * 服务的案例
 */
export interface ServiceCase {
  id: string
  serviceId: string
  title: string
  description: string
  images: string[]
}
