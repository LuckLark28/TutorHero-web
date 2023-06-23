import { defineStore } from 'pinia'
import type { Demand } from '@/model'
import { responseUnwrapper } from '@/utils'
import { demandGetTutorGlobalDemands } from '@/api'
import type { DemandQueryDTO } from '@/api/order/dto'


export const useGlobalDemandStore = defineStore({
  id: 'globalDemand',
  state: () => ({
    tableData: <Demand[]>[],
    total: 0,
    currentPage: 1,
    pageSize: 15,
  }),
  getters: {},
  actions: {
    async loadTableData(query: DemandQueryDTO) {
      const res = await demandGetTutorGlobalDemands(this.currentPage, this.pageSize, query)
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
  }
})
