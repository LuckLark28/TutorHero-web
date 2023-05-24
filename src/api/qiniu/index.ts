import { HTTPRequest } from '../request'
import type { ResponseWrapper } from '@/model'

const httpRequest = new HTTPRequest({})

/**
 * 从服务器获取 qiniu token
 */
export function ossGetTokens(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/business/oss/token'
  })
}

/**
 * 删除图片
 * @param key 图片的路径
 * @returns
 */
export function ossDeleteImage(key: string): Promise<ResponseWrapper<string>> {
  return httpRequest.delete({
    url: '/business/oss',
    params: { key }
  })
}
