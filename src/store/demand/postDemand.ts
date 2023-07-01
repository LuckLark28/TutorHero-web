import { defineStore } from 'pinia'
import { demandPostDemand } from '@/api'
import type { DemandDTO } from '@/api/order/dto'

export const usePostDemandStore = defineStore({
  id: 'postDemand',
  state: () => ({
    showPostDemandDialog: false,
    demandForm: <
      DemandDTO & {
        hasTimeLimit: boolean | undefined
        hasBudget: boolean | undefined
        id: string
      }
    >{
      businessType: '',
      courseCategoryId: '',
      description: '',
      fileUrl: [],
      hasTimeLimit: undefined,
      hasBudget: undefined,
      id: ''
    },
    currentStep: 0
  }),
  getters: {},
  actions: {
    async submit() {
      const res = await demandPostDemand({
        ...this.demandForm,
        courseCategoryId: this.demandForm.courseCategoryId[1]
      })
      return res
    }
  }
})
