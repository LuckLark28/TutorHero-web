import { HTTPRequest } from '../request'
import type { Carousel, ResponseWrapper, Service } from '@/dao'

const httpRequest = new HTTPRequest({
  baseURL: ''
})

export function getTopCarousel(): Promise<ResponseWrapper<Carousel[]>> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/home/top-carousel?apipost_id=98de8c'
  })
}

export function getRecommendedService(): Promise<ResponseWrapper<Service[]>> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/home/recommand-service?apipost_id=df51bc'
  })
}

export function getRecommendedCategory(): Promise<ResponseWrapper> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/home/recommand-category'
  })
}
