export interface Demand {
  id: number
  userId: number

  // 服务类别
  category: string

  majorDirection: string[]

  universityId?: string
  courseCode?: string

  title: string
  detail: string

  timeToDeliver: number

  budget: number

  status?: string

  attachments: string[]
}

export interface BidOffer {

  offerId: number
  tutorId: number
  demandId: number

  price: number
  description: string
  timeToDeliver: number

  status: number
}
