import { defineStore } from 'pinia'
import type { CouponUserMap, CustomOffer, Order } from '@/model'
import currency from 'currency.js'
import { orderCreateOrderByOffer } from '@/api'
import { responseUnwrapper } from '@/utils'
// import type { IAReceivedMessage } from '@rongcloud/imlib-next'

export const usePaymentStore = defineStore({
  id: 'payment',
  state: () => ({
    customOffer: <CustomOffer>{
      serviceGoodsId: '',
      targetUserId: '',
      timeToDeliver: 0,
      price: '',
      description: '',
      businessType: '',
      serviceGoodsBasicInfo: {},
      status: ''
    },
    couponToUse: <CouponUserMap>{},
    orderInfo: <Order>{},
    balanceFirst: true,
    selectedCoupon: <CouponUserMap>{},
    readyToPay: false
  }),
  getters: {
    serviceFee(): currency {
      return currency(this.customOffer.price).multiply(currency(0.05))
    },
    couponDiscount(): currency {
      if (this.selectedCoupon.id) {
        return currency(this.customOffer.price)
          .multiply(currency(this.selectedCoupon.coupon.rate! - 100))
          .divide(currency(100))
      } else {
        return currency(0)
      }
    },
    customerViewPrice(): currency {
      return currency(this.customOffer.price).add(this.serviceFee).add(this.couponDiscount)
    },
    tutorViewPrice(): currency {
      return currency(this.customOffer.price)
    }
  },
  actions: {
    async createOrder() {
      const res = await orderCreateOrderByOffer(this.customOffer.id!, this.selectedCoupon.id)
      const data = responseUnwrapper(res)
      if (data) {
        this.orderInfo = data
        this.readyToPay = true
      }
    },
    setCustomOffer(offer: CustomOffer) {
      this.$reset()
      this.customOffer = offer
    }
  }
})
