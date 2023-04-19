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
