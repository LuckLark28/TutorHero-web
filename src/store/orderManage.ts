import { defineStore } from 'pinia'
import type { Order } from '@/model'
import type { OrderQueryDTO } from '@/api/order/dto'
import { orderGetOrderPage, orderGetOrderCount } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useOrderManageStore = defineStore({
  id: 'orderManage',
  state: () => ({
    tableData: <Order[]>[],
    total: 0,
    orderCount: <{ [key: number]: string }>{
      1: '0',
      2: '0',
      3: '0',
      4: '0'
    }
  }),
  getters: {},
  actions: {
    async loadTableData(pageNum: number, pageSize: number, query: OrderQueryDTO, isTutorView: boolean) {
      const res = await orderGetOrderPage(pageNum, pageSize, query, isTutorView)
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
