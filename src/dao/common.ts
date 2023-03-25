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

export interface Tutor {
  tutorUuid: string
  nickname: string
  avatar: string
  biography: string
  highest_education: {
    university: string
    degree: string
    major: string
  }
  rate: {
    average_rate: number
    rate_cnt: number
  }
  tutor_rank: string
}


export interface Service {
  serviceUuid: string
  // 这个是主图的 url
  images: Array<string>

  serviceVideo?: string

  serviceTitle: string

  serviceDescription: string

  servicePrice: number

  serviceCategory: string

  tutor: Tutor

  rate: {
    average_rate: number
    rate_cnt: number
  }
}

export interface Demand {
  demandId?: string

  // 服务类别
  primaryCategory: string

  majorDirection: Array<string>

  universityUuid?: string
  courseCode?: string

  demandDetail: string

  timeToDeliverTs: number
  timeToDeliverStr?: string

  budget: number

  demandStatus?: string

  attachments: Array<String>
}

export interface Order {
  orderId: string
  serviceUuid: string
  demandId: string

  timeToDeliverStr: string
  timeToDeliver: number

  totalPrice: number

  orderStatus: string

}

export interface User {
  userUuid: string,
  email?: string,
  phone?: string,
  wx_open_id?: string,
  wx_union_id?: string,

  nickname: string,
  avatar: string,

  isTutor: boolean,
  biography: string,
  ability?: Array<string>
}
