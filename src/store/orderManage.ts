import { defineStore } from 'pinia'
import type { Order } from '@/model'
import { orderGetOrderPage } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useOrderManageStore = defineStore({
  id: 'orderManage',
  state: () => ({
    tableData: <Order[]>[],
    total: 0,
    orderCount: {

    }
  }),
  getters: {
  },
  actions: {
    async loadTableData(pageNum: number, pageSize: number, query: object, isTutorView: boolean) {
      const res = await orderGetOrderPage(pageNum, pageSize, query, isTutorView);
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
  }
})
