import { defineStore } from 'pinia'
import type { Order, PageDTO } from '@/model'
import type { OrderQueryDTO } from '@/api/order/dto'
import { orderGetOrderPage, orderGetOrderCount } from '@/api'
import { responseUnwrapper } from '@/utils'
import { OrderStatusEnum } from '@/constants'

export const useOrderManageStore = defineStore({
  id: 'orderManage',
  state: () => ({
    tableData: <Order[]>[],
    total: 0,
    orderCount: <{ [key: number]: string }>{
      1: '0', // 进行中
      2: '0', // 交付待确认
      3: '0', // 待修改
      4: '0' // 待评价
    }
  }),
  getters: {},
  actions: {
    async loadTableData(pageDTO: PageDTO, query: OrderQueryDTO, isTutorView: boolean) {
      const res = await orderGetOrderPage(pageDTO, query, isTutorView)
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
    async loadOrderCount(isTutor: boolean) {
      const res = await orderGetOrderCount(isTutor)
      const data = responseUnwrapper(res)
      if (data) {
        this.orderCount = data
      }
    }
  }
})
