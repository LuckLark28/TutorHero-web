import { HTTPRequest } from '../request'
import type { ResponseWrapper } from '@/model'

const httpRequest = new HTTPRequest({})

export function alipayTradePagePay(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/alipay/tradePagePay',
    params: {
      orderId
    }
  })
}
