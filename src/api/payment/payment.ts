import { HTTPRequest } from '../request'
import type { Bill, PageWrapper, ResponseWrapper } from '@/model'
import type { PaymentQueryDTO } from './dto'

const httpRequest = new HTTPRequest({})

/**
 * 获取支付二维码
 * @param orderId 订单 id
 * @returns
 */
export function alipayTradePagePay(
  orderId: string,
  balanceFirst: boolean
): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/alipay/tradePagePay',
    params: {
      orderId,
      balanceFirst
    }
  })
}

export function wxpayGetPayUrl(
  orderId: String,
  balanceFirst: boolean
): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/wxpay/pay-url',
    params: {
      orderId,
      balanceFirst
    }
  })
}

export function paymentGetBillList(
  pageNum: number,
  pageSize: number,
  pageQueryDTO: PaymentQueryDTO
): Promise<ResponseWrapper<PageWrapper<Bill>>> {
  return httpRequest.get({
    url: '/payment/wallet/bill-list',
    params: {
      pageNum,
      pageSize,
      ...pageQueryDTO
    }
  })
}

export function paymentTopUp(amount: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/top-up',
    params: {
      amount
    }
  })
}

export function paymentAliPayTopUp(topUpOrderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/alipay/top-up',
    params: {
      topUpOrderId
    }
  })
}

export function paymentWechatPayTopUp(topUpOrderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/wxpay/top-up',
    params: {
      topUpOrderId
    }
  })
}

export function paymentCancelTopUp(topUpOrderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/payment/wallet/cancel-pop-up',
    params: {
      topUpOrderId
    }
  })
}

export function paymentAliPayDemandPay(demandId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/alipay/add-demand',
    params: {
      demandId
    }
  })
}

export function wechatPayDemandPay(demandId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/payment/wxpay/add-demand',
    params: {
      demandId
    }
  })
}
