import { defineStore } from 'pinia'
import { orderGetOrderPage, orderGetOrderCount } from '@/api'
import type { DemandDTO } from '@/api/order/dto'
import { responseUnwrapper } from '@/utils'

export const usePostDemandStore = defineStore({
  id: 'postDemand',
  state: () => ({
    showPostDemandDialog: false,
    demandForm: <DemandDTO & {
      hasTimeLimit: boolean | undefined
      hasBudget: boolean | undefined
      id: string
    }>{
      businessType: '',
      courseCategoryId: '',
      description: '',
      fileUrl: [],
      hasTimeLimit: undefined,
      hasBudget: undefined,
      id: '',
    },
    currentStep: 0,
  }),
  getters: {},
  actions: {
  }
})
