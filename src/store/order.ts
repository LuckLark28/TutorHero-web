import { defineStore } from 'pinia'
import type { Order, OrderActivity } from '@/model'
import { ActivityType } from '@/constants/activity'

export const useOrderStore = defineStore({
  id: 'order',
  state: () => ({
    order: <Order>{},
    activities: <OrderActivity[]>[]
  }),
  getters: {
    deliveryList(): OrderActivity[] {
      return this.activities.filter(activity => activity.type === ActivityType.DELIVERY)
    }
  },
  actions: {
    setOrder(order: Order) {
      this.order = order;
    },
    setActivities(activities: OrderActivity[]) {
      this.activities = activities
    }
  }
})
