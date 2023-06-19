import type {
  ResponseWrapper,
  TutorEducation,
  Tutor,
  CourseCategory,
  TutorStatisticsInfo
} from '@/model'
import { HTTPRequest } from '../request'
import type { TutorDTO, TutorEducationDTO } from './dto'

const httpRequest = new HTTPRequest({})

/**
 * tutor 保存自己的学历背景
 * @param payload
 * @returns
 */
export function tutorSaveTutorEducation(
  payload: TutorEducationDTO
): Promise<ResponseWrapper<TutorEducation>> {
  return httpRequest.post({
    url: '/user/tutor/tutor-education',
    data: payload
  })
}

/**
 * 获取 tutor 的学历背景
 * @param tutorId
 * @returns
 */
export function tutorGetTutorEducation(
  tutorId: string
): Promise<ResponseWrapper<TutorEducation[]>> {
  return httpRequest.get({
    url: '/user/ua/tutor/tutor-education-by-user',
    params: {
      tutorId
    }
  })
}

/**
 *
 */
export function tutorGetSelfTutorEducation(): Promise<ResponseWrapper<TutorEducation[]>> {
  return httpRequest.get({
    url: '/user/tutor/self-tutor-education',
  })
}

/**
 * 获取 tutor 的认证的最高学历背景
 * 如果学历都没有认证，则返回未认证的最高学历背景
 * @param tutorId
 * @returns
 */
export function tutorGetTutorHighestEducation(
  tutorId: string
): Promise<ResponseWrapper<TutorEducation>> {
  return httpRequest.get({
    url: '/user/ua/tutor/tutor-highest-education',
    params: {
      tutorId
    }
  })
}

/**
 * tutor 删除自己的学历背景
 * @param tutorEducationId
 * @returns
 */
export function tutorRemoveTutorEducation(
  tutorEducationId: string
): Promise<ResponseWrapper<String>> {
  return httpRequest.delete({
    url: '/user/tutor/tutor-education',
    params: {
      tutorEducationId
    }
  })
}

/**
 * tutor 保存自己的 profile
 * @param payload
 * @returns
 */
export function tutorSaveProfile(payload: TutorDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/user/tutor/save-profile',
    data: payload
  })
}

/**
 * 获取 tutor 的 profile
 * @param tutorId
 * @returns
 */
export function tutorGetProfile(tutorId: string): Promise<ResponseWrapper<Tutor>> {
  return httpRequest.get({
    url: '/user/ua/tutor/profile',
    params: { tutorId }
  })
}

/**
 * tutor 保存自己的真实姓名和专业能力
 * @param payload
 * @returns
 */
export function tutorSaveTutorNameAndAbilities(payload: TutorDTO): Promise<ResponseWrapper<Tutor>> {
  return httpRequest.post({
    url: '/user/tutor/save-tutor-name-and-abilities',
    data: payload
  })
}

/**
 * tutor 获取自己的专业能力
 * @returns
 */
export function tutorGetAbilities(tutorId: string): Promise<ResponseWrapper<CourseCategory[]>> {
  return httpRequest.get({
    url: '/user/ua/tutor/abilities',
    params: { tutorId }
  })
}

/**
 * tutor 获取自己的真实姓名
 * @returns
 */
export function tutorGetTutorName(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/user/tutor/tutor-name'
  })
}

/**
 * tutor 完成注册
 * @returns
 */
export function tutorFinishRegister(): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/user/tutor/become-tutor-finish'
  })
}

/**
 * 根据业务类别和专业方向获取推荐的 tutor
 * @param primaryCategory
 * @param majorDirection
 * @returns
 */
export function tutorGetTutorByCategory(
  primaryCategory: string,
  majorDirection: string
): Promise<ResponseWrapper<Tutor[]>> {
  return httpRequest.get({
    url: 'https://console-mock.apipost.cn/mock/031a2f63-35d7-46f5-8e6d-d958295f6d9a/demand/recommended_tutors',
    params: {
      primaryCategory,
      majorDirection
    }
  })
}

export function tutorGetTutorStatistics(
  tutorId: string
): Promise<ResponseWrapper<TutorStatisticsInfo>> {
  return httpRequest.get({
    url: '/user/ua/tutor/statistics',
    params: { tutorId }
  })
}

export function tutorGetInvited(invitationCode: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/user/tutor/invite',
    params: { invitationCode }
  })
}
