import type { ResponseWrapper, UserBaseInfo, UserDetail } from '@/model'
import { HTTPRequest } from '../request'
import type { AuthDTO } from './dto'

export * from './auth'

const httpRequest = new HTTPRequest({})

export function userGetUserBasicInfo(): Promise<ResponseWrapper<UserBaseInfo>> {
  return httpRequest.get({
    url: '/user/',
  })
}

export function userGetUserDetail(): Promise<ResponseWrapper<UserDetail>> {
  return httpRequest.get({
    url: '/user/detail',
  })
}

export function userUpdateUserEmail(auth: AuthDTO): Promise<ResponseWrapper<String>> {
  return httpRequest.put({
    url: '/user/email',
    data: auth
  })
}

export function userWriteOff(leaveReasonSelect: string, leaveReason: string): Promise<ResponseWrapper<String>> {
  return httpRequest.delete({
    url: '/user/',
    params: {
      leaveReasonSelect,
      leaveReason
    }
  })
}



