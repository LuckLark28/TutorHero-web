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

export const BUSINESS_TYPE = [{
  label: '全部',
  value: '-1'
}, {
  label: '留学申请',
  value: 1
}, {
  label: '课程辅导',
  value: 2
}, {
  label: '作业辅导',
  value: 3
}]
