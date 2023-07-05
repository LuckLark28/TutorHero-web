import type { TutorBasicInfo } from './tutor'
import type { CourseCategory } from './university'

export interface ServicePricePakcages {
  basic: SingleServicePricePackage
  standard?: SingleServicePricePackage
  premium?: SingleServicePricePackage
}

export interface SingleServicePricePackage {
  id?: string
  detail: string
  deliveryTime: string
  price: string
}

export interface PricePackageExtraFields {
  // 课程辅导相关的字段
  lessonCount?: number | string
  includingPlayback?: boolean | string
  isFreeAnswer?: boolean | string
  isCustomize?: boolean | string
  isExplainQuestion?: boolean | string
  // 文书申请相关的字段
  personalStatementCount?: number |string  // ps
  resumeCount?: number |string // cv
  recommendLetterCount?: number |string // rl
  researchProposalCount?: number |string // RP
  includingDraft?: boolean |string // 是否提供初稿
  revisionTimes?: number |string // 提供修改次数
  country?: string[]
  degree?: string | string[]
  // 作业辅导相关的字段
  homeworkCount?: number |string
  includingOriginal?: boolean |string // 是否提供原稿
  includingTutorial?: boolean |string // 是否提供讲解
  // revisionTimes?: number // 提供修改次数, 这个 作业辅导也有
}

export interface Service {
  id: string
  tutorId: string
  // 这个是主图的 url

  title: string
  description: string
  pricePackages: ServicePricePakcages
  images: string[]
  video?: string
  courseCategory?: CourseCategory

  averageRate?: number
  rateCount?: number

  businessType: '留学申请' | '课程辅导' | '作业辅导'
  timeCreated?: number // 时间戳

  searchTags: string[]
}

export interface ServiceBasicInfo {
  id: string
  tutorBasicInfo?: TutorBasicInfo
  title: string
  image: string
  courseCategoryId: string
  courseCategoryChineseName: string
  rateCount?: number
  averageRate?: number
  price: string
  status?: number
  businessType: string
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
