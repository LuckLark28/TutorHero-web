import { defineStore } from 'pinia'
import type { Order, PageDTO, ServiceBasicInfo } from '@/model'
import type { OrderQueryDTO } from '@/api/order/dto'
import { serviceGetServicesPage } from '@/api'
import { responseUnwrapper } from '@/utils'

export const useGlobalSearchStore = defineStore({
  id: 'globalSearch',
  state: () => ({
    key: 'tutorNickname',
    query: '',
    services: <ServiceBasicInfo[]>[],
    total: '0',
    currentPage: 1,
    pageSize: 12
  }),
  getters: {},
  actions: {
    async loadQuery(key: string, query: string) {
      this.key = key
      this.query = query
      const res = await serviceGetServicesPage(this.currentPage, 12, {
        tutorNickname: query
      })
      const data = responseUnwrapper(res)
      if (data) {
        this.services = data.list
        this.total = data.total
      }
    },
  }
})
