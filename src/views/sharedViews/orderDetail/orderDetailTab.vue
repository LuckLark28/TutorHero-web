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
              {{ order.customerInfo ? '买家:' : 'Tutor' }}
            </span>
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
              <span style="margin-left: 0.2rem; font-size: 20px">{{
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
            {{
              currencyFormat(
                currency(order.price).add(currency(!isTutorView ? order.serviceFee! : 0))
              )
            }}
          </div>
        </div>
      </div>
      <el-divider />
      <span class="description-label">订单编号:</span> #{{ order.id }}
      <el-divider />
      <span>{{ order.offerMessage }}</span>
      <div class="order-detail">
        <billDetail v-if="customOffer" :custom-offer="customOffer!" />
        <div class="stripe-line" v-if="!isTutorView">
          <span> 服务费 </span>
          <span>¥{{ order.serviceFee }}</span>
        </div>
        <div class="stripe-line">
          <span>总价</span>
          <span>
            {{
              currencyFormat(
                currency(order.price).add(currency(!isTutorView ? order.serviceFee! : 0))
              )
            }}
          </span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import userPopover from '../userPopover.vue'
import type { CustomOffer } from '@/model'
import { currencyFormat, responseUnwrapper, tsToStr, getAssetsFile } from '@/utils'
import { getCustomOffer } from '@/api'
import currency from 'currency.js'
import billDetail from '@/views/customerViews/payment/billDetail.vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '@/store'
import { storeToRefs } from 'pinia'

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith('/tutor')

const orderStore = useOrderStore()

const { order } = storeToRefs(orderStore)

const customOffer = ref<CustomOffer>()
if (order.value.offerId) {
  getCustomOffer(order.value.offerId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      customOffer.value = data
      customOffer.value.serviceGoodsName = order.value.serviceGoods!.title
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
