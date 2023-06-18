export declare interface CustomOfferDTO {
  serviceGoodsId: string
  targetUserId: string
  timeToDeliver: number
  price: string
  businessType: string
  description: string

  extraFields?: CustomOfferExtraFieldsDTO[]
}

export declare interface CustomOfferExtraFieldsDTO {
  fieldKey: string
  fieldValue: string
}

export declare interface OrderDTO {
  demandId?: string
  offerId?: string
  customerId: string
  tutorId: string
  timeToDeliver: number
  price: string
}

export declare interface OrderQueryDTO {
  status: number[]
  customerId?: string
  tutorId?: string
  timeToDeliverFrom?: string
  timeToDeliverTo?: string
  timeCreatedFrom?: string
  timeCreatedTo?: string
}

export declare interface OrderRateDTO {
  id?: string

  orderId: string
  serviceGoodsId: string
  customerId: string
  tutorId: string
  score: number
  breakdownScore: number[]
  content: string
  images: string[]
}
