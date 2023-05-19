import { HTTPRequest } from '../request'
import type { ResponseWrapper, Tutor, Demand } from '@/model'

const httpRequest = new HTTPRequest({ })

export function demandCreateDemand(demand: Demand): Promise<ResponseWrapper<Demand>> {
  return httpRequest.post({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/demand/post_demand',
    data: demand
  })
}

export function postInviteTutor(
  tutorId: string,
  demandUuid: string
): Promise<ResponseWrapper<Tutor>> {
  return httpRequest.post({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/demand/post_demand',
    data: {
      tutorId,
      demandUuid
    }
  })
}
