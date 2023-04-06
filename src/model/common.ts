export interface ResponseWrapper<T = any> {
  data?: T
  rc: number
  message?: string
}

export interface University {
  university_uuid: string
  chinese_name: string
  english_name: string
}

export interface Tutor {
  tutorUuid: string
  nickname: string
  avatar: string
  biography: string
  highestEducation: {
    university: string
    degree: string
    major: string
  }
  rate: {
    averageRate: number
    rateCnt: number
  }
  tutorRank: string
}

export interface Service {
  serviceUuid: string
  // 这个是主图的 url
  images: Array<string>

  serviceVideo?: string

  serviceTitle: string

  serviceDescription: string

  servicePrice: number

  serviceCategory: string

  tutorUuid: string
  tutor?: Tutor

  rate?: {
    averageRate: number
    rateCnt: number
  }
}

export interface Attachment {
  fileName: string
  filePath: string
}

export interface Demand {
  demandId: string

  // 服务类别
  primaryCategory: string

  majorDirection: string[]

  universityUuid?: string
  courseCode?: string

  demandDetail: string

  timeToDeliverTs: number
  timeToDeliverStr?: string

  budget: number

  demandStatus?: string

  attachments: Attachment[]
}

export interface Order {
  orderId: string
  customerUuid: string
  customer?: User
  tutorUuid: string
  tutor?: Tutor

  bidUuid: string
  bidMessage?: string

  demandId: string
  // 需求标题
  demandTitle?: string
  demandImage?: string

  timeCreatedStr?: string
  timeCreated?: string

  timeToDeliverStr?: string
  timeToDeliver: number

  totalPrice: number

  serviceFee?: number

  orderStatus: string
}

export enum ActivityMeta {
  ORDER_PLACED, ORDER_STARTED, DELIVERY, MESSAGE, VIDEO_CALL
}

export interface OrderSingleActivity {
  datetime: string
  activityTitle?: string
  activityContent?: string
  activityMeta: ActivityMeta

  messageSenderUuid?: string
  attachments?: Attachment[]
  meetingRecord?: {
    duration: string
    playbackUrl: string
  }

  deliveryUuid?: string
}

export interface OrderTimeLineActivity {
  date: string,
  activities: OrderSingleActivity[],

}

export interface User {
  userUuid: string
  email?: string
  phone?: string

  openId?: string

  nickname?: string
  avatar?: string
  name?: string
  inviteCode?: string

  isTutor?: boolean
  biography?: string
  ability?: Array<string>
}

export interface TutorInfo {
  currentRank: string
  averageRate: number
  messageRespondTime: number
  deliveredOnTimeRate: number
  orderCompletedRate: number
}

export enum MessageType {
  TEXT,
  FOLE,
  BID,
  ORDER,
  DELIVERY
}

export interface ChatMessage {
  userUuid: string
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
  attachments: Attachment[],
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
