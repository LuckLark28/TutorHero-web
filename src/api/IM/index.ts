import type { ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

/**
 * 获取融云的 token
 * @param userId 用户 id
 * @param nickname 用户 昵称
 * @returns
 */
export function imGetIMToken(userId: string, nickname: string): Promise<ResponseWrapper<String>> {
  return httpRequest.get({
    url: '/business/im/getToken',
    params: {
      userId,
      name: nickname
    }
  })
}

/**
 * 获取对应用户的在线情况
 * @param userIds 用户的 id 列表
 * @returns
 */
export function imGetOnlineStatus(
  userIds: string[]
): Promise<ResponseWrapper<{ [key: string]: boolean }>> {
  return httpRequest.get({
    url: '/business/im/online_status',
    params: {
      userIds
    }
  })
}

/**
 * 更新用户的最后一次登录时间
 * @returns
 */
export function imUpdateLastLogin(): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/business/im/last-login',
    params: {
      timezoneOffset: new Date().getTimezoneOffset()
    }
  })
}

/**
 * 过去用户的最后登录时间
 * @param userId 对应用户的 id
 * @returns
 */
export function imGetLastLogin(userId: string): Promise<ResponseWrapper<{
  lastLoginTime: string
  country: string
  timezoneOffset: number
}>> {
  return httpRequest.get({
    url: '/business/im/last-login',
    params: {
      userId
    }
  })
}
