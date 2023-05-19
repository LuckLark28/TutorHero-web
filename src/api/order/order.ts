import type { Order, ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

/**
 * 根据自定义 offer 生成订单
 * @param offerId 自定义 offer 的 id
 * @returns
 */
export function orderCreateOrderByOffer(offerId: string): Promise<ResponseWrapper<Order>> {
  return httpRequest.post({
    url: `/order/`,
    params: { offerId }
  })
}

/**
 * 获取订单的支付状态
 * @param orderId 订单id
 * @returns true 表示已支付, false 表示未支付
 */
export function orderGetOrderPaidStatus(orderId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.get({
    url: `/order/order-paid-status`,
    params: { orderId }
  })
}
