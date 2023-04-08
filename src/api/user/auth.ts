import type { ResponseWrapper, TokenInfo } from '@/model'
import { HTTPRequest } from '../request'
import type { AuthDTO } from '@/api/user/dto'

const httpRequest = new HTTPRequest({})

export function sendVerificationCode(data: { email: string }): Promise<ResponseWrapper<String>> {
  return httpRequest.post({
    url: '/auth/sendCode',
    data
  })
}

export function login(data: AuthDTO): Promise<ResponseWrapper<TokenInfo>> {
  return httpRequest.post({
    url: '/auth/login',
    data
  })
}

