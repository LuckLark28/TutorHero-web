<template>
  <div>
    <el-dialog
      :model-value="true"
      width="500px"
      title="钱包充值"
      align="center"
      :close-on-click-modal="false"
      :show-close="false"
    >
      <el-form :model="amount" size="large" v-if="!showPaymentDialog">
        <el-form-item
          label="支付金额"
          label-width="160px"
          prop="amount"
          :rules="amountRules"
          required
        >
          <el-input style="width: 200px" v-model="amount.amount">
            <template #prefix>
              <span>¥ </span>
            </template>
          </el-input>
        </el-form-item>
      </el-form>
      <div class="credit-info" v-if="showPaymentDialog">
        <el-radio-group v-model="paymentMethod" size="large">
          <el-radio-button label="支付宝" />
          <el-radio-button label="微信" />
          <!-- <el-radio-button label="钱包余额" v-if="currency(orderBill.totalPrice).add(orderBill.serviceFee!).subtract(walletStore.balance).value < 0" /> -->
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
          <otherPayment v-else-if="paymentMethod === '其他支付方式'" />
          <div v-else>
            <h2>请选择支付方式👆</h2>
          </div>
        </div>
      </div>
      <div style="display: flex; justify-content: center; margin-top: 2rem">
        <el-button @click="handleCloseDialog" size="large">取消支付</el-button>
        <el-button type="primary" @click="handlePopUp" size="large" v-if="!showPaymentDialog"
          >确定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { ref, watch, onUnmounted } from 'vue'
import { moneyValidator, responseUnwrapper } from '@/utils'
import otherPayment from '@/views/customerViews/payment/otherPayment.vue'
import {
  paymentTopUp,
  paymentAliPayTopUp,
  paymentWechatPayTopUp,
  paymentCancelTopUp,
  walletGetTopUpStatus
} from '@/api'
import QrcodeVue from 'qrcode.vue'
import { useWalletStore } from '@/store'

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  if (topUpOrderId.value !== '') {
    paymentCancelTopUp(topUpOrderId.value)
  }
  emits('closeDialog')
}

const amount = ref({
  amount: ''
})
const amountRules = [{ validator: moneyValidator(10, 20000), trigger: 'blur' }]

const showPaymentDialog = ref(false)
const paymentMethod = ref()
const payUrl = ref('')
const topUpOrderId = ref('')
const handlePopUp = () => {
  // 金额的正则
  const reg = /^[0-9]+([.]{1}[0-9]{1,2})?$/
  if (!reg.test(amount.value.amount)) {
    ElMessage.warning('请输入正确的金额')
    return
  } else if (Number(amount.value.amount) < 10) {
    ElMessage.warning('充值金额不能小于10元')
    return
  } else if (Number(amount.value.amount) > 20000) {
    ElMessage.warning('充值金额不能大于20000元')
    return
  }
  // 新建 top up payment
  paymentTopUp(amount.value.amount).then((res) => {
    const id = responseUnwrapper(res)
    if (id) {
      topUpOrderId.value = id
      showPaymentDialog.value = true
    }
  })
}

let queryOrderStatusTimer = 0
const qrCodeLoading = ref(false)
watch(paymentMethod, (val) => {
  if (val === '支付宝') {
    qrCodeLoading.value = true
    paymentAliPayTopUp(topUpOrderId.value).then((res) => {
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
    paymentWechatPayTopUp(topUpOrderId.value).then((res) => {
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

const walletStore = useWalletStore()
let retryCount = 0
const queryOrderStatus = () => {
  if (retryCount < 200) {
    walletGetTopUpStatus(topUpOrderId.value).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        clearInterval(queryOrderStatusTimer)
        ElMessage.success('支付成功～')
        walletStore.loadBalance()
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
:deep(.el-dialog) {
  border-radius: 10px;
}
.qr-code {
  width: 250px;
  height: 250px;
  margin: 1rem auto;
}
</style>
