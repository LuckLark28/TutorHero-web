<template>
  <div>
    <transition-group>
      <el-dialog v-if="!orderConfirmed" :model-value="true" width="600px" :show-close="false" @close="handleCloseDialog">
        <billDetail :custom-offer="customOffer" @order-confirmed="orderConfirmed = true" />
      </el-dialog>
      <el-dialog v-else :model-value="true" width="1000px" :show-close="false" @close="handleCloseDialog">
        <div class="window">
          <billDetail :custom-offer="customOffer" style="width: 500px;" />
          <div class="credit-info" v-if="orderConfirmed">
            <h2>
              <el-checkbox v-model="balanceFirst" />
              优先使用钱包余额: {{ currencyFormat(walletStore.balance) }}
            </h2>
            <el-radio-group v-model="paymentMethod" size="large">
              <el-radio-button label="支付宝" />
              <el-radio-button label="微信" />
              <el-radio-button label="钱包余额" />
              <el-radio-button label="其他支付方式" />
            </el-radio-group>
            <div style="margin-top: 2rem">
              <visaPay v-if="paymentMethod === 'Visa'" />
              <qrCodePay
                @close-payment-dialog="handleCloseDialog"
                :type="'alipay'"
                v-else-if="paymentMethod === '支付宝'"
              />
              <qrCodePay
                @close-payment-dialog="handleCloseDialog"
                :type="'wechatPay'"
                v-else-if="paymentMethod === '微信'"
              />
              <walletPay v-else-if="paymentMethod === '钱包余额'" />
              <!-- <otherPayment v-else /> -->
            </div>
          </div>
        </div>
      </el-dialog>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import visaPay from './visaPay.vue'
import qrCodePay from './qrCodePay.vue'
import otherPayment from './otherPayment.vue'
import billDetail from './billDetail.vue'
// import walletPay from './walletPay.vue';
import {
  useWalletStore,
  usePaymentStore
} from '@/store'
import currency from 'currency.js'
import { storeToRefs } from 'pinia'
// import type { CustomOffer } from '@/model';
import { currencyFormat } from '@/utils'

const emits = defineEmits(['closePaymentDialog'])

const walletStore = useWalletStore()
walletStore.loadBalance()

const paymentStore = usePaymentStore()
const { customOffer, orderInfo, balanceFirst } = storeToRefs(paymentStore)

const paymentMethod = ref()

const orderConfirmed = ref(false)

// const handleBalanceFirstChange = () => {
//   if (paymentStore.customerViewPrice.subtract(walletStore.balance).value < 0) {
//     balanceFirst.value = false
//     ElMessage.warning('余额充足～请前往「钱包余额」进行支付～')
//   }
// }

const handleCloseDialog = () => {
  emits('closePaymentDialog')
}
</script>

<style scoped lang="less">
// h2 {

// }
.thin {
  font-weight: 400;
}
.window {
  width: 100%;
  background: #fff;
  display: flex;
  box-shadow: 0px 15px 50px 10px rgba(0, 0, 0, 0.2);
  border-radius: 30px;
  z-index: 10;
}

.dense {
  line-height: 1.2em;
  font-size: 16px;
  font-size: 1rem;
}
.credit-info {
  text-align: center;
  padding: 1.5rem;
  background: #4488dd;
  width: 50%;
  color: #eee;
  font-size: 0.9rem;
  box-sizing: border-box;
  border-top-right-radius: 30px;
  border-bottom-right-radius: 30px;
  padding-bottom: 1rem;
}

:deep(.el-dialog) {
  border-radius: 30px;
}
:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog__body) {
  padding: 0;
}
</style>
