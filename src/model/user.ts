export interface UserBaseInfo {
  id: number
  nickname: string
  avatar: string
  country: string
}

export interface UserDetail {
  userId: number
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
  userId: number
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

