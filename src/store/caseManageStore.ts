import { defineStore } from 'pinia'
import type { Case, PageDTO } from '@/model'
import type { OrderCaseQueryDTO } from '@/api/university/dto'
import { orderGetOrderPage, orderGetOrderCount } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useCaseManageStore = defineStore({
  id: 'caseManage',
  state: () => ({
    tableData: <Case[]>[],
    total: 0,
    currentPage: 1,
    orderCount: <{ [key: number]: string }>{
      1: '0',
      2: '0',
      3: '0',
      4: '0'
    }
  }),
  getters: {},
  actions: {
    async loadTableData(query: OrderCaseQueryDTO) {
      // const res = await orderGetOrderPage(pageDTO, query, isTutorView)
      // const data = responseUnwrapper(res)
      // if (data) {
      //   this.tableData = data.list
      //   this.total = parseInt(data.total)
      // }
    },
  }
})
