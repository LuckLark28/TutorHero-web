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
  BID,
  ORDER,
  DELIVERY
}

export interface ChatMessage {
  time?: number
  senderId?: string

  text: string
  images: string[]
  files: string[]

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
