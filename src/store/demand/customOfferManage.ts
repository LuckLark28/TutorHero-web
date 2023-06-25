import { defineStore } from 'pinia'
import type { CustomOffer } from '@/model'
import { customOfferGetSelf } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useCustomOfferManageStore = defineStore({
  id: 'customOfferManage',
  state: () => ({
    tableData: <CustomOffer[]>[],
    total: 0,
    currentPage: 1,
    pageSize: 15,
  }),
  getters: {},
  actions: {
    async loadTableData(status: number) {
      const res = await customOfferGetSelf(this.currentPage, this.pageSize, status)
      console.log(res);
      const data = responseUnwrapper(res)
      if (data) {
        this.tableData = data.list
        this.total = parseInt(data.total)
      }
    },
  }
})
