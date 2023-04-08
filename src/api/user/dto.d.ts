import type { SystemTypeEnum } from "@/model"

export interface AuthDTO {
  email?: string
  phone?: string
  verificationCode?: string
  sysType: SystemTypeEnum
}
