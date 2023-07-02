<template>
  <div style="margin-top: 5rem" v-loading="loadBalance">
    <h1>钱包余额: {{ currency(balance).format({ symbol: '¥' }) }}</h1>
    <h2>本次支付金额: {{ currencyFormat(paymentAmount) }}</h2>
    <el-button size="large" type="warning" @click="payByWallet">立刻支付</el-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { currencyFormat, responseUnwrapper } from '@/utils'
import { useWalletStore } from '@/store'
import { storeToRefs } from 'pinia'
import currency from 'currency.js'
import { ElMessage } from 'element-plus'

const props = defineProps({
  orderId: {
    type: String,
    required: true
  },
  paymentAmount: {
    type: currency,
    required: true
  },
  paymentApi: {
    type: Function,
    required: true
  }
})

const emits = defineEmits(['closePaymentDialog'])

const walletStore = useWalletStore()
const loadBalance = ref(true)
walletStore.loadBalance().then(() => {
  loadBalance.value = false
})
const { balance } = storeToRefs(walletStore)

const payByWallet = () => {
  if (balance.value.value < props.paymentAmount.value) {
    ElMessage.warning('余额不足, 请使用其他支付方式')
    return
  }
  props.paymentApi(props.orderId).then((res) => {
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
