import type {
  ResponseWrapper,
  WalletAccount,
} from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function walletGetBalance(): Promise<ResponseWrapper<WalletAccount>> {
  return httpRequest.get({
    url: '/wallet/',
  })
}
