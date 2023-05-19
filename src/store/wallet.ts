import currency from 'currency.js'
import { defineStore } from 'pinia'

export const useWalletStore = defineStore({
  id: 'wallet',
  state: () => ({
    balance: currency(0),
  }),
  getters: {
  },
  actions: {
    setBalance(balance: currency) {
      this.balance = balance
    },
  }
})
