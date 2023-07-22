import { defineStore } from 'pinia'
import type { Case } from '@/model'
import type { OrderCaseQueryDTO } from '@/api/university/dto'
import { caseGetSelfPage } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useCaseManageStore = defineStore({
  id: 'caseManage',
  state: () => ({
    tableData: <Case[]>[],
    total: 0,
    currentPage: 1,
  }),
  getters: {},
  actions: {
    async loadTableData(query: OrderCaseQueryDTO) {
      const res = await caseGetSelfPage(this.currentPage, 8, query)
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
  }
})
