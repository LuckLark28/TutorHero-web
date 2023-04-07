import type { TutorBasicInfo } from "./tutor"
import type { UserBaseInfo } from "./user"
import type { ServiceBasicInfo } from "./service"

export interface Order {
  id: number

  customerInfo?: UserBaseInfo
  tutorInfo?: TutorBasicInfo

  demandId: string
  // 需求标题
  demandTitle?: string

  offerId: number
  offerMessage: string

  timeCreated: number

  timeToDeliver: number

  price: number

  serviceFee?: number

  orderStatus: number
}
