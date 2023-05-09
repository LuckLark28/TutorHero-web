import type { CustomOffer, ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'
import type { CustomOfferDTO } from './dto'

const httpRequest = new HTTPRequest({})

export function createCustomOffer(
  data: CustomOfferDTO
): Promise<ResponseWrapper<CustomOffer>> {
  return httpRequest.post({
    url: '/order/custom-offer',
    data
  })
}

export type { CustomOfferDTO }
