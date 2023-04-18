import type { ServicePricePackage } from '@/model'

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
    basic?: ServicePricePackage
    standard?: ServicePricePackage
    premium?: ServicePricePackage
  }
}
