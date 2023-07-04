<template>
  <div>
    <el-dialog
      :model-value="true"
      width="500px"
      title="钱包充值"
      align="center"
      center
      :close-on-click-modal="false"
      :show-close="false"
    >
      <div class="credit-info">
        <el-radio-group v-model="paymentMethod" size="large">
          <el-radio-button label="支付宝" />
          <el-radio-button label="微信" />
          <el-radio-button label="钱包余额" />
          <el-radio-button label="其他支付方式" />
          <!-- <el-radio-button label="银联" /> -->
          <!-- <el-radio-button label="Visa" /> -->
          <!-- <el-radio-button label="Paypal" /> -->
        </el-radio-group>
        <div style="margin-top: 2rem" v-loading="qrCodeLoading">
          <!-- <visaPay v-if="paymentMethod === 'Visa'" /> -->
          <iframe
            v-if="paymentMethod === '支付宝'"
            :srcdoc="payUrl"
            frameborder="0"
            scrolling="no"
            class="qr-code"
          />
          <qrcode-vue
            v-else-if="paymentMethod === '微信'"
            :value="payUrl"
            :size="250"
            class="qr-code"
          />
          <walletPay
            :order-id="demandId"
            :payment-amount="currency(20)"
            :payment-api="walletMoreDemandPay"
            v-else-if="paymentMethod === '钱包余额'"
            @close-payment-dialog="handleCloseDialog"
          />
          <otherPayment v-else-if="paymentMethod === '其他支付方式'" />
          <div v-else>
            <h2>请选择支付方式👆</h2>
          </div>
        </div>
      </div>
      <div style="display: flex; justify-content: center; margin-top: 2rem">
        <el-button @click="handleCloseDialog" size="large">取消支付</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { ref, watch, onUnmounted } from 'vue'
import { responseUnwrapper } from '@/utils'
import otherPayment from '@/views/customerViews/payment/otherPayment.vue'
import {
  paymentAliPayDemandPay,
  wechatPayDemandPay,
  demandGetDemand,
  walletMoreDemandPay
} from '@/api'
import QrcodeVue from 'qrcode.vue'
import walletPay from '@/views/customerViews/payment/walletPay.vue'
import currency from 'currency.js'

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog')
}

const props = defineProps({
  demandId: {
    type: String,
    required: true
  }
})

const paymentMethod = ref()
const payUrl = ref('')

let queryOrderStatusTimer = 0
const qrCodeLoading = ref(false)
watch(paymentMethod, (val) => {
  if (val === '支付宝') {
    qrCodeLoading.value = true
    paymentAliPayDemandPay(props.demandId).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        payUrl.value = data
        setTimeout(() => {
          qrCodeLoading.value = false
        }, 300)
        queryOrderStatusTimer = setInterval(() => {
          queryOrderStatus()
        }, 3000)
      }
    })
  } else if (val === '微信') {
    qrCodeLoading.value = true
    wechatPayDemandPay(props.demandId).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        payUrl.value = data
        qrCodeLoading.value = false
        queryOrderStatusTimer = setInterval(() => {
          queryOrderStatus()
        }, 3000)
      }
    })
  }
})

let retryCount = 0
const queryOrderStatus = () => {
  if (retryCount < 200) {
    demandGetDemand(props.demandId).then((res) => {
      const data = responseUnwrapper(res)
      if (data?.status === 'TutorHero 竞价中') {
        clearInterval(queryOrderStatusTimer)
        ElMessage.success('支付成功～')
        emits('closeDialog')
      }
    })
    retryCount++
  } else {
    clearInterval(queryOrderStatusTimer)
  }
}

onUnmounted(() => {
  clearInterval(queryOrderStatusTimer)
})
</script>

<style scoped lang="less">
.credit-info {
  text-align: center;
}

:deep(.el-dialog) {
  border-radius: 10px;
}
.qr-code {
  width: 250px;
  height: 250px;
  margin: 1rem auto;
}
</style>
