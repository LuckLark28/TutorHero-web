import { defineStore } from 'pinia'
import { walletGetBalance, paymentGetBillList } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { WalletAccount, Bill } from '@/model'
import type { PaymentQueryDTO } from '@/api/payment/dto'
import currency from 'currency.js'


export const useWalletStore = defineStore({
  id: 'wallet',
  state: () => ({
    walletAccount: <WalletAccount>{},
    billList: <Bill[]>[],
    currentPage: 1,
    pageSize: 15,
    total: 0,
    searchOptions: <PaymentQueryDTO>{}
  }),
  getters: {
    balance(): currency {
      return currency(this.walletAccount.balance)
    }
  },
  actions: {
    async loadBalance() {
      const res = await walletGetBalance()
      const data = responseUnwrapper(res)
      if (data) {
          this.walletAccount = data
      }
    },
    async loadBillList() {
      console.log(this.searchOptions);

      const res = await paymentGetBillList(this.currentPage, this.pageSize, this.searchOptions)
      const data = responseUnwrapper(res)
      console.log(res);

      if (data) {
          this.billList = data.list
          this.total = parseInt(data.total)
      }
    }
  }
})
