import { defineStore } from 'pinia'
import type { Order, OrderActivity, OrderRate } from '@/model'
import { ActivityType } from '@/constants/activity'
import { rateGetRateByOrderId, activityGetActivities, orderGetAutoConfirmTime } from '@/api'
import { responseUnwrapper } from '@/utils'
import moment from 'moment'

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
    },
    timelineActivityList(): {
      date: string,
      activities: OrderActivity[],
    }[] {
      const hashMap = new Map()
        this.activities.forEach(e => {
          const date = moment(parseInt(e.timeCreated) * 1000).format('YYYY-MM-DD')
          // console.log(new Date(e.timeCreated).toLocaleDateString())
          const list = hashMap.get(date) ?? []
          list.push(e)
          hashMap.set(date, list)
        })
        const res: {
          date: string,
          activities: OrderActivity[],
        }[] = []
        hashMap.forEach((value, key) => {
          console.log(value);

          res.push({
            date: key,
            activities: value
          })
        })
        return res
    }
  },
  actions: {
    setOrder(order: Order) {
      this.order = order
      this.loadOrderActivities()
      if (order.status === '交付待确认') {
        this.loadOrderRate()
      }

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
      }
    },
    async loadAutoConfirmTime() {
      const res = await orderGetAutoConfirmTime(this.order.id)
      const data = responseUnwrapper(res)
      if (data) {
        this.autoConfirmTime = data
      }
    }
  }
})
