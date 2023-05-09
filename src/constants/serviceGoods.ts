const PRICE_PACKAGE_EXTRA_FIELD_MAP = new Map()
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('includingDraft', '提供初稿')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('personalStatementCount', '篇 Personal Statement')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('recommendLetterCount', '篇 Recommend Letter')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('researchProposalCount', '篇 Research Proposal')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('resumeCount', '篇 CV/Resume')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('lessonCount', '小时课程辅导')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('includingPlayback', '视频回放')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('isFreeAnswer', '免费答疑')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('isCustomize', '定制化备课')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('isExplainQuestion', '可以讲题')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('homeworkCount', '次作业辅导')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('includingOriginal', '提供原稿')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('includingTutorial', '提供讲解')
export { PRICE_PACKAGE_EXTRA_FIELD_MAP }

export const EXTRA_FIELD_IN_NUMBER = [
  'personalStatementCount',
  'recommendLetterCount',
  'researchProposalCount',
  'resumeCount',
  'lessonCount',
  'homeworkCount'
]

export const APPLICATION_EXTRA_FIELDS = [
  'includingDraft',
  'personalStatementCount',
  'recommendLetterCount',
  'researchProposalCount',
  'resumeCount'
]

export const TUTORIAL_EXTRA_FIELDS = [
  'lessonCount',
  'includingPlayback',
  'isFreeAnswer',
  'isCustomize',
  'isExplainQuestion'
]

export const HOMEWORK_EXTRA_FIELDS = ['homeworkCount', 'includingOriginal', 'includingTutorial']

export const countryOptions = [
  '美国',
  '英国',
  '加拿大',
  '澳大利亚',
  '新西兰',
  '日本',
  '香港',
  '台湾',
  '韩国',
  '新加坡',
  '马来西亚',
  '其他'
]

export const degreeOptions = ['本科', '硕士', '博士', '硕博']
export const deliveryTimeOptions = [
  {
    label: '1天',
    value: 1
  },
  {
    label: '2天',
    value: 2
  },
  {
    label: '3天',
    value: 3
  },
  {
    label: '4天',
    value: 4
  },
  {
    label: '5天',
    value: 5
  },
  {
    label: '7天',
    value: 7
  },
  {
    label: '10天',
    value: 10
  },
  {
    label: '14天',
    value: 14
  },
  {
    label: '30天',
    value: 30
  },
  {
    label: '60天',
    value: 60
  }
]

export const SERVICE_GOODS_STATUS = {
  DRAFT: 0,
  AUDITING: 1,
  ON_SALE: 2,
  REJECTED: 3,
  VIOLATION: 4,
  PAUSED: 5
}

export const SERVICE_TYPE_URL_MAP = {
  留学申请: '/application',
  课程辅导: '/tutorial',
  作业辅导: '/homework'
}

export const URL_SERVICE_TYPE_MAP = {
  '/application': '留学申请',
  '/tutorial': '课程辅导',
  '/homework': '作业辅导'
}

export const SERVICE_TYPE_NUMBER_MAP = {
  留学申请: 1,
  课程辅导: 2,
  作业辅导: 3
}

export const NUMBER_SERVICE_TYPE_MAP = {
  1: '留学申请',
  2: '课程辅导',
  3: '作业辅导'
}
