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
