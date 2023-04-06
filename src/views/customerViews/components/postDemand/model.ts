import type { Attachment } from "@/dao"

export interface BriefInformationForm {
  primaryCategory: string

  majorDirection: Array<string>

  universityUuid?: string
  courseCode?: string

  demandDetail: string

  attachments: Array<Attachment>
}

export interface TimeAndBudgetForm {
  hasTimeLimit: boolean
  timeToDeliverTs: number
  hasBudget: boolean
  selectCurrency: string
  budget: number | undefined
}
