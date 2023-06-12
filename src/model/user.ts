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
  gender: string
  // country: string
  isTutor?: boolean
  timeCreated: number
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

export interface UserAccountSecuritySetting {
  email: boolean
  phone: boolean
  wechat: boolean
}

export interface UserLastLoginStatus {
  lastLoginTime: string
  country: string
  timezoneOffset: number
}
