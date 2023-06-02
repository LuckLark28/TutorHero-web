import { HTTPRequest } from '../request'
import type { Banner } from '@/model'
import type { ResponseWrapper } from '@/model'

const httpRequest = new HTTPRequest({})

export function bannerGetBanners(pageUrl: string): Promise<ResponseWrapper<Banner[]>> {
  return httpRequest.get({
    url: '/backstage/ua/banner',
    params: {
      pageUrl
    }
  })
}
