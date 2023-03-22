import type { TutorObject } from './landing'

export interface Carousel {
  image_src: string
  redirect_url: string
}

export interface Service {
  service_uuid: string
  // 这个是主图的 url
  images: Array<string>

  service_video?: string

  service_title: string

  servic_description: string

  service_price: number

  service_category: string

  tutor: TutorObject

  rate: {
    average_rate: number
    rate_cnt: number
  }
}

export interface BreadScrumb {
  path: String
  title: String
}
