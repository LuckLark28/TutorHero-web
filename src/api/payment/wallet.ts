import type { ResponseWrapper, WalletAccount } from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function walletGetBalance(): Promise<ResponseWrapper<WalletAccount>> {
  return httpRequest.get({
    url: '/payment/wallet/'
  })
}

export function walletBalancePay(orderId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/pay',
    params: {
      orderId
    }
  })
}

export function walletMoreDemandPay(demandId: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/demand-pay',
    params: {
      demandId
    }
  })
}

export function walletWithdraw(amount: string): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/payment/wallet/withdraw',
    params: { amount }
  })
}

export function walletGetTopUpStatus(topUpOrderId: string): Promise<ResponseWrapper<boolean>> {
  return httpRequest.get({
    url: '/payment/wallet/top-up-status',
    params: { topUpOrderId }
  })
}
