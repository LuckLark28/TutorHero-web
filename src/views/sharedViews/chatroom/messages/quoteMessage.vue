<template>
  <div>
    <div style="color: white; margin-bottom: 0.5rem" v-if="isOther">你收到一份定制化报价单</div>
    <div style="color: gray; margin-bottom: 0.5rem" v-else>你发起一份定制化报价单</div>
    <el-card class="message-quote" shadow="never" :class="isOther ? 'other' : 'self'">
      <template #header>
        <div class="quote-header">
          <span>{{ message.content.serviceGoodsName }}</span>
          <span>{{ currencyStrFormat(message.content.price) }}</span>
        </div>
      </template>
      <div>
        {{ message.content.description }}
      </div>
      <el-divider />
      <div>
        <div style="font-weight: bold">这个报价包括:</div>
        <el-row>
          <el-col :span="12" class="extra-fields-highlight">
            <span style="display: flex">
              <el-icon style="margin-right: 0.5rem"><AlarmClock /></el-icon>交付时间:
              {{ tsToStr(message.content.timeToDeliver) }}
            </span>
          </el-col>
          <el-col :span="12" class="extra-fields-highlight">
            <span style="display: flex">
              <el-icon style="margin-right: 0.5rem"><Refresh /></el-icon>修改次数:
              {{ message.content.extraFields.revisionTimes }} 次
            </span>
          </el-col>
          <el-col
            :span="12"
            class="extra-fields-highlight"
            v-if="message.content.businessType === '留学申请'"
          >
            <span style="display: flex">
              <el-icon style="margin-right: 0.5rem"><Aim /></el-icon>申请国家:
              {{ message.content.extraFields.country }}
            </span>
          </el-col>
          <el-col
            :span="12"
            class="extra-fields-highlight"
            v-if="message.content.businessType === '留学申请'"
          >
            <span style="display: flex">
              <el-icon style="margin-right: 0.5rem"><School /></el-icon>专业方向:
              {{ message.content.extraFields.degree }}
            </span>
          </el-col>
        </el-row>

        <div style="display: flex; flex-wrap: wrap; margin-top: 0.3rem">
          <div v-for="(value, key) in message.content.extraFields" :key="key">
            <el-tag
              v-if="PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) && value != 0"
              style="margin: 0.5rem 0.5rem 0 0"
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
        <el-divider />
        <div style="text-align: center">
          <div style="color: gray">
            报价有效期截止: {{ tsToStr(parseInt(message.content.timeCreated) + 86400) }}
          </div>
          <el-button
            type="primary"
            size="large"
            style="margin-top: 1rem"
            v-if="message.expansion?.orderStatus == '0' && isOther"
            @click="openPaymentDialog(message)"
            >接受报价</el-button
          >
          <el-button
            type="warning"
            size="large"
            style="margin-top: 1rem"
            v-else-if="message.expansion?.orderStatus == '0' && !isOther"
            @click="openPaymentDialog(message.content)"
            >修改报价</el-button
          >
          <div v-else-if="message.expansion?.orderStatus == '1'">
            <el-button type="info" disabled size="large" style="margin-top: 1rem">已成交</el-button>
            <el-button link type="primary" size="large" style="margin-top: 1rem"
              >查看订单</el-button
            >
          </div>
          <el-button v-else type="info" disabled size="large" style="margin-top: 1rem"
            >已失效</el-button
          >
        </div>
      </div>
    </el-card>
    <el-dialog v-model="showPayment" width="60%" :show-close="false" v-if="showPayment">
      <paymentIndex @close-payment-dialog="showPayment = false" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { PropType } from 'vue'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'
import { currencyStrFormat, responseUnwrapper, tsToStr } from '@/utils'
import { PRICE_PACKAGE_EXTRA_FIELD_MAP, EXTRA_FIELD_IN_NUMBER } from '@/constants'
import paymentIndex from '@/views/customerViews/payment/index.vue'
import type { CustomOffer } from '@/model'
import { usePaymentStore } from '@/store'
import { orderCreateOrderByOffer } from '@/api'

defineProps({
  message: {
    type: Object as PropType<IAReceivedMessage>,
    required: true
  },
  isOther: {
    type: Boolean,
    required: true
  }
})

const showPayment = ref(false)
const paymentStore = usePaymentStore()
const openPaymentDialog = (message: IAReceivedMessage) => {
  const customOffer = message.content as CustomOffer
  orderCreateOrderByOffer(customOffer.id!).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      showPayment.value = true
      paymentStore.setCustomOffer(customOffer)
      paymentStore.setOrderInfo(data)
      paymentStore.setCustomOfferMessage(message)
    }
  })
  // 新建 order
}
</script>

<style scoped lang="less">
.extra-fields-highlight {
  margin-top: 0.6rem;
}
.message-quote {
  width: 100%;
  .quote-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
  }
}

:deep(.el-dialog) {
  border-radius: 30px;
}
:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog__body) {
  height: 100%;
  padding: 0;
}
</style>
