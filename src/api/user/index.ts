import type { ResponseWrapper, TokenInfo, UserBaseInfo } from '@/model'
import { HTTPRequest } from '../request'


const httpRequest = new HTTPRequest({})

export function getUserBasicInfo(): Promise<ResponseWrapper<UserBaseInfo>> {
  return httpRequest.get({
    url: '/user/',
  })
}

export * from './auth'
