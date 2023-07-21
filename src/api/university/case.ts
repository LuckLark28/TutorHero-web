import { HTTPRequest } from '../request'
import type { CourseCategory, ResponseWrapper } from '@/model'
import type { OrderCaseDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function caseCreateNew(orderCase: OrderCaseDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/university/order-case',
    data: orderCase
  })
}
