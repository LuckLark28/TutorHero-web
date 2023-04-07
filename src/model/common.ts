import type { UserDetail } from "./user"
import type { TutorBasicInfo } from "./tutor"

export interface ResponseWrapper<T = any> {
  data?: T
  rc: number
  message?: string
}


export enum ActivityMeta {
  ORDER_PLACED, ORDER_STARTED, DELIVERY, MESSAGE, VIDEO_CALL
}

export interface OrderSingleActivity {
  timeCreated: string
  title?: string
  content?: string
  type: ActivityMeta

  messageSenderUuid?: string
  attachments?: string[]
  meetingRecord?: {
    duration: string
    playbackUrl: string
  }

  deliveryUuid?: string
}

export interface OrderTimeLineActivities {
  date: string,
  activities: OrderSingleActivity[],

}

export enum MessageType {
  TEXT,
  FOLE,
  BID,
  ORDER,
  DELIVERY
}

export interface ChatMessage {
  userId: string
  avatar: string
  nickname: string
  message: string
  messageTimeStr: string

  messageType?: MessageType
}

export interface Delivery {
  // 这个 delivery 是这个订单的第几个
  deliveryIndex: number,
  deliveryUuid: string,
  orderId: string,
  deliveryMessage: string,
  attachments: String[],
  timeDeliveredStr: string,
  timeDelivered?: number
}

export interface Bill {
  orderId: string
  item: string
  quantity: number
  duration: number
  children: string[]
  serviceFee?: number
  totalPrice: number
}
