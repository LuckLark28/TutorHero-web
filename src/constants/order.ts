export const OrderStatusEnum = {
  ALL: -1,
  WAIT_PAY: 0,
  PAID: 1,
  DELIVERED: 2,
  REVISION: 3,
  WAIT_RATE: 4,
  REFUND_START: 5,
  REFUND_SUCCESS: 6,
  TIME_OUT: 7,
  FINISHED: 8
}
export enum RateTypeEnum {
  AUTO = 0,
  FIRST = 1,
  SECOND = 2
}

export const enum CustomOfferStatus {
  WAITING_ACCEPT = '0',
  ACCEPTED = '1',
  TIME_OUT = '2',
  DECLINED = '3'
}
