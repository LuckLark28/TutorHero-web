const PRICE_PACKAGE_EXTRA_FIELD_MAP = new Map()
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('includingDraft', '提供初稿')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('personalStatementCount', 'Personal Statement')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('recommendLetterCount', 'Recommend Letter')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('researchProposalCount', 'Research Proposal')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('resumeCount', 'CV/Resume')
export { PRICE_PACKAGE_EXTRA_FIELD_MAP }

export const EXTRA_FIELD_IN_NUMBER = [
  'personalStatementCount',
  'recommendLetterCount',
  'researchProposalCount',
  'resumeCount'
]

export const APPLICATION_EXTRA_FIELDS = [
  'includingDraft',
  'personalStatementCount',
  'recommendLetterCount',
  'researchProposalCount',
  'resumeCount'
]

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

export const degreeOptions = ['本科', '硕士', '博士']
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
  PAUSED: 5,
}
