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
            <el-image class="order-image" :src="service.image" />
            <div style="padding-left: 1rem">
              <div class="order-title">
                <span>
                  {{ stringEllipsis(service.title!, 20) }}
                </span>
              </div>
              <el-tag class="order-status">
                {{ orderDetail.orderStatus }}
              </el-tag>
            </div>
          </div>
          <div class="order-detail-item">
            <div class="order-detail-label" style="height: 2rem; line-height: 2rem">客户</div>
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
              {{ currencyStrFormat(orderDetail.price) }}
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
import { ref, onMounted } from 'vue'
import { Select } from '@element-plus/icons-vue'
import { calculateTimeDifference, tsToStr } from '@/utils/timeUtils'
import orderLogTab from './orderActivityTab.vue'
import orderDetailVue from './orderDetailTab.vue'
// import userPopover from '../userPopover.vue'
import orderDelivery from './orderDeliveryTab.vue'
import { stringEllipsis, currencyStrFormat, getAssetsFile } from '@/utils'
import type { Order, ServiceBasicInfo } from '@/model'
import { ElMessage } from 'element-plus'

defineProps({
  orderId: {
    type: String,
    required: true
  }
})

ElMessage.warning('该页面还在开发中，均为假数据，欢迎您提出宝贵意见！')

// page 有 activity, detail, delivery
const activeName = ref('activity')

// TODO-API, 通过 orderId 去请求订单数据
const orderDetail: Order = {
  id: '71620129',
  customerInfo: {
    id: '123',
    nickname: 'online-user',
    avatar: getAssetsFile('home/banner.svg'),
    country: '中国',
    timeCreated: 1679722674855
  },
  tutorInfo: {
    id: '123',
    nickname: 'online-user',
    avatar: getAssetsFile('home/banner.svg'),
    level: 2,
    country: '中国'
  },
  demandId: '456',
  demandTitle: '计算机科学辅导',

  offerId: '123',
  offerMessage: '我可以辅导计算机科学',

  timeCreated: 1679722674855,
  timeToDeliver: 1679722674855 + 86400000 * 100,

  price: '50',
  orderStatus: 1
}

// TODO-API 通过 orderDetail 里面的 offerId 拿到 service
const service = ref<ServiceBasicInfo>({
  id: '123',
  title: '我可以做围观、宏观经济学,我可以做围观、宏观经济学',
  image: getAssetsFile('home/banner.svg'),
  courseCategoryChineseName: '经济',
  price: '100.00',
  businessType: '课程辅导'
})

const countDownValue = ref({
  day: 0,
  hour: 0,
  minute: 0,
  second: 0
})
const countDown = () => {
  if (orderDetail.timeToDeliver < Date.now()) {
    countDownValue.value = { day: 0, hour: 0, minute: 0, second: 0 }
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
