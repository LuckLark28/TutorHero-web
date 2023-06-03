export interface ResponseWrapper<T = any> {
  data: T
  code: string
  msg: string
  success: boolean
}

export interface PageWrapper<T = any> {
  current: string
  total: string
  list: T[]
}

export enum MessageType {
  TEXT,
  BID,
  ORDER,
  DELIVERY
}

export interface ChatMessage {
  time?: number
  senderId?: string

  text: string
  attachments: Attachment[]

  user?: {
    id: string
    avatar: string
    nickname: string
  }

  messageType?: MessageType
}

export interface Delivery {
  // 这个 delivery 是这个订单的第几个
  deliveryIndex: number
  deliveryUuid: string
  orderId: string
  deliveryMessage: string
  attachments: string[]
  timeDeliveredStr: string
  timeDelivered?: number
}

export interface Attachment {
  name: string
  type: string
  url: string
}
