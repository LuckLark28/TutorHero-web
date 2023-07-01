import type { OrderActivity, ResponseWrapper, Delivery } from '@/model'
import type { ActivityDTO } from './dto'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function activityCreateActivity(data: ActivityDTO): Promise<ResponseWrapper<OrderActivity>> {
  return httpRequest.post({
    url: '/activity/',
    data
  })
}

export function activityGetDeliveryList(orderId: string): Promise<ResponseWrapper<Delivery[]>> {
  return httpRequest.get({
    url: `/activity/deliveryList`,
    params: {
      orderId
    }
  })
}

export function activityGetActivities(orderId: string): Promise<ResponseWrapper<OrderActivity[]>> {
  return httpRequest.get({
    url: `/activity/list`,
    params: {
      orderId
    }
  })
}

export function activityExtendConfirmDelivery(deliveryId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: `/activity/extend-confirm`,
    params: {
      deliveryId
    }
  })
}

export function activityGetDeliveryAutoConfirmTime(deliveryId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: `/activity/auto-confirm-time`,
    params: {
      deliveryId
    }
  })
}
