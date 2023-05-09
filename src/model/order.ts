import type { PricePackageExtraFields } from './service'
import type { TutorBasicInfo } from './tutor'
import type { UserBaseInfo } from './user'

export interface Order {
  id: string

  customerInfo?: UserBaseInfo
  tutorInfo?: TutorBasicInfo

  demandId: string
  // 需求标题
  demandTitle?: string

  offerId: string
  offerMessage: string

  timeCreated: number

  timeToDeliver: number

  price: string

  serviceFee?: number

  orderStatus: number
}

export interface OrderReview {
  user: UserBaseInfo
  rate: number
  comment: string
  timeCreated: number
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
