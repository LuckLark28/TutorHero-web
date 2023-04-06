import { HTTPRequest } from '../request'
import type { Carousel, ResponseWrapper, University } from '@/model'

const httpRequest = new HTTPRequest({
  baseURL: ''
})

export function getAllUniversityList(query: string): Promise<ResponseWrapper<University[]>> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/common/university_list',
    params: {
      query
    }
  })
}
