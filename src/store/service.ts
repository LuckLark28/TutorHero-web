import type { ServiceBasicInfo } from '@/model'
import { defineStore } from 'pinia'
import { serviceGetServicesPage } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { ServiceQueryDTO } from '@/api/service/dto'

export const useServiceStore = defineStore({
  id: 'service',
  state: () => ({
    services: <ServiceBasicInfo[]>[],
    total: '0'
  }),
  getters: {},
  actions: {
    async loadData(currentPage: number, payload: ServiceQueryDTO) {
      const res = await serviceGetServicesPage(currentPage, 12, payload)
      const data = responseUnwrapper(res)
      if (data) {
        this.services = data.list
        this.total = data.total
      }
    }
  }
})
