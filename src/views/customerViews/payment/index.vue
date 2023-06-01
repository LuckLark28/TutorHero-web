<template>
  <div class="window">
    <div class="order-info">
      <div class="order-info-content">
        <h2>订单详情</h2>
        <div class="line"></div>
        <el-descriptions direction="vertical" :column="2" size="large" border>
          <el-descriptions-item label="商品" width="60%" :span="2" align="center">
            {{ customOffer.serviceGoodsName }}
          </el-descriptions-item>
          <el-descriptions-item label="交付日期" align="center">
            <span>{{ tsToStr(customOffer.timeToDeliver) }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="修改次数" align="center">
            <span v-if="customOffer.extraFields?.revisionTimes">
              {{ customOffer.extraFields?.revisionTimes }} 次
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="申请国家" align="center">
            <span v-if="customOffer.extraFields?.country">
              {{ customOffer.extraFields.country }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="专业方向" align="center">
            <span v-if="customOffer.extraFields?.degree">
              {{ customOffer.extraFields.degree }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="服务包括" align="center">
            <div style="display: flex; flex-wrap: wrap">
              <div v-for="(value, key) in customOffer.extraFields" :key="key">
                <el-tag
                  v-if="PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) && value != 0"
                  style="margin: 0.25rem 0.5rem 0.25rem 0"
                >
                  <div
                    style="margin-left: 0.3rem"
                    v-if="EXTRA_FIELD_IN_NUMBER.indexOf(key as unknown as string) !== -1"
                  >
                    {{ value + ' ' + PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}
                  </div>
                  <div style="margin-left: 0.3rem" v-else>
                    {{ PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}
                  </div>
                </el-tag>
              </div>
            </div>
          </el-descriptions-item>
        </el-descriptions>
        <div class="total"></div>
        <div class="total total-buttom">
          <span style="float: left">
            <div class="thin dense" style="display: flex; margin-bottom: 0.3rem">
              服务费
              <el-popover
                placement="top"
                title="为什么会有服务费？"
                :width="200"
                trigger="hover"
                content="服务费是针对银行的转账的手续费以及平台的技术服务费"
              >
                <template #reference>
                  <el-icon>
                    <QuestionFilled />
                  </el-icon>
                </template>
              </el-popover>
            </div>
            合计
          </span>
          <span style="float: right; text-align: right">
            <div class="thin dense" style="margin-bottom: 0.3rem">
              {{ currencyFormat(currency(orderInfo.serviceFee!)) }}
            </div>
            {{ currencyFormat(paymentStore.customerViewPrice) }}
          </span>
        </div>
      </div>
    </div>
    <div class="credit-info">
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
        <qrCodePay :type="'wechatPay'" v-else-if="paymentMethod === '微信'" />
        <!-- <walletPay v-else-if="paymentMethod === '钱包余额'" /> -->
        <otherPayment v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import visaPay from './visaPay.vue'
import qrCodePay from './qrCodePay.vue'
import otherPayment from './otherPayment.vue'
// import walletPay from './walletPay.vue';
import {
  // useWalletStore,
  usePaymentStore
} from '@/store'
import currency from 'currency.js'
import { storeToRefs } from 'pinia'
// import type { CustomOffer } from '@/model';
import { currencyFormat, tsToStr } from '@/utils'
import { PRICE_PACKAGE_EXTRA_FIELD_MAP, EXTRA_FIELD_IN_NUMBER } from '@/constants'

const emits = defineEmits(['closePaymentDialog'])

// const walletStore = useWalletStore()
const paymentStore = usePaymentStore()
const { customOffer, orderInfo } = storeToRefs(paymentStore)

const paymentMethod = ref('支付宝')

const handleCloseDialog = () => {
  emits('closePaymentDialog')
}
</script>

<style scoped lang="less">
h2 {
  margin-bottom: 0px;
  margin-top: 25px;
  text-align: center;
  font-weight: 200;
  font-size: 19px;
  font-size: 1.2rem;
}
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
.order-info {
  height: 100%;
  width: 50%;
  padding: 0 25px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  position: relative;
}
.line {
  height: 1px;
  width: 100%;
  margin-top: 10px;
  margin-bottom: 10px;
  background: #ddd;
}
.dense {
  line-height: 1.2em;
  font-size: 16px;
  font-size: 1rem;
}
.credit-info {
  text-align: center;
  padding: 3rem 1.5rem;
  background: #4488dd;
  width: 50%;
  color: #eee;
  font-size: 0.9rem;
  box-sizing: border-box;
  border-top-right-radius: 30px;
  border-bottom-right-radius: 30px;
  padding-bottom: 1rem;
}
.order-info-content {
  width: 100%;
}
.total {
  margin-top: 25px;
  font-size: 20px;
  font-size: 1.3rem;
  height: 43.11px;
  margin-bottom: 10px;
}
.total-buttom {
  position: absolute;
  bottom: 10px;
  right: 27px;
  left: 35px;
}
</style>
