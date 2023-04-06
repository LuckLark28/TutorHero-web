<template>
  <div>
    <el-container>
      <el-aside width="70%">
        <el-tabs v-model="activeName">
          <el-tab-pane label="订单日志" name="activity">
            <orderLogTab />
          </el-tab-pane>
          <el-tab-pane label="订单详情" name="detail">
            <orderDetailVue :order-detail="orderDetail" />
          </el-tab-pane>
          <el-tab-pane label="交付记录" name="delivery">
            <orderDelivery :order-id="orderId" />
          </el-tab-pane>
        </el-tabs>
      </el-aside>
      <el-main style="height: 100%">
        <el-card class="count-down-card">
          <div class="right-main-card-title">离交付时间还有:</div>
          <div class="count-down-item">
            <div>
              <div class="count-down-digit">{{ countDownValue.day }}</div>
              <div class="count-down-unit">天</div>
            </div>
            <div style="text-align: center">
              <div class="count-down-digit">{{ countDownValue.hour }}</div>
              <div class="count-down-unit">小时</div>
            </div>
            <div style="text-align: center">
              <div class="count-down-digit">{{ countDownValue.minute }}</div>
              <div class="count-down-unit">分钟</div>
            </div>
            <div style="text-align: center">
              <div class="count-down-digit">{{ countDownValue.second }}</div>
              <div class="count-down-unit">秒</div>
            </div>
          </div>
          <el-button style="width: 100%; margin-top: 1rem" type="primary" size="large">
            现在交付
          </el-button>
          <el-button style="margin: 0.5rem 0 0 0; width: 100%" link size="large"
            >申请延期</el-button
          >
        </el-card>
        <el-card style="margin-top: 2rem">
          <div class="right-main-card-title">订单详情:</div>
          <div class="order-info">
            <el-image class="order-image" :src="service.images[0]" />
            <div style="padding-left: 1rem">
              <div class="order-title">
                <span>
                  {{ stringEllipsis(service.serviceTitle!, 20) }}
                </span>
              </div>
              <el-tag class="order-status">
                {{ orderDetail.orderStatus }}
              </el-tag>
            </div>
          </div>
          <div class="order-detail-item">
            <div class="order-detail-label" style="height: 2rem; line-height: 2rem">客户</div>
            <userPopover :user-uuid="orderDetail.customer!.userUuid" class="order-detail-value" />
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">交付时间</span>
            <span class="order-detail-value">
              {{ orderDetail.timeToDeliverStr }}
            </span>
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">总共金额</span>
            <span class="order-detail-value">
              {{ currencyFormat(orderDetail.totalPrice) }}
            </span>
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">订单号</span>
            <span class="order-detail-value">#{{ orderDetail.orderId }}</span>
          </div>
          <el-divider />
          <el-timeline style="padding: 0">
            <el-timeline-item
              v-for="(activity, index) in activities"
              :key="index"
              :type="activity.type"
              :size="activity.size"
              :hollow="activity.hollow"
              :icon="activity.icon"
            >
              {{ activity.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Select } from '@element-plus/icons-vue'
import { calculateTimeDifference } from '@/utils/timeUtils'
import orderLogTab from './orderActivityTab.vue'
import orderDetailVue from './orderDetailTab.vue'
import userPopover from '../userPopover.vue'
import orderDelivery from './orderDeliveryTab.vue'
import { stringEllipsis, currencyFormat } from '@/utils'
import type { Order, Service } from '@/model'

defineProps({
  orderId: {
    type: String,
    required: true,
  }
})

// page 有 activity, detail, delivery
const activeName = ref('activity')

// TODO-API, 通过 orderId 去请求订单数据
const orderDetail: Order = {
  orderId: '#FO71620129F81',
  customerUuid: 'abc',
  demandId: '456',
  tutorUuid: 'qqq',
  bidUuid: '111',

  timeToDeliverStr: '2023-03-31',
  timeToDeliver: 1679722674855 + 86400000,

  totalPrice: 50,
  orderStatus: '进行中',
  bidMessage: '我可以教你数学',

  timeCreatedStr: '2022-03-31 12:06',

  customer: {
    userUuid: 'abc',
    avatar: '/src/assets/home/banner.svg',
    nickname: 'online-user'
  },
}


// TODO-API 通过 orderDetail 里面的 bidUuid 拿到 service
const service = ref<Service>({
  serviceUuid: '123',
  serviceTitle: '我可以做围观、宏观经济学,我可以做围观、宏观经济学',
  images: ['/src/assets/service.jpg'],
  serviceCategory: '',
  serviceDescription: '',
  servicePrice: 200,
  tutorUuid: 'abc',
})

const countDownValue = ref({
  day: 0,
  hour: 0,
  minute: 0,
  second: 0
})
const countDown = () => {
  if (orderDetail.timeToDeliver < Date.now()) {
    countDownValue.value = {day: 0, hour: 0, minute: 0, second: 0}
    return
  }
  const difference = Math.floor((orderDetail.timeToDeliver - Date.now()) / 1000)
  countDownValue.value = calculateTimeDifference(difference)
  setTimeout(() => {
    if (difference > 0) {
      countDown()
    }
  }, 1000)
}

onMounted(() => {
  countDown()
})

const activities = [
  {
    content: '订单成交',
    size: 'large',
    type: 'success',
    icon: Select
  },
  {
    content: '明确需求',
    size: 'large',
    type: 'success',
    icon: Select
  },
  {
    content: '订单进行中',
    type: 'primary',
    size: 'large',
    hollow: true
  },
  {
    content: '订单交付',
    size: 'large'
  },
  {
    content: '订单完成'
  }
]
</script>

<style scoped lang="less">
:deep(.el-collapse-item__header) {
  font-size: 1rem;
}

.right-main-card-title {
  font-weight: bold;
  font-size: 1.2rem;
}

.count-down-card {
  .count-down-item {
    display: flex;
    justify-content: space-around;
    text-align: center;
    margin-top: 1rem;
    .count-down-digit {
      font-size: 1.2rem;
      font-weight: bold;
    }
    .count-down-unit {
      margin-top: 0.5rem;
    }
  }
}

.order-info {
  display: flex;
  .order-image {
    width: 9rem;
    // width: 8.1rem;
    // height: 4.5rem;
  }
  .order-title {
    font-size: 0.9rem;
    font-weight: bold;
  }
  .order-status {
    margin-top: 5px;
    font-size: 0.7rem;
  }
}

.order-detail-item {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  .order-detail-label {
    color: var(--el-color-info);
    vertical-align: middle;
  }
  .order-detail-value {
    font-weight: 500;
  }
}
</style>
