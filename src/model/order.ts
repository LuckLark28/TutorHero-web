import type { PricePackageExtraFields, ServiceBasicInfo } from './service'
import type { UserBaseInfo } from './user'
import type { CourseCategory, UniversityBasicInfo } from "./university"

export interface Order {
  timeCreated: number
  id: string

  // 需求相关
  demandId: string
  demandTitle?: string
  // 自定义报价相关
  offerId: string
  offerMessage: string

  serviceGoods?: ServiceBasicInfo

  customerInfo?: UserBaseInfo
  tutorInfo?: UserBaseInfo

  timeToDeliver: number

  status: string

  timeClosed?: number

  price: string
  serviceFee?: number
}

export interface OrderRate {
  id: string
  timeCreated: number
  timeUpdated: number
  customerId: string
  customerInfo: UserBaseInfo
  score: string
  breakdownScore: string[]
  content: string
  images: string[]
  rateType: number
}

export interface ServiceRateStatistics {
  rateCountList: number[]
  totalRateCount: number
  breakdownRateList: number[]
  averageRate: number
}

interface CustomOfferCore {
  timeCreated?: number

  id?: string
  serviceGoodsId: string
  targetUserId: string

  timeToDeliver: number
  price: string
  description: string
  businessType: string
  serviceGoodsName: string

  extraFields?: PricePackageExtraFields
  status: string
}

export type CustomOffer = CustomOfferCore

export interface DemandBasicInfo {
  userId: string
  timeCreated: string
  businessType: string
  ability: CourseCategory
  description: string
  deadline: number
  budget: string
  status: string
}

export interface Demand {
  timeCreated: string
  id: string
  userId: string
  userBasicInfo: UserBaseInfo

  // 服务类别
  businessType: string
  ability: CourseCategory

  university: UniversityBasicInfo
  courseCode?: string

  description: string
  fileUrls: string[]
  deadline: number
  budget: string
  status?: string
}

export interface Bid {
  timeCreated?: string
  id: string
  tutorId: string
  demand: DemandBasicInfo
  serviceGoodsBasicInfo: ServiceBasicInfo

  biddingPrice: string
  biddingNote: string
  deliveryDate: string
}

