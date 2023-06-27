<template>
  <div>
    <el-dialog
      :model-value="true"
      width="500px"
      title="钱包充值"
      align="center"
      :close-on-click-modal="false"
    >
      <el-form :model="amount" size="large" v-if="!showPaymentDialog">
        <el-form-item label="充值金额" label-width="160px" prop="amount" :rules="amountRules" required>
          <el-input style="width: 200px;" v-model="amount.amount">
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
          <otherPayment v-else />
        </div>
      </div>
      <div style="display: flex; justify-content: center; margin-top: 2rem;">
        <el-button @click="handleCloseDialog" size="large">取消支付</el-button>
        <el-button type="primary" @click="handlePopUp" size="large" v-if="!showPaymentDialog">确定</el-button>
      </div>
    </el-dialog>
    <paymentIndex v-if="showPaymentDialog" />
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { ref } from 'vue';
import { moneyValidator } from '@/utils';
import paymentIndex from '@/views/customerViews/payment/index.vue';
import qrCodePay from '@/views/customerViews/payment/qrCodePay.vue';
import visaPay from '@/views/customerViews/payment/visaPay.vue';
import otherPayment from '@/views/customerViews/payment/otherPayment.vue';
import { usePaymentStore } from '@/store';

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog')
}

const paymentStore = usePaymentStore()

const amount = ref({
  amount: '',
})
const amountRules = [{ validator: moneyValidator(10, 20000), trigger: 'blur' }]

const showPaymentDialog = ref(false)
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
  // 新建 order
  // paymentStore = amount.value.amount
  showPaymentDialog.value = true
}

const paymentMethod = ref('支付宝')


</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 10px;
}
</style>
