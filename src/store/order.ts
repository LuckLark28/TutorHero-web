import { defineStore } from 'pinia'
import type { Order, OrderActivity, OrderRate } from '@/model'
import { ActivityType } from '@/constants/activity'
import { rateGetRateByOrderId, activityGetActivities, activityGetDeliveryAutoConfirmTime } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useOrderStore = defineStore({
  id: 'order',
  state: () => ({
    order: <Order>{},
    activities: <OrderActivity[]>[],
    rateList: <OrderRate[]>[],
    autoConfirmTime: '0',
  }),
  getters: {
    deliveryList(): OrderActivity[] {
      return this.activities.filter((activity) => activity.type === ActivityType.DELIVERY)
    }
  },
  actions: {
    setOrder(order: Order) {
      this.order = order
      this.loadOrderActivities()
    },
    // setActivities(activities: OrderActivity[]) {
    //   this.activities = activities
    // },
    async loadOrderRate() {
      const res = await rateGetRateByOrderId(this.order.id)
      const data = responseUnwrapper(res)
      if (data) {
        this.rateList = data
      }
    },
    async loadOrderActivities() {
      const res = await activityGetActivities(this.order.id)
      const data = responseUnwrapper(res)
      if (data) {
        this.activities = data
        if (data.length > 0) {
          activityGetDeliveryAutoConfirmTime(data[0].id).then((res) => {
            const data = responseUnwrapper(res)
            if (data) {
              this.autoConfirmTime = data
            }
          })
        }
      }
    }
  }
})
