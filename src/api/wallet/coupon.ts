import type {
  ResponseWrapper,
  Coupon,
} from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function couponGetSelfCoupons(status: string, couponType?: number[]): Promise<ResponseWrapper<Coupon[]>> {
  return httpRequest.get({
    url: '/wallet/coupon/self',
    params: {
      status,
      couponType
    }
  })
}
