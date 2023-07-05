<template>
  <div class="wrapper">
    <!-- <el-card style="margin-bottom: 2rem">
      <div>
        <el-form label-position="top">
          <el-form-item label="辅导需求">
            {{ demand.detail }}
          </el-form-item>
          <el-form-item label="相关附件">
            {{ demand.attachments }}
          </el-form-item>
          <el-row>
            <el-col :span="12">
              <el-form-item label="辅导类型"></el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="专业方向"></el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="学校"></el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="课程编号"></el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </el-card> -->
    <el-card>
      <div style="display: flex; justify-content: space-between">
        <div>
          <div style="display: flex; height: 2rem; line-height: 2rem; margin-top: 1rem">
            <span class="description-label" style="margin-right: 1rem">
              {{ isTutorView ? '买家:' : 'Tutor' }}
            </span>
            <el-button
              type="primary"
              link
              @click="newWindowTo(`/chatroom?with=${isTutorView ? order.customerInfo!.id : order.tutorInfo!.id}`)"
            >
              <el-avatar
                :size="25"
                :src="(isTutorView ? order.customerInfo!.avatar : order.tutorInfo!.avatar) || getAssetsFile('globalStatic/default-avatar.png')"
              />
              <span style="margin-left: 0.2rem; font-size: 18px">{{
                isTutorView ? order.customerInfo!.nickname : order.tutorInfo!.nickname
              }}</span>
            </el-button>
            <el-divider direction="vertical" style="height: 1.8rem; vertical-align: middle" />
            <span class="description-label" style="margin-right: 1rem">下单时间:</span>
            {{ tsToStr(order.timeCreated) }}
          </div>
        </div>
        <div style="text-align: right; margin-top: 0.6rem">
          <span class="description-label">总金额</span>
          <div style="font-size: 1.5rem; font-weight: bold; margin-top: 0.4rem">
            {{ currencyFormat(totalPrice) }}
          </div>
        </div>
      </div>
      <el-divider />
      <span class="description-label">订单编号:</span> #{{ order.id }}
      <el-divider />
      <span>{{ order.customOffer.description }}</span>
      <div class="order-detail">
        <offerDetail v-if="customOffer" :custom-offer="customOffer" />
        <div class="stripe-line" v-if="!isTutorView">
          <span> 服务价格 </span>
          <span>{{ currencyStrFormat(order.price) }}</span>
        </div>
        <div class="stripe-line" v-if="!isTutorView">
          <span> 平台服务费 </span>
          <span>{{ currencyStrFormat(order.serviceFee!) }}</span>
        </div>
        <div class="stripe-line" v-if="!isTutorView">
          <span> 优惠券 </span>
          <span v-if="parseInt(order.discountAmount!) > 0" style="color: red"
            >-{{ currencyStrFormat(order.discountAmount!) }}</span
          >
          <el-tag v-else type="info">未使用优惠券</el-tag>
        </div>
        <div class="stripe-line">
          <span style="font-weight: bold">总价</span>
          <span style="font-weight: bold">
            {{ currencyFormat(totalPrice) }}
          </span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { CustomOffer } from '@/model'
import {
  currencyFormat,
  responseUnwrapper,
  tsToStr,
  getAssetsFile,
  currencyStrFormat,
  newWindowTo
} from '@/utils'
import { getCustomOffer } from '@/api'
import currency from 'currency.js'
import offerDetail from '@/views/customerViews/payment/offerDetail.vue'
import { useOrderStore, useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'

const loginStore = useLoginStore()

const orderStore = useOrderStore()

const { order } = storeToRefs(orderStore)
const isTutorView = order.value.tutorInfo === null && order.value.customerInfo?.id !== loginStore.userInfo.id

const customOffer = ref<CustomOffer>()
const totalPrice = ref(currency(0))
if (order.value.offerId) {
  getCustomOffer(order.value.offerId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      data.serviceGoodsBasicInfo = order.value.serviceGoods
      customOffer.value = data
      if (data.targetUserId === loginStore.userInfo.id) {
        totalPrice.value = currency(data.price)
          .add(currency(order.value.serviceFee!))
          .subtract(currency(order.value.discountAmount ?? 0))
      } else {
        totalPrice.value = currency(data.price)
      }
    }
  })
}
</script>

<style scoped lang="less">
.order-detail {
  margin-top: 2rem;
}
.description-label {
  color: var(--el-color-info);
}

.stripe-line {
  // 这个跟 el-description 颜色一样
  background-color: #f5f7fa;
  height: 22px;
  padding: 12px 15px;
  display: flex;
  justify-content: space-between;
}
</style>
