import type { ResponseWrapper, CouponUserMap } from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function couponGetSelfCoupons(
  status: string,
  couponType?: number[]
): Promise<ResponseWrapper<CouponUserMap[]>> {
  return httpRequest.get({
    url: '/payment/coupon/self',
    params: {
      status,
      couponType
    }
  })
}

export function couponExchangeCouponByCode(couponCode: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/coupon/coupon-code',
    params: {
      couponCode
    }
  })
}

export function couponTutorUseCoupon(couponUserMapId: string, paymentId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/coupon/tutor-use-coupon',
    params: {
      couponUserMapId,
      paymentId
    }
  })
}
