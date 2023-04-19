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

  price: number

  serviceFee?: number

  orderStatus: number
}

export interface OrderReview {
  user: UserBaseInfo
  rate: number
  comment: string
  timeCreated: number
}
