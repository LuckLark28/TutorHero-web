<template>
  <div style="margin-top: 5rem">
    <h1>钱包余额: {{ currency(balance).format({ symbol: '¥' }) }}</h1>
    <h2>本次支付金额: {{ currencyFormat(paymentStore.customerViewPrice) }}</h2>
    <el-button size="large" type="warning" @click="payByWallet">立刻支付</el-button>
  </div>
</template>

<script setup lang="ts">
import { currencyFormat, responseUnwrapper } from '@/utils'
import { useWalletStore, usePaymentStore } from '@/store'
import { storeToRefs } from 'pinia'
import currency from 'currency.js'
import { ElMessage } from 'element-plus'
import { paymentPayByWallet } from '@/api'

const emits = defineEmits(['closePaymentDialog'])

const walletStore = useWalletStore()
const paymentStore = usePaymentStore()
const { balance } = storeToRefs(walletStore)

const payByWallet = () => {
  if (balance.value.value < paymentStore.customerViewPrice.value) {
    ElMessage.warning('余额不足, 请使用其他支付方式')
    return
  }
  paymentPayByWallet(paymentStore.orderInfo.id).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      ElMessage.success('支付成功')
      walletStore.loadBalance()
      emits('closePaymentDialog')
    }
  })
}

</script>

<style scoped lang="less"></style>
