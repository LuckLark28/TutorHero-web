import { HTTPRequest } from '../request'
import type { ResponseWrapper, TutorObject } from '@/model'
import type { Demand } from '@/views/customerViews/components/postDemand/model'

const httpRequest = new HTTPRequest({
  baseURL: ''
})

export function getTutorByCategory(
  primaryCategory: string,
  majorDirection: string
): Promise<ResponseWrapper<TutorObject[]>> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/demand/recommended_tutors',
    params: {
      primaryCategory,
      majorDirection
    }
  })
}

export function postDemand(demand: Demand): Promise<ResponseWrapper<Demand>> {
  return httpRequest.post({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/demand/post_demand',
    data: demand
  })
}

export function postInviteTutor(
  tutorUuid: string,
  demandUuid: string
): Promise<ResponseWrapper<TutorObject>> {
  return httpRequest.post({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/demand/post_demand',
    data: {
      tutorUuid,
      demandUuid
    }
  })
}
