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

export interface CustomOffer {
  id?: string
  serviceGoodsId: string

  timeToDeliver: number
  price: string
  description: string

  extraFields: PricePackageExtraFields
}
