<template>
  <div class="credit-info-content">
    <img
      :src="getAssetsFile('globalStatic/payments/visa-logo.png')"
      height="80"
      class="credit-card-image"
    />
    <h3>
      <el-checkbox v-model="balanceFirst" />
      优先使用钱包余额: {{ currencyFormat(balance) }}
    </h3>
    <div>
      <el-radio-group
        v-model="paymentSelection"
        style="width: 100%; margin-top: 1rem"
        v-if="!paymentSelection && !newPayment"
      >
        <el-radio
          v-for="(payment, index) in savedVisaPayments"
          :key="index"
          :label="payment.cardNumber"
          size="large"
          style="width: 100%; color: white"
          border
        >
          <div class="payment-item">
            <span>{{ payment.cardNumber }}</span>
            <span>{{ payment.expires }}</span>
          </div>
        </el-radio>
      </el-radio-group>
      <el-button
        style="width: 100%; height: 2.5rem; margin-top: 1rem"
        type="warning"
        v-if="!paymentSelection && !newPayment"
        @click="newPayment = true"
      >
        <el-icon :size="18" style="margin-right: 0.3rem"><CirclePlus /></el-icon> 新增支付卡
      </el-button>
    </div>
    <div class="field-title" v-if="paymentSelection || newPayment">
      <span>卡号/Card Number</span>
      <el-input class="input-field" v-model="cardForm.cardNumber" :disabled="!newPayment" />
      <span>持卡人/Card Holder</span>
      <el-input class="input-field" v-model="cardForm.cardHolder" :disabled="!newPayment" />
      <table class="half-input-table">
        <tr>
          <td>
            过期时间/Expires
            <el-input class="input-field" v-model="cardForm.expires" :disabled="!newPayment" />
          </td>
          <td>
            安全码/CVC
            <el-input class="input-field" v-model="cardForm.cvc" ref="cvcInputRef" />
          </td>
        </tr>
      </table>
    </div>
    <div v-if="paymentSelection || newPayment">
      <el-button link class="pay-btn" style="color: white" @click="handleChangeCard">
        换一张卡
      </el-button>
      <el-button type="warning" class="pay-btn">立即支付</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { getAssetsFile, currencyFormat } from '@/utils'
import { useWalletStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { Card } from '@/model'

const walletStore = useWalletStore()
const balanceFirst = ref(true)
const { balance } = storeToRefs(walletStore)

const cardForm = ref<Card & { cvc: string }>({
  cardNumber: '',
  cardHolder: '',
  expires: '',
  cvc: ''
})

const savedVisaPayments = ref<Card[]>([
  {
    cardNumber: '1234 5678 9012 3456',
    cardHolder: 'John Doe',
    expires: '12/2022'
  }
])

const newPayment = ref(false)
const paymentSelection = ref('')

const cvcInputRef = ref()
watch(paymentSelection, (value) => {
  if (value) {
    const tmp = savedVisaPayments.value.find((e) => e.cardNumber === paymentSelection.value)
    if (tmp) {
      cardForm.value = {
        ...tmp,
        cvc: ''
      }
    }
    nextTick(() => {
      if (cvcInputRef.value) {
        cvcInputRef.value.focus()
      }
    })
  }
})

const handleChangeCard = () => {
  paymentSelection.value = ''
  newPayment.value = false
  cardForm.value = {
    cardNumber: '',
    cardHolder: '',
    expires: '',
    cvc: ''
  }
}
</script>

<style scoped lang="less">
.payment-item {
  width: 100%;
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
}
.credit-card-image {
  display: block;
  max-height: 80px;
  margin-left: auto;
  margin-right: auto;
  margin-top: 35px;
  margin-bottom: 15px;
}

.credit-info-content {
  margin-top: 25px;
  -webkit-flex-flow: column;
  -ms-flex-flow: column;
  flex-flow: column;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  width: 100%;
}

.input-field {
  margin: 3px auto 10px;
  height: 2.5rem;
  line-height: 1.5em;
  font-size: 1.3rem;
  color: #fff;
  width: 100%;
}

.half-input-table {
  border-collapse: collapse;
  width: 100%;
  text-align: left;
}

.half-input-table td:first-of-type {
  border-right: 10px solid #4488dd;
  width: 50%;
}

.field-title {
  text-align: left;
}

.pay-btn {
  height: 2.5rem;
  width: 8rem;
  margin-top: 1rem;
  margin-bottom: 2rem;
  // letter-spacing: 10px;
  font-size: 1rem;
}

:deep(.el-radio__label) {
  width: 100%;
}
:deep(.el-radio.is-bordered.is-checked) {
  background-color: white;
  border-color: white;
  color: black;
}
</style>
