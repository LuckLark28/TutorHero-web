import { HTTPRequest } from '../request'
import type { CourseCategory, ResponseWrapper, UniversityBasicInfo } from '@/model'

const httpRequest = new HTTPRequest({})

export function universityGetAllUniversityList(
  query: string
): Promise<ResponseWrapper<UniversityBasicInfo[]>> {
  return httpRequest.get({
    url: '/university/list-basic-info',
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

export function universityGetAllCourseCategories(): Promise<ResponseWrapper<CourseCategory[]>> {
  return httpRequest.get({
    url: '/university/course-category/tree'
  })
}
