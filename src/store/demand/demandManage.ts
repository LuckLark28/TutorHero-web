import { defineStore } from 'pinia'
import type { Demand } from '@/model'
import { responseUnwrapper } from '@/utils'
import { demandGetDemandPage } from '@/api'


export const useDemandManageStore = defineStore({
  id: 'demandManage',
  state: () => ({
    tableData: <Demand[]>[],
    total: 0,
    currentPage: 1,
    pageSize: 15,
  }),
  getters: {},
  actions: {
    async loadTableData(status: number) {
      const res = await demandGetDemandPage(this.currentPage, this.pageSize, status)
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
  }
})
