<template>
  <div v-if="order" class="block-in-main">
    <el-container>
      <el-aside width="70%">
        <el-tabs v-model="activeName">
          <!-- <el-tab-pane label="订单日志" name="activity">
            <orderLogTab />
          </el-tab-pane> -->
          <el-tab-pane label="订单详情" name="detail" class="tab-pane">
            <orderDetail />
          </el-tab-pane>
          <el-tab-pane name="delivery" class="tab-pane">
            <template #label>
              交付记录
              <el-badge
                type="info"
                :value="orderStore.deliveryList.length"
                :hidden="orderStore.deliveryList.length == -0"
                class="item"
              />
            </template>
            <orderDelivery />
          </el-tab-pane>
          <el-tab-pane
            label="订单评价"
            name="rate"
            v-if="orderStore.order.status === '已完成'"
            class="tab-pane"
          >
            <orderRateTab />
          </el-tab-pane>
        </el-tabs>
      </el-aside>
      <el-main style="height: 100%">
        <el-card
          class="count-down-card"
          v-if="order.status == '进行中' || order.status === '待修改'"
        >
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
          <div v-if="isTutorView">
            <el-button
              style="width: 100%; margin-top: 1rem"
              type="primary"
              size="large"
              @click="handleDeliver"
            >
              现在交付
            </el-button>
            <el-button style="margin: 0.5rem 0 0 0; width: 100%" link size="large">
              申请延期
            </el-button>
          </div>
        </el-card>
        <el-card style="margin-top: 2rem">
          <div class="right-main-card-title">订单一览</div>
          <div class="order-info" @click="openServiceWindow">
            <el-image class="order-image" :src="order.serviceGoods!.image" />
            <div style="padding-left: 1rem">
              <div class="order-title">
                <span>
                  {{ stringEllipsis(order.serviceGoods!.title, 25) }}
                </span>
              </div>
              <el-tag class="order-status">
                {{ order.status }}
              </el-tag>
            </div>
          </div>
          <div class="order-detail-item">
            <div class="order-detail-label" style="height: 2rem; line-height: 2rem">
              {{ isTutorView ? '买家' : 'Tutor' }}
            </div>
            <el-button
              type="primary"
              link
              @click="
                $router.push(
                  `/chatroom?with=${isTutorView ? order.customerInfo!.id : order.tutorInfo!.id}`
                )
              "
            >
              <el-avatar
                :size="25"
                :src="(isTutorView ? order.customerInfo!.avatar : order.tutorInfo!.avatar) || getAssetsFile('globalStatic/default-avatar.png')"
              />
              <span style="margin-left: 0.2rem; font-size: 16px">{{
                isTutorView ? order.customerInfo!.nickname : order.tutorInfo!.nickname
              }}</span>
            </el-button>
            <!-- <userPopover :user-id="orderDetail.customerInfo!.id" class="order-detail-value" /> -->
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">Deadline</span>
            <span class="order-detail-value">
              {{ tsToStr(order.timeToDeliver) }}
            </span>
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">总金额</span>
            <span class="order-detail-value">
              {{
                isTutorView
                  ? currencyStrFormat(order.price)
                  : currencyFormat(currency(order.price).add(currency(order.serviceFee!)))
              }}
            </span>
          </div>
          <div class="order-detail-item">
            <span class="order-detail-label">订单号</span>
            <span class="order-detail-value">#{{ order.id }}</span>
          </div>
          <!-- <el-divider /> -->
          <!-- <el-timeline style="padding: 0">
            <el-timeline-item
              v-for="(activity, index) in activities"
              :key="index"
              :type="activity.type"
              :size="activity.size"
              :hollow="activity.hollow"
              :icon="activity.icon"
              :timestamp="activity.timestamp"
            >
              {{ activity.content }}
            </el-timeline-item>
          </el-timeline> -->
        </el-card>
        <el-card
          style="margin-top: 2rem"
          v-if="
            (orderStore.order.status === '待评价' || orderStore.order.status === '已完成') &&
            isCustomer
          "
        >
          <div class="right-main-card-title">订单评价</div>
          <div style="display: flex; justify-content: center">
            <el-form v-if="lastRate">
              <el-form-item label="总体评价" label-width="140px">
                <el-rate :model-value="lastRate.score" disabled />
              </el-form-item>
              <el-form-item label="服务满足需求" label-width="140px">
                <el-rate :model-value="lastRate.breakdownScore[0]" disabled />
              </el-form-item>
              <el-form-item label="商品描述和服务一致" label-width="140px">
                <el-rate :model-value="lastRate.breakdownScore[1]" disabled />
              </el-form-item>
              <el-form-item label="Tutor 沟通顺畅" label-width="140px">
                <el-rate :model-value="lastRate.breakdownScore[2]" disabled />
              </el-form-item>
              <el-form-item label="评价内容">
                <el-input
                  :model-value="lastRate.content === '' ? '用户没有填写文字评价' : lastRate.content"
                  type="textarea"
                  disabled
                />
              </el-form-item>
              <el-form-item prop="pictures" label="上传图片" v-if="lastRate.images.length > 0">
                <el-image
                  style="width: 100px"
                  v-for="item in lastRate.images"
                  :src="item"
                  :key="item"
                />
              </el-form-item>
            </el-form>
            <el-empty v-else />
          </div>
          <div style="display: flex; justify-content: center">
            <el-button
              type="primary"
              size="large"
              @click="rateDialogVisible = true"
              v-if="rateList.length === 0 || rateList[0].rateType === RateTypeEnum.AUTO"
              >{{ rateList.length === 1 ? '我要追评' : '立刻评价' }}</el-button
            >
          </div>
        </el-card>
      </el-main>
    </el-container>
    <deliveryDialog
      v-if="deliveryFormDialogVisible"
      @close-dialog="deliveryFormDialogVisible = false"
      :order-id="order.id"
    />
    <rateFormDialog v-if="rateDialogVisible" @close-dialog="rateDialogVisible = false" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { calculateTimeDifference, tsToStr } from '@/utils/timeUtils'
// import orderLogTab from './orderActivityTab.vue'
import orderDetail from './orderDetailTab.vue'
import orderDelivery from './orderDeliveryTab.vue'
import orderRateTab from './orderRateTab.vue'
import {
  stringEllipsis,
  currencyStrFormat,
  currencyFormat,
  responseUnwrapper,
  getAssetsFile
} from '@/utils'
import currency from 'currency.js'
import { ElMessage } from 'element-plus'
import deliveryDialog from './deliveryDialog.vue'
import { useOrderStore, useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'
import { orderGetOrderDetail } from '@/api'
import rateFormDialog from '@/views/customerViews/rateForm/rateFormDialog.vue'
import { RateTypeEnum } from '@/constants'
import { useRouter } from 'vue-router'

const loginStore = useLoginStore()
const isTutorView = loginStore.currentRole === 'tutor'

const orderStore = useOrderStore()
const { order, rateList } = storeToRefs(orderStore)

const router = useRouter()
const id = router.currentRoute.value.params.id as string
if (id) {
  orderGetOrderDetail(id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      if (
        data.customerInfo?.id !== loginStore.userInfo.id &&
        data.tutorInfo?.id !== loginStore.userInfo.id
      ) {
        router.push('/404')
      }
      orderStore.setOrder(data)
    }
  })
}

const lastRate = computed(() => {
  if (rateList.value.length === 0) {
    return undefined
  }
  return rateList.value[rateList.value.length - 1]
})

if (order.value.status === '待支付') {
  ElMessage.warning('订单还未支付，tutor 不会开始工作哟～')
}

// page 有 detail, delivery
const activeName = ref('detail')

const countDownValue = ref({
  day: 0,
  hour: 0,
  minute: 0,
  second: 0
})
const countDown = () => {
  if (order.value.timeToDeliver < Date.now() / 1000) {
    countDownValue.value = { day: 0, hour: 0, minute: 0, second: 0 }
    return
  }
  const difference = Math.floor(order.value.timeToDeliver - Date.now() / 1000)
  countDownValue.value = calculateTimeDifference(difference)
  setTimeout(() => {
    if (difference > 0) {
      countDown()
    }
  }, 1000)
}
countDown()

const openServiceWindow = () => {
  window.open(`/service/${order.value.serviceGoods!.id}`)
}

const deliveryFormDialogVisible = ref(false)
const handleDeliver = () => {
  deliveryFormDialogVisible.value = true
}

const rateDialogVisible = ref(false)
setTimeout(() => {
  if (
    orderStore.rateList.length === 0 &&
    orderStore.order.status === '待评价' &&
    isCustomer.value
  ) {
    rateDialogVisible.value = true
  }
}, 500)

const isCustomer = computed(() => {
  return orderStore.order.customerInfo?.id === loginStore.userInfo.id
})
// console.log(orderStore.rate);

// const activities = [
//   {
//     content: '订单成交',
//     size: 'large',
//     type: props.orderDetail.status !== '待支付' ? 'success' : 'primary',
//     icon: Select
//   },
//   {
//     content: '订单进行中',
//     type: 'primary',
//     size: 'large',
//     hollow: true
//   },
//   {
//     content: '订单交付中',
//     size: 'large'
//   },
//   {
//     content: '订单完成',
//     size: 'large'
//   }
// ]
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

.tab-pane {
  height: calc(100vh - 100px);
  overflow-y: scroll;
}
</style>
