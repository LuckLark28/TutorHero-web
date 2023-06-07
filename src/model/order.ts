import type { PricePackageExtraFields, ServiceBasicInfo } from './service'
import type { TutorBasicInfo } from './tutor'
import type { UserBaseInfo } from './user'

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
  tutorInfo?: TutorBasicInfo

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
