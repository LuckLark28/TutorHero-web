import type { Attachment } from '@/model'

export interface BriefInformationForm {
  primaryCategory: string

  majorDirection: string[]

  universityId?: string
  courseCode?: string

  demandDetail: string

  attachments: string[]
}

export interface TimeAndBudgetForm {
  hasTimeLimit: boolean
  timeToDeliverTs: number
  hasBudget: boolean
  selectCurrency: string
  budget: number | undefined
}
