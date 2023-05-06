import { HTTPRequest } from '../request'
import type { ResponseWrapper } from '@/model'

const httpRequest = new HTTPRequest({})

export function ossGetTokens(): Promise<ResponseWrapper<string>> {
  // 从服务器获取 token
  return httpRequest.get({
    url: '/oss/token'
  })
}

export function ossDeleteImage(key: string): Promise<ResponseWrapper<string>> {
  return httpRequest.delete({
    url: '/oss',
    params: { key }
  })
}
