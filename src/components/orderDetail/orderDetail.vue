<template>
  <div class="wrapper">
    <el-card>
      <div style="display: flex; justify-content: space-between;">
        <div>
          <div style="font-size: 1.4rem; font-weight: bold;">
            {{ stringEllipsis(orderDetail.serviceTitle, 20) }}
          </div>
          <div style="display: flex; height: 2rem; line-height: 2rem; margin-top: 1rem;" v-if="currentUserUuid === orderDetail.tutorUuid">
            <span class="description-label" style="margin-right: 1rem;">买家:</span>
            <userPopover :user-uuid="orderDetail.userUuid" />
            <el-divider direction="vertical" style="height: 1.8rem; vertical-align: middle;" />
            <span class="description-label" style="margin-right: 1rem;">下单时间:</span>
            {{ orderDetail.timeCreatedStr }}
          </div>
        </div>
        <div style="text-align: right; margin-top: .6rem;">
          <span class="description-label">总金额</span>
          <div style="font-size: 1.5rem; font-weight: bold; margin-top: .4rem;">
            ¥{{ orderDetail.bill.totalFee + (orderDetail.userUuid === currentUserUuid ? orderDetail.bill.serviceFee : 0) }}
          </div>
        </div>
      </div>
      <el-divider />
      <span class="description-label">订单编号:</span> {{ orderDetail.orderId }}
      <el-divider />
      <span>{{ orderDetail.bidDetail }}</span>
      <div class="order-detail">
        <el-descriptions
          direction="vertical"
          :column="4"
          size="large"
          border
        >
          <el-descriptions-item label="商品" width="60%">
            {{ orderDetail.bill.item }}
            <div>
              <el-space :size="20">
                <p v-for="(child, index) in orderDetail.bill.children" :key="index">
                  <el-icon><Check /></el-icon>
                  {{ child }}
                </p>
              </el-space>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="数量" align="center">{{ orderDetail.bill.quantity }}</el-descriptions-item>
          <el-descriptions-item label="持续时间" align="center">
            <span v-if="calculateDuration(orderDetail.bill.duration).day !== 0">
              {{ calculateDuration(orderDetail.bill.duration).day }} 天
            </span>
            <span v-if="calculateDuration(orderDetail.bill.duration).hour !== 0">
              {{ calculateDuration(orderDetail.bill.duration).hour }} 小时
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="价格" align="center">
            ¥{{ orderDetail.bill.price }}
          </el-descriptions-item>
        </el-descriptions>
        <div class="stripe-line" v-if="orderDetail.userUuid === currentUserUuid">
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
          <span>¥{{ orderDetail.bill.serviceFee }}</span>
        </div>
        <div class="stripe-line">
          <span>总价</span>
          <span>¥{{ orderDetail.bill.totalFee + (orderDetail.userUuid === currentUserUuid ? orderDetail.bill.serviceFee : 0) }}</span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import userPopover from '../userPopover.vue';
import { stringEllipsis } from '@/utils';

const currentUserUuid = ref('xxx')

const orderDetail = ref({
  serviceTitle: '我可以做 java 课程辅导, 我可以做 java 课程辅导',
  userUuid: 'abc',
  userNickName: 'wangyg',
  tutorUuid: 'xxx',
  timeCreatedStr: '2022-03-31 12:06',
  orderId: '#FO71620129F81',
  bidDetail: '我可以教你数学',
  bill: {
    item: 'help you do AI labs',
    quantity: 1,
    duration: 72,
    price: 50,
    children: ['录屏回放', '2 次答疑'],
    serviceFee: 20,
    totalFee: 50,
  }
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
