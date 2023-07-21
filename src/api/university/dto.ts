export interface OrderCaseQueryDTO {
  tutorId?: string
  universityId?: string
  businessType?: string
}

export interface OrderCaseDTO {
  id?: string
  description: string
  businessType: number
  universityId: string
  coursecategoryId: string
  lot: string
  files: string[]
}
