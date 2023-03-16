export interface Demand {
  demandUuid?: string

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

export interface BriefInformationForm {
  primaryCategory: string

  majorDirection: Array<string>

  universityUuid?: string
  courseCode?: string

  demandDetail: string

  attachments: Array<String>
}

export interface TimeAndBudgetForm {
  hasTimeLimit: boolean
  timeToDeliverTs: number
  hasBudget: boolean
  selectCurrency: string
  budget: number | undefined
}
