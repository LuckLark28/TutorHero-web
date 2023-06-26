import { HTTPRequest } from '../request'
import type { Bill, PageWrapper, ResponseWrapper } from '@/model'
import type { PaymentQueryDTO } from './dto'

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

export function paymentGetBillList(pageNum: number, pageSize: number, pageQueryDTO: PaymentQueryDTO): Promise<ResponseWrapper<PageWrapper<Bill>>> {
  return httpRequest.get({
    url: '/payment/bill-list',
    params: {
      pageNum, pageSize, ...pageQueryDTO
    }
  })
}
