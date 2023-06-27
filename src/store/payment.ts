import { defineStore } from 'pinia'
import type { Coupon, CustomOffer, Order } from '@/model'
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
    couponToUse: <Coupon>{},
    orderInfo: <Order>{},
    balanceFirst: true
  }),
  getters: {
    serviceFee(): currency {
      return currency(this.customOffer.price).multiply(currency(.05))
    },
    customerViewPrice(): currency {
      return currency(this.customOffer.price).add(this.serviceFee)
    },
    tutorViewPrice(): currency {
      return currency(this.customOffer.price)
    }
  },
  actions: {
    async createOrder() {
      const res = await orderCreateOrderByOffer(this.customOffer.id!)
      const data = responseUnwrapper(res)
      if (data) {
        this.orderInfo = data
      }
    }
  }
})
