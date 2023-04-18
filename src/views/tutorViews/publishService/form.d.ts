export interface ServicePricePackageForm {
  name: string
  detail: string
  deliveryTime: string
  price: string
  // 课程辅导相关的字段
  lessonCount?: number
  includingPlayback?: boolean
  isFreeAnswer?: boolean
  isCustomize?: boolean
  isExplainQuestion?: boolean
  // 文书申请相关的字段
  personalStatementCount?: number // ps
  resumeCount?: number // cv
  recommendLetterCount?: number // rl
  researchProposalCount?: number // 是否
  includingDraft?: boolean // 是否提供初稿
  revisionTimes?: number // 提供修改次数
  country?: string[]
  degree?: string[]
  // 作业辅导相关的字段
  homeworkCount?: number
  includingOriginal?: boolean // 是否提供原稿
  includingTutorial?: boolean // 是否提供讲解
}

export interface ServiceBasicInfoForm {
  title: string
  courseCategoryId: string
  searchTags: string[]
  businessType: string
  courseCategory: string
}
