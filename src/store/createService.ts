import type { ServiceBasicInfoForm } from '@/views/tutorViews/publishService/form'
import type { SingleServicePricePackage } from '@/model'
import { defineStore } from 'pinia'
import type { ServiceDTO } from '@/api/service/dto'

export const useCreateServiceStore = defineStore({
  id: 'createService',
  state: () => ({
    service: <ServiceDTO & { courseCategory: string }>{
      title: '',
      courseCategoryId: '',
      courseCategory: '',
      searchTags: [],
      businessType: '',
      pricePackage: {},
      description: '',
      images: []
    },
    serviceGoodsId: <string>''
  }),
  getters: {
    basicInfo(): ServiceBasicInfoForm {
      const { title, courseCategoryId, courseCategory, searchTags, businessType } = this.service
      return {
        title,
        courseCategoryId,
        courseCategory,
        searchTags,
        businessType
      }
    },
    pricePackage(): {
      basic?: SingleServicePricePackage
      standard?: SingleServicePricePackage
      premium?: SingleServicePricePackage
    } {
      return {
        basic: this.service.pricePackage.basic,
        standard: this.service.pricePackage.standard,
        premium: this.service.pricePackage.premium
      }
    },
    description(): {
      description: string
      images: string[]
    } {
      return {
        description: this.service.description,
        images: this.service.images
      }
    }
  },
  actions: {
    setBasicInfo(payload: ServiceBasicInfoForm) {
      this.service.businessType = payload.businessType
      this.service.courseCategoryId = payload.courseCategoryId
      this.service.courseCategory = payload.courseCategory
      this.service.searchTags = payload.searchTags
      this.service.title = payload.title
    },
    setPricePackage(payload: {
      basic: SingleServicePricePackage
      standard?: SingleServicePricePackage
      premium?: SingleServicePricePackage
    }) {
      this.service.pricePackage.basic = payload.basic
      this.service.pricePackage.standard = payload.standard
      this.service.pricePackage.premium = payload.premium
    },
    setDescription(payload: { description: string; images: string[] }) {
      this.service.description = payload.description
      this.service.images = payload.images
    },
    setServiceGoodsId(payload: string) {
      this.serviceGoodsId = payload
    }
  }
})
