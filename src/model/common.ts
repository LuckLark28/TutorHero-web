export interface ResponseWrapper<T = any> {
  data: T
  code: string
  msg: string
  success: boolean
}

export interface PageWrapper<T = any> {
  current: number
  total: number
  list: T[]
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
  deliveryIndex: number
  deliveryUuid: string
  orderId: string
  deliveryMessage: string
  attachments: String[]
  timeDeliveredStr: string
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

export interface Attachment {
  id?: string
  fileName: string
  fileType: string
  filePath: string
}
