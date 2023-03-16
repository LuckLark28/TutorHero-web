export interface TutorObject {
  tutorUuid: string
  nickname: string
  avatar: string
  biography: string
  highest_education: {
    university: string
    degree: string
    major: string
  }
  rate: {
    average_rate: number
    rate_cnt: number
  }
  tutor_rank: string
}
