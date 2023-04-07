
export interface UniversityBasicInfo {
  id: number
  chinese_name: string
  english_name: string
}

export interface University {
  id: number
  chinese_name: string
  english_name: string

  weisite?: string
  address?: string
  logo?: string
  introduction?: string
  qsRank?: number
  city?: string
  province?: string
  country?: string
  emailDomain?: string
}
