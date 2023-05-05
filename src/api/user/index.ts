import type {
  NotificationSetting,
  ResponseWrapper,
  UserBaseInfo,
  UserDetail,
  UserAccountSecuritySetting
} from '@/model'
import { HTTPRequest } from '../request'
import type { AuthDTO } from './dto'

export * from './auth'
export * from './tutor'

const httpRequest = new HTTPRequest({})

export function userGetUserBasicInfo(userId?: string): Promise<ResponseWrapper<UserBaseInfo>> {
  return httpRequest.get({
    url: '/user/',
    params: {
      userId
    }
  })
}

export function userGetUserDetail(): Promise<ResponseWrapper<UserDetail>> {
  return httpRequest.get({
    url: '/user/detail'
  })
}

export function userUpdateUserEmail(auth: AuthDTO): Promise<ResponseWrapper<String>> {
  return httpRequest.put({
    url: '/user/email',
    data: auth
  })
}

export function userWriteOff(
  leaveReasonSelect: string,
  leaveReason: string
): Promise<ResponseWrapper<String>> {
  return httpRequest.delete({
    url: '/user/',
    params: {
      leaveReasonSelect,
      leaveReason
    }
  })
}

export function userGetNotificationSetting(): Promise<ResponseWrapper<NotificationSetting>> {
  return httpRequest.get({
    url: '/user/notification-setting'
  })
}

export function userUpdateNotificationSetting(
  key: string,
  value: boolean
): Promise<ResponseWrapper<String>> {
  return httpRequest.put({
    url: '/user/notification-setting',
    data: {
      notificationField: key,
      notificationValue: value
    }
  })
}

export function userGetAccountSecuritySetting(): Promise<
  ResponseWrapper<UserAccountSecuritySetting>
> {
  return httpRequest.get({
    url: '/user/account-security-setting'
  })
}

/**
 * 这里没有严格遵守 RESTful API 的规范，因为这个接口的设计是为了获取多个用户的信息，所以用 post
 * @param userIds userId 的 list
 * @returns
 */
export function userGetPublicInfos(userIds: string[]): Promise<ResponseWrapper<UserBaseInfo[]>> {
  return httpRequest.get({
    url: '/user/public-infos',
    params: {
      userIds
    }
  })
}
