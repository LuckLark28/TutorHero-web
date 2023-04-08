export enum SystemTypeEnum {
  WEB = 0,
  APP = 1,
  MINI_PROGRAM = 2,
  PLATFORM = 3
}

export interface UserBaseInfo {
  id: string
  nickname: string
  avatar: string
  country: string
  isTutor: boolean
}

export interface UserDetail {
  id: string
  email?: string
  phone?: string

  openId?: string

  nickname: string
  avatar: string
  country: string

  inviteCode?: string
  isTutor: boolean

  timeCreated?: number // 时间戳
}

export interface UserEducation {
  userId: string
  universityId: number
  universityName: string
  degree: string
  major: string
  startTime?: number
  endTime?: number
  verified: boolean
}

export interface TokenInfo {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface NotificationSetting {
  chatroomNotification: boolean
  orderActivityNotification: boolean
  orderStatusUpdateNotification: boolean
  rateReminderNotification: boolean
  tutorCommentNotification: boolean

  allowRealTimeMessage: boolean
  allowAudio: boolean
}

