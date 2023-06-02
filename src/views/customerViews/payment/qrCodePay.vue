<template>
  <div>
    <!-- <h3>
      <el-checkbox v-model="balanceFirst" @change="handleBalanceFirstChange" />
      优先使用钱包余额: {{ currencyFormat(balance) }}
    </h3> -->
    <h1>支付宝扫码一键支付</h1>
    <h2>
      本次支付金额:
      <span style="letter-spacing: 2px">{{ currencyFormat(amountToPay) }}</span>
    </h2>
    <iframe :srcdoc="qrCodeHtml" frameborder="0" scrolling="no" class="qr-code" />
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { currencyFormat, responseUnwrapper } from '@/utils'
import { useWalletStore, usePaymentStore } from '@/store'
import { alipayTradePagePay, orderGetOrderPaidStatus } from '@/api'
import { ElMessage } from 'element-plus'
import * as RongIMLib from '@rongcloud/imlib-next'

defineProps({
  type: {
    type: String,
    required: true
  },
})

const emits = defineEmits(['closePaymentDialog'])

const walletStore = useWalletStore()
const paymentStore = usePaymentStore()
// const { balance } = storeToRefs(walletStore)
const balanceFirst = ref(true)

const qrCodeHtml = ref('')
let queryOrderStatusTimer = 0

alipayTradePagePay(paymentStore.orderInfo.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    qrCodeHtml.value = data
    queryOrderStatusTimer = setInterval(() => {
      queryOrderStatus()
    }, 3000)
  }
})

const queryOrderStatus = () => {
  orderGetOrderPaidStatus(paymentStore.orderInfo.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      clearInterval(queryOrderStatusTimer)
      ElMessage.success('支付成功～')
      // 如果来自 offer，需要更新 offer 状态，不然聊天室里面的 offer 状态不会更新
      if (paymentStore.customOfferMessage) {
        RongIMLib.updateMessageExpansion({ orderStatus: '1' }, paymentStore.customOfferMessage)
        paymentStore.customOfferMessage.expansion!.orderStatus = '1'
      }
      emits('closePaymentDialog')
    }
  })
}

onUnmounted(() => {
  clearInterval(queryOrderStatusTimer)
})

const amountToPay = computed(() => {
  return paymentStore.customerViewPrice.subtract(balanceFirst.value ? walletStore.balance : 0)
})

// if (paymentStore.customerViewPrice.subtract(walletStore.balance).value < 0) {
//   balanceFirst.value = false
// }

// const handleBalanceFirstChange = () => {
//   if (paymentStore.customerViewPrice.subtract(walletStore.balance).value < 0) {
//     balanceFirst.value = false
//     ElMessage.warning('余额充足～请前往「钱包余额」进行支付～')
//   }
// }
</script>

<style scoped lang="less">
h1 {
  margin-top: 2rem;
}
.qr-code {
  width: 250px;
  height: 250px;
  margin: 1rem auto;
}
</style>
