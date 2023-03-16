export interface ResponseWrapper<T = any> {
  data?: T
  rc: number
  message?: string
}

export interface University {
  university_uuid: string
  chinese_name: string
  english_name: string
}
