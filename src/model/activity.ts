export enum ActivityMeta {
  ORDER_PLACED,
  ORDER_STARTED,
  DELIVERY,
  MESSAGE,
  VIDEO_CALL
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
  date: string
  activities: OrderSingleActivity[]
}
