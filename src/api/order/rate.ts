import type { OrderRate, ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'
import type { OrderRateDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function rateCreateNewRate(orderRateDTO: OrderRateDTO): Promise<ResponseWrapper<OrderRate>> {
  return httpRequest.post({
    url: `/order/rate`,
    data: orderRateDTO
  })
}

export function rateGetRateByOrderId(orderId: string): Promise<ResponseWrapper<OrderRate>> {
  return httpRequest.get({
    url: '/order/rate/by-order',
    params: { orderId }
  })
}
