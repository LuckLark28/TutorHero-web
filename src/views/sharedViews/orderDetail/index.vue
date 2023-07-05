<template>
  <div v-if="order" class="block-in-main">
    <el-container>
      <el-aside width="70%">
        <el-tabs v-model="activeName" @tab-change="handleTabsChange">
          <!-- <el-tab-pane label="订单日志" name="activity">
            <orderLogTab />
          </el-tab-pane> -->
          <el-tab-pane label="订单详情" name="detail" class="tab-pane">
            <orderDetail />
          </el-tab-pane>
          <el-tab-pane
            label="需求详情"
            name="demand"
            class="tab-pane"
            v-if="order.customOffer.demandId !== '0'"
          >
            <demandInfo
              :demand="demand"
              v-if="demand"
              :column-num="2"
              :hide-columns="['userInfo', 'status', 'budget', 'timeExpired']"
            />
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
            v-if="orderStore.order.status === OrderStatusNameEnum.FINISHED"
            class="tab-pane"
          >
            <orderRateTab />
          </el-tab-pane>
        </el-tabs>
      </el-aside>
      <el-main style="height: 100%">
        <el-card class="count-down-card" v-if="[OrderStatusNameEnum.PENDING_PAYMENT, OrderStatusNameEnum.IN_PROGRESS, OrderStatusNameEnum.DELIVERED, OrderStatusNameEnum.REVISION].includes(order.status)">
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
          <div
            v-if="
              isTutorView &&
              (order.status === OrderStatusNameEnum.IN_PROGRESS ||
                order.status === OrderStatusNameEnum.DELIVERED ||
                order.status === OrderStatusNameEnum.REVISION)
            "
          >
            <el-button class="button-card" type="primary" size="large" @click="handleDeliver">
              现在交付
            </el-button>
            <el-button class="button-card" link size="large" @click="handleApplyExtend">
              申请延期
            </el-button>
            <el-button
              class="button-card"
              type="danger"
              link
              size="large"
              @click="handleCancelOrder"
            >
              取消订单(退单/退款)
            </el-button>
          </div>
          <div v-else-if="!isTutorView">
            <el-button class="button-card" type="danger" @click="handleRefund"
              >申请退单/退款</el-button
            >
          </div>
        </el-card>
        <el-card style="margin-top: 2rem">
          <div class="right-main-card-title">订单一览</div>
          <div class="order-info" @click="newWindowTo(`/service/${order.serviceGoods!.id}`)">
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
              @click="newWindowTo(`/chatroom?with=${isTutorView ? order.customerInfo!.id : order.tutorInfo!.id}`)"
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
            ([OrderStatusNameEnum.WAIT_RATE, OrderStatusNameEnum.FINISHED].includes(order.status)) && !isTutorView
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
    <staticQrCodeDialog
      :title="'退款申请'"
      :subtitle="'我们真诚建议您与 tutor 友好协商, tutor 同意后可以给您直接退单/退款。 如果您遇到一定纠纷，可以添加客服微信人工解决～'"
      :image-path="getOssFile('PC-%E8%AE%A2%E5%8D%95%E5%94%AE%E5%90%8E.png')"
      @close-dialog="refunDialogVisible = false"
      v-if="refunDialogVisible"
    />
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
  getAssetsFile,
  getOssFile,
newWindowTo
} from '@/utils'
import currency from 'currency.js'
import { ElMessage, ElMessageBox } from 'element-plus'
import deliveryDialog from './deliveryDialog.vue'
import { useOrderStore, useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'
import { orderGetOrderDetail, orderCancelOrder, demandGetDemand } from '@/api'
import rateFormDialog from '@/views/customerViews/rateForm/rateFormDialog.vue'
import { RateTypeEnum, OrderStatusNameEnum } from '@/constants'
import { useRouter } from 'vue-router'
import staticQrCodeDialog from '../qrcodeDialog/staticQrCodeDialog.vue'
import demandInfo from '../demand/demandDetail/demandInfo.vue'
import type { Demand } from '@/model'

const loginStore = useLoginStore()

const orderStore = useOrderStore()
const { order, rateList } = storeToRefs(orderStore)

const router = useRouter()
const isTutorView = ref(true)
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
      isTutorView.value = order.value.tutorInfo?.id === loginStore.userInfo.id
      orderStore.setOrder(data)
      countDown()
    }
  })
} else {
  isTutorView.value = order.value.tutorInfo === null && order.value.customerInfo?.id !== loginStore.userInfo.id
}

const lastRate = computed(() => {
  if (rateList.value.length === 0) {
    return undefined
  }
  return rateList.value[rateList.value.length - 1]
})

if (order.value.status === OrderStatusNameEnum.PENDING_PAYMENT) {
  ElMessage.warning('订单还未支付，tutor 不会开始工作哟～')
}

// page 有 detail, delivery
const activeName = ref('detail')
const demand = ref<Demand>()
const handleTabsChange = (tabName: string) => {
  if (tabName === 'demand') {
    if (order.value.customOffer.demandId) {
      demandGetDemand(order.value.customOffer.demandId).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          demand.value = data
        }
      })
    }
  }
}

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

const deliveryFormDialogVisible = ref(false)
const handleDeliver = () => {
  deliveryFormDialogVisible.value = true
}

const rateDialogVisible = ref(false)
setTimeout(() => {
  if (
    orderStore.rateList.length === 0 &&
    orderStore.order.status === OrderStatusNameEnum.WAIT_RATE &&
    !isTutorView.value
  ) {
    rateDialogVisible.value = true
  }
}, 500)

const handleApplyExtend = () => {
  ElMessageBox.confirm(
    '请与客户在聊天室内协商延期时间，客户同意后，订单即使延期也可正常交付，不受影响(不计入延期订单)',
    '提示',
    {
      confirmButtonText: '前往聊天室',
      cancelButtonText: '取消',
      type: 'warning'
    }
  )
    .then(() => {
      router.push(`/chatroom?with=${orderStore.order.customerInfo?.id}`)
    })
    .catch(() => {})
}

const handleCancelOrder = () => {
  ElMessageBox.confirm('您确定要退单/退款吗？此操作不可取消噢～', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      orderCancelOrder(order.value.id).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('退单/退款成功')
        }
      })
    })
    .catch(() => {})
}

const refunDialogVisible = ref(false)
const handleRefund = () => {
  refunDialogVisible.value = true
}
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
  .button-card {
    margin: 1rem 0 0 0;
    width: 100%;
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
