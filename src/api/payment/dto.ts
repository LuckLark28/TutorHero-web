import type { PaymentTypeEnum } from '@/constants/wallet'

export interface PaymentQueryDTO {
  timeCreatedFrom?: number
  timeCreatedTo?: number
  paymentType?: PaymentTypeEnum
}
