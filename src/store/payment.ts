import { defineStore } from 'pinia'
import type { CustomOffer, Order } from '@/model'
import currency from 'currency.js'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'

export const usePaymentStore = defineStore({
  id: 'payment',
  state: () => ({
    customOffer: <CustomOffer>{
      serviceGoodsId: '',
      targetUserId: '',
      timeToDeliver: 1684325984,
      price: '50.00',
      description: '',
      businessType: '',
      serviceGoodsName: '',
      status: ''
    },
    orderInfo: <Order>{},
    customOfferMessage: <IAReceivedMessage>{}
  }),
  getters: {
    customerViewPrice(): currency {
      return currency(this.orderInfo.price).add(currency(this.orderInfo.serviceFee!))
    },
    tutorViewPrice(): currency {
      return currency(this.customOffer.price)
    }
  },
  actions: {
    setCustomOffer(orderInfo: CustomOffer) {
      this.customOffer = orderInfo
    },
    setOrderInfo(order: Order) {
      this.orderInfo = order
    },
    setCustomOfferMessage(message: IAReceivedMessage) {
      this.customOfferMessage = message
    }
  }
})
