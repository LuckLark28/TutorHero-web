import type { ResponseWrapper, Service, ServiceBasicInfo } from '@/model'
import { HTTPRequest } from '../request'
import type { ServiceDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function serviceSaveServiceGoods(payload: ServiceDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/service/save',
    data: payload
  })
}

export function servicePublishGoods(serviceGoodsId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/service/publish',
    params: { id: serviceGoodsId }
  })
}

export function serviceGetServiceGoodsByTutor(
  tutorId?: string
): Promise<ResponseWrapper<ServiceBasicInfo[]>> {
  return httpRequest.get({
    url: '/service/list-by-tutor',
    params: { tutorId }
  })
}

export function serviceGetServiceGoods(serviceGoodsId: string): Promise<ResponseWrapper<Service>> {
  return httpRequest.get({
    url: '/service',
    params: { id: serviceGoodsId }
  })
}
