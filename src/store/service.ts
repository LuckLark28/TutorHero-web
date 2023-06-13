import type { ServiceBasicInfo } from '@/model'
import { defineStore } from 'pinia'
import { serviceGetServicesPage } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useServiceStore = defineStore({
  id: 'service',
  state: () => ({
    services: <ServiceBasicInfo[]>[],
    currentPage: 1,
    pageSize: 12,
    total: '0',
  }),
  getters: {
  },
  actions: {
    async loadData(currentPage: number, payload: object) {
      this.currentPage = currentPage
      const res = await serviceGetServicesPage(this.currentPage, this.pageSize, payload)
      console.log(res);
      const data = responseUnwrapper(res)
      if (data) {
        this.services = data.list
        this.total = data.total
      }
    },
  }
})
