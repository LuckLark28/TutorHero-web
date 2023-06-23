import { HTTPRequest } from '../request'
import type { Bid, PageWrapper, ResponseWrapper } from '@/model'
import type { BidDTO } from './dto'

const httpRequest = new HTTPRequest({})

/**
 * 用户发布需求
 * @param demandDTO 需求对象
 * @returns 需求的 id
 */
export function bidPostBid(bidDTO: BidDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/order/bid',
    data: bidDTO
  })
}

/**
 * tutor 获取他自己在某一个需求上的报价
 * @param demandId
 * @returns
 */
export function bidGetTutorBidOnDemand(demandId: string): Promise<ResponseWrapper<Bid>> {
  return httpRequest.get({
    url: '/order/bid/tutor-bid-by-demand',
    params: {
      demandId
    }
  })
}

export function bidGetBidsPageByTutor(pageNum: number, pageSize: number, bidStatus: number): Promise<ResponseWrapper<PageWrapper<Bid>>> {
  return httpRequest.get({
    url: '/order/bid/self-bids',
    params: {
      pageNum,
      pageSize,
      bidStatus
    }
  })
}

export function bidUpdateBid(bidDTO: BidDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/order/bid',
    data: bidDTO
  })
}

export function bidGetAllBidsOfDemand(demandId: string): Promise<ResponseWrapper<Bid[]>> {
  return httpRequest.get({
    url: '/order/bid/by-demand',
    params: {
      demandId
    }
  })
}

