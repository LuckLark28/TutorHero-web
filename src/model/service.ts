import type { TutorBasicInfo } from './tutor'

export interface Service {
  id: string
  tutorId: string
  // 这个是主图的 url
  images: string[]

  serviceVideo?: string

  serviceTitle: string

  serviceDescription: string

  servicePrice: number

  serviceCategory: string

  tutor?: TutorBasicInfo

  averageRate?: number
  rateCount?: number

  timeCreated?: number // 时间戳
}

export interface ServiceBasicInfo {
  id: string
  tutorId: string
  mainImage: string
  title: string
}

/**
 * 服务的案例
 */
export interface ServiceCase {
  id: string
  serviceId: string
  title: string
  description: string
  images: string[]
}
