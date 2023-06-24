import { defineStore } from 'pinia'
import type { CustomOffer } from '@/model'
import {  } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useBidManageStore = defineStore({
  id: 'bidManage',
  state: () => ({
    tableData: <CustomOffer[]>[],
    total: 0,
    currentPage: 1,
    pageSize: 15,
  }),
  getters: {},
  actions: {
    async loadTableData(status: number) {
      // const res = await bidGetBidsPageByTutor(this.currentPage, this.pageSize, status)
      // const data = responseUnwrapper(res)
      // if (data) {
      //   this.tableData = data.list
      //   this.total = parseInt(data.total)
      // }
    },
  }
})
