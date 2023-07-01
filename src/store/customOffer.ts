import { defineStore } from 'pinia'
import { serviceGetSelfServiceGoods, customOfferUpdate } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { Demand, PricePackageExtraFields, ResponseWrapper, ServiceBasicInfo } from '@/model'
import { SERVICE_GOODS_STATUS } from '@/constants'
import type { CustomOfferDTO } from '@/api/order/dto'
import { createCustomOffer } from '@/api'
import { QuoteMessageType } from '@/config/im'
import type { CustomOffer } from '@/model'
import type { BaseMessage } from '@rongcloud/imlib-next'

interface FormCoreInstance {
  id?: string
  description: string
  timeToDeliver: string
  price: string
}

export const useCustomOfferStore = defineStore({
  id: 'customOfferStore',
  state: () => ({
    showCustomOfferDialog: false,
    serviceOptions: <ServiceBasicInfo[]>[],
    chosenService: <ServiceBasicInfo>{},
    targetUserId: '',
    demand: <Demand>{},
    form: <FormCoreInstance & PricePackageExtraFields>{
      description: '',
      timeToDeliver: '',
      price: '',
      // 文书申请相关的字段
      personalStatementCount: 0, // ps
      resumeCount: 0, // cv
      recommendLetterCount: 0, // rl
      researchProposalCount: 0, // RP
      includingDraft: false, // 是否提供初稿
      revisionTimes: 3, // 提供修改次数
      country: [],
      degree: '',
      // 课程辅导相关字段
      lessonCount: 0,
      includingPlayback: true,
      isFreeAnswer: true,
      isCustomize: true,
      isExplainQuestion: true,
      // 作业辅导相关字段
      homeworkCount: 0,
      includingOriginal: true,
      includingTutorial: true
    },
    currentStep: 0,
    customOfferMessage: <BaseMessage<CustomOffer>>{}
  }),
  getters: {},
  actions: {
    async fetchServiceOptions() {
      const res = await serviceGetSelfServiceGoods(SERVICE_GOODS_STATUS.ON_SALE)
      const data = responseUnwrapper(res)
      if (data) {
        if (this.demand.id) {
          this.serviceOptions = data.filter((e) => {
            return (
              e.businessType === this.demand.businessType &&
              e.courseCategoryId === this.demand.ability.id
            )
          })
        } else {
          this.serviceOptions = data
        }
      }
    },
    async submit() {
      const payload: CustomOfferDTO = {
        serviceGoodsId: this.chosenService.id,
        targetUserId: this.targetUserId,
        timeToDeliver: parseInt(this.form.timeToDeliver),
        price: this.form.price,
        businessType: this.chosenService.businessType,
        description: this.form.description
      }
      if (this.demand) {
        payload.demandId = this.demand.id
      }
      if (this.form.id) {
        payload.id = this.form.id
      }
      if (this.chosenService.businessType === '留学申请') {
        payload.extraFields = [
          {
            fieldKey: 'personalStatementCount',
            fieldValue: this.form.personalStatementCount + ''
          },
          {
            fieldKey: 'resumeCount',
            fieldValue: this.form.resumeCount + ''
          },
          {
            fieldKey: 'recommendLetterCount',
            fieldValue: this.form.recommendLetterCount + ''
          },
          {
            fieldKey: 'researchProposalCount',
            fieldValue: this.form.researchProposalCount + ''
          },
          {
            fieldKey: 'includingDraft',
            fieldValue: this.form.includingDraft + ''
          },
          {
            fieldKey: 'revisionTimes',
            fieldValue: this.form.revisionTimes + ''
          },
          {
            fieldKey: 'country',
            fieldValue: this.form.country!.join(',')
          },
          {
            fieldKey: 'degree',
            fieldValue: this.form.degree! as string
          }
        ]
      } else if (this.chosenService.businessType === '课程辅导') {
        payload.extraFields = [
          {
            fieldKey: 'lessonCount',
            fieldValue: this.form.lessonCount + ''
          },
          {
            fieldKey: 'includingPlayback',
            fieldValue: this.form.includingPlayback + ''
          },
          {
            fieldKey: 'isFreeAnswer',
            fieldValue: this.form.isFreeAnswer + ''
          },
          {
            fieldKey: 'isCustomize',
            fieldValue: this.form.isCustomize + ''
          },
          {
            fieldKey: 'isExplainQuestion',
            fieldValue: this.form.isExplainQuestion + ''
          }
        ]
      } else if (this.chosenService.businessType === '作业辅导') {
        payload.extraFields = [
          {
            fieldKey: 'homeworkCount',
            fieldValue: this.form.homeworkCount + ''
          },
          {
            fieldKey: 'includingOriginal',
            fieldValue: this.form.includingOriginal + ''
          },
          {
            fieldKey: 'includingTutorial',
            fieldValue: this.form.includingTutorial + ''
          }
        ]
      }
      let res: ResponseWrapper<CustomOffer> | undefined = undefined
      if (payload.id) {
        res = await customOfferUpdate(payload)
      } else {
        res = await createCustomOffer(payload)
      }
      const data = responseUnwrapper(res)
      if (data) {
        data.serviceGoodsBasicInfo = this.chosenService
        this.customOfferMessage = new QuoteMessageType(data)
      }
    }
  }
})
