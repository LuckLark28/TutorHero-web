import type { ResponseWrapper, TokenInfo } from '@/model'
import { HTTPRequest } from '../request'
import type { AuthDTO } from '@/service/user/dto'

const httpRequest = new HTTPRequest({})

export function login(data: AuthDTO): Promise<ResponseWrapper<TokenInfo>> {
  return httpRequest.post({
    url: '/auth/login',
    data
  })
}

