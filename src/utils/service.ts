import type { PricePackageExtraFields } from "@/model"

export function renderPriceExtraFields(businessType: string) {
  switch (businessType) {
    case '留学申请':
      return (item: PricePackageExtraFields) => {
        const res = []
        if (item.country?.length ?? 0 > 0) {
          res.push('可申请国家: ' + item.country!.join(', '))
        }
        if (item.degree?.length ?? 0 > 0) {
          res.push('可申请学位: ' + item.degree!.join(', '))
        }
        if (item.includingDraft) {
          res.push('提供初稿')
        }
        if (item.personalStatementCount ?? 0 > 0) {
          res.push(`${item.personalStatementCount!} 篇 Personal Statement`)
        }
        if (item.recommendLetterCount ?? 0 > 0) {
          res.push(`${item.recommendLetterCount!} 封推荐信`)
        }
        if (item.researchProposalCount ?? 0 > 0) {
          res.push(`${item.researchProposalCount!} 篇 Research Proposal`)
        }
        if (item.resumeCount ?? 0 > 0) {
          res.push(`${item.resumeCount!} 份 CV/Resume`)
        }
        return res
      }
    case '课程辅导':
      return (item: PricePackageExtraFields) => {
        const res = []
        if (item.lessonCount ?? 0 > 0) {
          res.push(`${item.lessonCount!} 小时课程辅导`)
        }
        if (item.includingPlayback) {
          res.push('提供课程回放')
        }
        if (item.isFreeAnswer) {
          res.push(`免费答疑`)
        }
        if (item.isCustomize) {
          res.push('定制化备课')
        }
        if (item.isExplainQuestion) {
          res.push('可以讲解习题')
        }
        return res
      }
    case '作业辅导':
    default:
    return (item: PricePackageExtraFields) => {
      const res = []
      if (item.homeworkCount ?? 0 > 0) {
        res.push(`${item.homeworkCount!} 份作业辅导`)
      }
      if (item.includingOriginal) {
        res.push('提供原稿')
      }
      if (item.includingTutorial) {
        res.push('提供讲解')
      }
      return res
    }
  }
}
