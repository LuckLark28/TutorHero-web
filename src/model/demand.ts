export interface Demand {
  id: string
  userId: string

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

  offerId: string
  tutorId: string
  demandId: string

  price: number
  description: string
  timeToDeliver: number

  status: number
}
