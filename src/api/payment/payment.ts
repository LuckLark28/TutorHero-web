import { HTTPRequest } from '../request'
import type { ResponseWrapper } from '@/model'

const httpRequest = new HTTPRequest({})

/**
 * 获取支付二维码
 * @param orderId 订单 id
 * @returns
 */
export function alipayTradePagePay(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/alipay/tradePagePay',
    params: {
      orderId
    }
  })
}

export function wxpayGetPayUrl(orderId: String): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/wxpay/pay-url',
    params: {
      orderId
    }
  })
}
