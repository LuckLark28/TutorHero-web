<template>
  <div>
    <el-container>
      <el-aside width="70%">
        <el-tabs v-model="activeName">
          <!-- <el-tab-pane label="订单日志" name="activity">
            <orderLogTab />
          </el-tab-pane> -->
          <el-tab-pane label="订单详情" name="detail">
            <orderDetailVue :order-detail="orderDetail" />
          </el-tab-pane>
          <el-tab-pane label="交付记录" name="delivery">
            <orderDelivery :order-id="orderDetail.id" />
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
          <el-button style="margin: 0.5rem 0 0 0; width: 100%" link size="large">
            申请延期
          </el-button>
        </el-card>
        <el-card style="margin-top: 2rem">
          <div class="right-main-card-title">订单一览:</div>
          <div class="order-info" @click="openServiceWindow">
            <el-image class="order-image" :src="orderDetail.serviceGoods!.image" />
            <div style="padding-left: 1rem">
              <div class="order-title">
                <span>
                  {{ stringEllipsis(orderDetail.serviceGoods!.title, 25) }}
                </span>
              </div>
              <el-tag class="order-status">
                {{ orderDetail.status }}
              </el-tag>
            </div>
          </div>
          <div class="order-detail-item">
            <div class="order-detail-label" style="height: 2rem; line-height: 2rem">
              {{ isTutorView ? '客户' : 'Tutor' }}
            </div>
            <el-button link type="primary">
              <el-avatar :size="20" :src="isTutorView ? orderDetail.customerInfo!.avatar : orderDetail.tutorInfo!.avatar"></el-avatar>
              {{ isTutorView ? orderDetail.customerInfo!.nickname : orderDetail.tutorInfo!.nickname }}
            </el-button>
            <!-- <userPopover :user-id="orderDetail.customerInfo!.id" class="order-detail-value" /> -->
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">交付时间</span>
            <span class="order-detail-value">
              {{ tsToStr(orderDetail.timeToDeliver) }}
            </span>
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">总共金额</span>
            <span class="order-detail-value">
              {{ isTutorView ? currencyStrFormat(orderDetail.price) : currencyFormat(currency(orderDetail.price).add(currency(orderDetail.serviceFee!))) }}
            </span>
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">订单号</span>
            <span class="order-detail-value">#{{ orderDetail.id }}</span>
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
import { ref, type PropType } from 'vue'
import { Select } from '@element-plus/icons-vue'
import { calculateTimeDifference, tsToStr } from '@/utils/timeUtils'
// import orderLogTab from './orderActivityTab.vue'
import orderDetailVue from './orderDetailTab.vue'
// import userPopover from '../userPopover.vue'
import orderDelivery from './orderDeliveryTab.vue'
import { stringEllipsis, currencyStrFormat, currencyFormat } from '@/utils'
import type { Order } from '@/model'
import currency from 'currency.js'
import { useRouter } from 'vue-router'

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith('/tutor')

const props = defineProps({
  orderDetail: {
    type: Object as PropType<Order>,
    required: true
  }
})

console.log(props.orderDetail);
console.log(currencyFormat(currency(props.orderDetail.price).add(currency(props.orderDetail.serviceFee!))));



// page 有 detail, delivery
const activeName = ref('detail')

const countDownValue = ref({
  day: 0,
  hour: 0,
  minute: 0,
  second: 0
})
const countDown = () => {
  if (props.orderDetail.timeToDeliver < Date.now() / 1000) {
    countDownValue.value = { day: 0, hour: 0, minute: 0, second: 0 }
    return
  }
  const difference = Math.floor(props.orderDetail.timeToDeliver - Date.now() / 1000)
  countDownValue.value = calculateTimeDifference(difference)
  setTimeout(() => {
    if (difference > 0) {
      countDown()
    }
  }, 1000)
}
countDown()

const openServiceWindow = () => {
  window.open(`/service/${props.orderDetail.serviceGoods!.id}`)
}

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
  margin-bottom: 1rem;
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
  cursor: pointer;
  .order-image {
    min-width: 7.2rem;
    max-width: 7.2rem;
    min-height: 4rem;
    max-height: 4rem;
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
