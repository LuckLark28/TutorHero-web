import type { CustomOffer, Order, ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'
import type { CustomOfferDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function createCustomOffer(data: CustomOfferDTO): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.post({
    url: '/order/custom-offer',
    data
  })
}

export function orderCreateOrderByOffer(offerId: string): Promise<ResponseWrapper<Order>> {
  return httpRequest.post({
    url: `/order/`,
    params: { offerId }
  })
}

export function orderGetOrderPaidStatus(orderId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.get({
    url: `/order/order-paid-status`,
    params: { orderId }
  })
}

export type { CustomOfferDTO }
