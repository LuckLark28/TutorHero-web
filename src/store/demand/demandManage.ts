import { defineStore } from 'pinia'
import type { Demand } from '@/model'
import { responseUnwrapper } from '@/utils'
import { demandGetDemandPage, demandGetDemandCount } from '@/api'

export const useDemandManageStore = defineStore({
  id: 'demandManage',
  state: () => ({
    tableData: <Demand[]>[],
    total: 0,
    currentPage: 1,
    pageSize: 20,
    demandCount: <string[]>['0', '0', '0', '0', '0'],
  }),
  getters: {},
  actions: {
    async loadTableData(statusStr: string) {
      const res = await demandGetDemandPage({
        pageNum: this.currentPage,
        pageSize: this.pageSize
      }, statusStr)
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
    async loadDemandCount() {
      const res = await demandGetDemandCount()
      const data = responseUnwrapper(res)
      if (data) {
        this.demandCount = data
      }
    },
  }
})
