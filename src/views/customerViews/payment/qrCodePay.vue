<template>
  <div>
    <h1 v-if="showTitle">{{ type === 'alipay' ? '支付宝扫码一键支付' : '微信扫码一键支付' }}</h1>
    <h2>
      <el-checkbox v-model="balanceFirst" @change="handleBalanceFirstChange" />
      优先使用钱包余额: {{ currencyFormat(walletStore.balance) }}
    </h2>
    <h2 v-if="showTitle">
      本次支付金额:
      <span style="letter-spacing: 2px">{{ currencyFormat(amountToPay) }}</span>
    </h2>
    <div v-loading="loading">
      <iframe
        v-if="type === 'alipay'"
        :srcdoc="qrCodeHtml"
        frameborder="0"
        scrolling="no"
        class="qr-code"
      />
      <qrcode-vue v-else :value="qrCodeHtml" :size="250" class="qr-code" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { currencyFormat, responseUnwrapper } from '@/utils'
import { useWalletStore, usePaymentStore } from '@/store'
import { alipayTradePagePay, wxpayGetPayUrl, orderGetOrderPaidStatus } from '@/api'
import { ElMessage } from 'element-plus'
import QrcodeVue from 'qrcode.vue'
import { storeToRefs } from 'pinia'
import { CustomOfferStatus } from '@/constants'

const props = defineProps({
  type: {
    type: String,
    required: true
  },
  showTitle: {
    type: Boolean,
    default: true
  }
})

const emits = defineEmits(['closePaymentDialog'])

const walletStore = useWalletStore()
const paymentStore = usePaymentStore()
const { balanceFirst } = storeToRefs(paymentStore)

const qrCodeHtml = ref()
let queryOrderStatusTimer = 0

const loading = ref(true)
if (props.type === 'wechatPay') {
  wxpayGetPayUrl(paymentStore.orderInfo.id, balanceFirst.value).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      // 这里返回不是 html，而是一个 url
      qrCodeHtml.value = data
      loading.value = false
      queryOrderStatusTimer = setInterval(() => {
        queryOrderStatus()
      }, 3000)
    }
  })
} else {
  alipayTradePagePay(paymentStore.orderInfo.id, balanceFirst.value).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      qrCodeHtml.value = data
      loading.value = false
      queryOrderStatusTimer = setInterval(() => {
        queryOrderStatus()
      }, 3000)
    }
  })
}

const handleBalanceFirstChange = () => {
  if (paymentStore.customerViewPrice.subtract(walletStore.balance).value < 0) {
    balanceFirst.value = false
    ElMessage.warning('余额充足～请前往「钱包余额」进行支付～')
  }
}

const queryOrderStatus = () => {
  orderGetOrderPaidStatus(paymentStore.orderInfo.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      clearQueryOrderStatusTimer()
      ElMessage.success('支付成功～')
      paymentStore.customOffer.status = CustomOfferStatus.ACCEPTED
      emits('closePaymentDialog')
    }
  })
}

onUnmounted(() => {
  clearQueryOrderStatusTimer()
})

const clearQueryOrderStatusTimer = () => {
  clearInterval(queryOrderStatusTimer)
}

const amountToPay = computed(() => {
  if (balanceFirst.value) {
    return paymentStore.customerViewPrice.subtract(walletStore.balance)
  } else {
    return paymentStore.customerViewPrice
  }
})

if (paymentStore.customerViewPrice.subtract(walletStore.balance).value < 0) {
  balanceFirst.value = false
}

defineExpose({
  clearQueryOrderStatusTimer
})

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
