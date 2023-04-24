import type { ResponseWrapper, TutorEducation, Tutor, CourseCategory } from '@/model'
import { HTTPRequest } from '../request'
import type { TutorDTO, TutorEducationDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function tutorSaveTutorEducation(
  payload: TutorEducationDTO
): Promise<ResponseWrapper<TutorEducation>> {
  return httpRequest.post({
    url: '/tutor/tutor-education',
    data: payload
  })
}

export function tutorGetTutorEducation(tutorId?: string): Promise<ResponseWrapper<TutorEducation[]>> {
  return httpRequest.get({
    url: '/tutor/tutor-education-by-user',
    params: {
      tutorId
    }
  })
}

export function tutorGetTutorHighestEducation(tutorId?: string): Promise<ResponseWrapper<TutorEducation>> {
  return httpRequest.get({
    url: '/tutor/tutor-highest-education',
    params: {
      tutorId
    }
  })
}

export function tutorRemoveTutorEducation(
  tutorEducationId: string
): Promise<ResponseWrapper<String>> {
  return httpRequest.delete({
    url: '/tutor/tutor-education',
    params: {
      tutorEducationId
    }
  })
}

export function tutorSaveProfile(payload: TutorDTO): Promise<ResponseWrapper<Tutor>> {
  return httpRequest.post({
    url: '/tutor/save-profile',
    data: payload
  })
}

export function tutorGetProfile(
  tutorId: string | undefined
): Promise<ResponseWrapper<Tutor>> {
  return httpRequest.get({
    url: '/tutor',
    params: tutorId ? { tutorId } : {}
  })
}

export function tutorSaveTutorNameAndAbilities(payload: TutorDTO): Promise<ResponseWrapper<Tutor>> {
  return httpRequest.post({
    url: '/tutor/save-tutor-name-and-abilities',
    data: payload
  })
}

export function tutorGetSelfAbilities(): Promise<ResponseWrapper<CourseCategory[]>> {
  return httpRequest.get({
    url: '/tutor/abilities'
  })
}

export function tutorGetTutorName(): Promise<ResponseWrapper<string>> {
  return httpRequest.get({
    url: '/tutor/tutor-name'
  })
}

export function tutorFinishRegister(): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/tutor/become-tutor-finish'
  })
}
