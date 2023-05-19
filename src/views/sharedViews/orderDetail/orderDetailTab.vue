<template>
  <div class="wrapper">
    <el-card style="margin-bottom: 2rem">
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
    </el-card>
    <el-card>
      <div style="display: flex; justify-content: space-between">
        <div>
          <div
            style="display: flex; height: 2rem; line-height: 2rem; margin-top: 1rem"
            v-if="currentUserId !== orderDetail.customerInfo!.id"
          >
            <span class="description-label" style="margin-right: 1rem">买家:</span>
            <!-- <userPopover :user-id="orderDetail.customerInfo!.id" /> -->
            <el-divider direction="vertical" style="height: 1.8rem; vertical-align: middle" />
            <span class="description-label" style="margin-right: 1rem">下单时间:</span>
            {{ tsToStr(orderDetail.timeCreated) }}
          </div>
        </div>
        <div style="text-align: right; margin-top: 0.6rem">
          <span class="description-label">总金额</span>
          <div style="font-size: 1.5rem; font-weight: bold; margin-top: 0.4rem">
            ¥{{
              bill.totalPrice +
              (orderDetail.customerInfo!.id === currentUserId ? bill.serviceFee! : 0)
            }}
          </div>
        </div>
      </div>
      <el-divider />
      <span class="description-label">订单编号:</span> {{ orderDetail.id }}
      <el-divider />
      <span>{{ orderDetail.offerMessage }}</span>
      <div class="order-detail">
        <el-descriptions direction="vertical" :column="4" size="large" border>
          <el-descriptions-item label="商品" width="60%">
            {{ bill.item }}
            <div>
              <el-space :size="20">
                <p v-for="(child, index) in bill.children" :key="index">
                  <el-icon><Check /></el-icon>
                  {{ child }}
                </p>
              </el-space>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="数量" align="center">{{
            bill.quantity
          }}</el-descriptions-item>
          <el-descriptions-item label="持续时间" align="center">
            <span v-if="calculateDuration(bill.duration).day !== 0">
              {{ calculateDuration(bill.duration).day }} 天
            </span>
            <span v-if="calculateDuration(bill.duration).hour !== 0">
              {{ calculateDuration(bill.duration).hour }} 小时
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="价格" align="center">
            ¥{{ bill.totalPrice }}
          </el-descriptions-item>
        </el-descriptions>
        <div class="stripe-line" v-if="orderDetail.customerInfo!.id === currentUserId">
          <span>
            服务费
            <!-- <el-tooltip
              class="box-item"
              effect="dark"
              content="为什么会有服务费？"
              placement="top"
            >
              <el-icon><QuestionFilled /></el-icon>
            </el-tooltip> -->
          </span>
          <span>¥{{ bill.serviceFee }}</span>
        </div>
        <div class="stripe-line">
          <span>总价</span>
          <span
            >¥{{
              bill.totalPrice +
              (orderDetail.customerInfo!.id === currentUserId ? bill.serviceFee! : 0)
            }}</span
          >
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
// import userPopover from '../userPopover.vue'
import type { Order, Bill, Demand } from '@/model'
import { tsToStr } from '@/utils'

defineProps({
  orderDetail: {
    type: Object as PropType<Order>,
    required: true
  }
})

// TODO 从 vuex 拿到当前用户 Uuid
const currentUserId = '123'

// TODO-API 根据 orderDetail.demandId 拿到 demand
const demand = ref<Demand>({
  id: '123',
  userId: '123',
  category: 'homework_help',
  majorDirection: [],
  title: '',
  detail:
    '我需要一个计算机的课程辅导，我需要一个计算机的课程辅导，我需要一个计算机的课程辅导，我需要一个计算机的课程辅导，我需要一个计算机的课程辅导',
  timeToDeliver: Date.now() + 864000000,
  budget: 200,
  attachments: []
})

// TODO-API 通过 orderDetail.orderId 拿到 bill
const bill = ref<Bill>({
  orderId: 'abc',
  item: 'help you do AI labs',
  quantity: 1,
  duration: 72,
  children: ['录屏回放', '2 次答疑'],
  serviceFee: '20',
  totalPrice: '50'
})

const calculateDuration = (duration: number) => {
  return {
    day: Math.floor(duration / 24),
    hour: duration % 24
  }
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
