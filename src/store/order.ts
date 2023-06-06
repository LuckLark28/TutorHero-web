import { defineStore } from 'pinia'
import type { Order, OrderActivity, OrderRate } from '@/model'
import { ActivityType } from '@/constants/activity'
import { rateGetRateByOrderId } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useOrderStore = defineStore({
  id: 'order',
  state: () => ({
    order: <Order>{},
    activities: <OrderActivity[]>[],
    rate: <OrderRate | undefined>undefined
  }),
  getters: {
    deliveryList(): OrderActivity[] {
      return this.activities.filter((activity) => activity.type === ActivityType.DELIVERY)
    }
  },
  actions: {
    setOrder(order: Order) {
      this.order = order
    },
    setActivities(activities: OrderActivity[]) {
      this.activities = activities
    },
    async loadOrderRate() {
      rateGetRateByOrderId(this.order.id).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          this.rate = data
        }
      })
    }
  }
})
