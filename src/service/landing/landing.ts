import { HTTPRequest } from '../request'
import type { ResponseWrapper, TutorObject } from '@/model'

const httpRequest = new HTTPRequest({
  baseURL: ''
})

export function getTutorGallery(): Promise<ResponseWrapper<TutorObject[]>> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/landing/tutor_gallery?apipost_id=fcb47b'
  })
}
