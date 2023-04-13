import type { TutorBasicInfo } from './tutor'
import type { CourseCategory } from './university'

export interface Service {
  id: string
  tutorBasicInfo?: TutorBasicInfo
  // 这个是主图的 url

  title: string
  description: string
  price: number
  images: string[]
  video?: string
  courseCategory: CourseCategory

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
