import type {
  PageWrapper,
  ResponseWrapper,
  Service,
  ServiceBasicInfo,
  ServicePricePakcages,
  ServiceRateStatistics
} from '@/model'
import { HTTPRequest } from '../request'
import type { ServiceDTO, ServiceQueryDTO } from './dto'

const httpRequest = new HTTPRequest({})

/**
 * tutor 新建保存服务商品
 * @param payload 需要保存的服务商品
 * @returns
 */
export function serviceSaveServiceGoods(payload: ServiceDTO): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/service/save',
    data: payload
  })
}

/**
 * 发布服务商品，发布后需要后台做审核
 * @param serviceGoodsId
 * @returns
 */
export function servicePublishGoods(serviceGoodsId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/service/publish',
    params: { id: serviceGoodsId }
  })
}

/**
 * 拿到某一个 tutor 用户的在售服务商品
 * @param tutorId
 * @param status 服务商品的状态，@see SERVICE_GOODS_STATUS
 * @returns
 */
export function serviceGetServiceGoodsByTutor(
  tutorId: string
): Promise<ResponseWrapper<ServiceBasicInfo[]>> {
  return httpRequest.get({
    url: '/service/ua/list-by-tutor',
    params: { status, tutorId }
  })
}

/**
 * 拿到某一个 tutor 自己的所有服务商品
 * @param tutorId
 * @param status 服务商品的状态，@see SERVICE_GOODS_STATUS
 * @returns
 */
export function serviceGetSelfServiceGoods(
  status?: number
): Promise<ResponseWrapper<ServiceBasicInfo[]>> {
  return httpRequest.get({
    url: '/service/list-by-tutor',
    params: { status }
  })
}

/**
 * 根据 id 拿到服务商品的详情
 * @param serviceGoodsId
 * @returns
 */
export function serviceGetServiceGoods(serviceGoodsId: string): Promise<ResponseWrapper<Service>> {
  return httpRequest.get({
    url: '/service/ua',
    params: { id: serviceGoodsId }
  })
}

/**
 * 暂停已经上架的服务
 * @param serviceGoodsId
 * @returns
 */
export function servicePauseGoods(serviceGoodsId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/service/pause',
    params: { id: serviceGoodsId }
  })
}

/**
 * 重新上架已经暂停的服务，这个上架不需要审核
 * @param serviceGoodsId
 * @returns
 */
export function serviceOnSaleGoods(serviceGoodsId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/service/on-sale',
    params: { id: serviceGoodsId }
  })
}

/**
 * 拿到用户的首页推荐商品
 */
export function serviceGetHomeRecommendedService(
  businessType: string
): Promise<ResponseWrapper<ServiceBasicInfo[]>> {
  return httpRequest.get({
    url: '/service/ua/home-recommend',
    params: { businessType }
  })
}

/**
 * 根据课程分类和业务类型拿到推荐的服务商品
 * @param courseCategoryId
 * @param businessType
 * @returns
 */
export function serviceGetRecommendedServiceByCourseCategoryAndBusinessType(
  courseCategoryId: string,
  businessType: string
): Promise<ResponseWrapper<ServiceBasicInfo[]>> {
  return httpRequest.get({
    url: '/service/ua/list-by-course-category-and-business-type',
    params: {
      courseCategoryId,
      businessType
    }
  })
}

export function serviceGetServicesPage(
  pageNum: number,
  pageSize: number,
  payload: ServiceQueryDTO
): Promise<ResponseWrapper<PageWrapper<ServiceBasicInfo>>> {
  return httpRequest.get({
    url: '/service/ua/service-page',
    params: { pageNum, pageSize, ...payload }
  })
}

/**
 * 拿到服务商品对应的报价套餐
 * @param serviceGoodsId 服务商品的 id
 * @returns
 */
export function serviceGetPricePackages(
  serviceGoodsId: string
): Promise<ResponseWrapper<ServicePricePakcages>> {
  return httpRequest.get({
    url: '/service/ua/price-package',
    params: { serviceGoodsId }
  })
}

export function serviceGetServiceRateStatistics(
  serviceGoodsId: string
): Promise<ResponseWrapper<ServiceRateStatistics>> {
  return httpRequest.get({
    url: '/service/ua/service-statistics',
    params: { serviceGoodsId }
  })
}
