import type { SingleServicePricePackage } from '@/model'

export interface ServiceDTO {
  id?: string
  title: string
  description: string
  images: string[]
  video?: string
  courseCategoryId: string
  searchTags: string[]
  businessType: string

  pricePackage: {
    basic?: SingleServicePricePackage
    standard?: SingleServicePricePackage
    premium?: SingleServicePricePackage
  }
}

export interface ServiceQueryDTO {
  businessType?: number
  applicationCountry?: string[]
  courseCategoryId?: string[]
  budgetFrom?: number
  budgetTo?: number
  deliveryTime?: number
  language?: string
  tutorNickname?: string
}
