import { HTTPRequest } from '../request'
import type { ResponseWrapper, UniversityBasicInfo } from '@/model'

export * from './courseCategory'

const httpRequest = new HTTPRequest({})

export function universityGetAllUniversityList(
  query: string
): Promise<ResponseWrapper<UniversityBasicInfo[]>> {
  return httpRequest.get({
    url: '/university/list-basic-info-by-name',
    params: {
      name: query
    }
  })
}

export function universityGetBasicInfo(
  universityId: string
): Promise<ResponseWrapper<UniversityBasicInfo>> {
  return httpRequest.get({
    url: `/university/basic-info`,
    params: {
      universityId
    }
  })
}
