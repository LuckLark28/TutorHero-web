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
          <div
            style="display: flex; height: 2rem; line-height: 2rem; margin-top: 1rem"
          >
            <span class="description-label" style="margin-right: 1rem">
              {{ orderDetail.customerInfo ? '买家:' : 'Tutor' }}
            </span>
            <el-button type="primary" link>
              <el-avatar :size="20" :src="isTutorView ? orderDetail.customerInfo!.avatar : orderDetail.tutorInfo!.avatar" />
              <span style="margin-left: 0.2rem">{{ isTutorView ? orderDetail.customerInfo!.nickname : orderDetail.tutorInfo!.nickname }}</span>
            </el-button>
            <el-divider direction="vertical" style="height: 1.8rem; vertical-align: middle" />
            <span class="description-label" style="margin-right: 1rem">下单时间:</span>
            {{ tsToStr(orderDetail.timeCreated) }}
          </div>
        </div>
        <div style="text-align: right; margin-top: 0.6rem">
          <span class="description-label">总金额</span>
          <div style="font-size: 1.5rem; font-weight: bold; margin-top: 0.4rem">
            {{
              currencyFormat(
                currency(orderDetail.price).add(
                  currency(
                    !isTutorView ? orderDetail.serviceFee! : 0
                  )
                )
              )
            }}
          </div>
        </div>
      </div>
      <el-divider />
      <span class="description-label">订单编号:</span> #{{ orderDetail.id }}
      <el-divider />
      <span>{{ orderDetail.offerMessage }}</span>
      <div class="order-detail">
        <billDetail v-if="customOffer" :custom-offer="customOffer!" />
        <div class="stripe-line" v-if="!isTutorView">
          <span> 服务费 </span>
          <span>¥{{ orderDetail.serviceFee }}</span>
        </div>
        <div class="stripe-line">
          <span>总价</span>
          <span>
            {{
              currencyFormat(
                currency(orderDetail.price).add(
                  currency(
                    !isTutorView ? orderDetail.serviceFee! : 0
                  )
                )
              )
            }}
          </span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
// import userPopover from '../userPopover.vue'
import type { Order, CustomOffer } from '@/model'
import { currencyFormat, responseUnwrapper, tsToStr } from '@/utils'
import { getCustomOffer } from '@/api'
import currency from 'currency.js'
import billDetail from '@/views/customerViews/payment/billDetail.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith('/tutor')

const props = defineProps({
  orderDetail: {
    type: Object as PropType<Order>,
    required: true
  }
})

const customOffer = ref<CustomOffer>()
if (props.orderDetail.offerId) {
  getCustomOffer(props.orderDetail.offerId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      customOffer.value = data
      customOffer.value.serviceGoodsName = props.orderDetail.serviceGoods!.title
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
