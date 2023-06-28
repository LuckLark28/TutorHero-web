<template>
  <div>
    <div class="order-info">
      <div class="order-info-content">
        <h2 class="title">订单详情</h2>
        <div class="line"></div>
        <el-descriptions direction="vertical" :column="2" size="large" border>
          <el-descriptions-item label="商品" width="60%" :span="2" align="center">
            {{ customOffer.serviceGoodsBasicInfo?.title }}
          </el-descriptions-item>
          <el-descriptions-item label="交付日期" align="center">
            <span>{{ tsToStr(customOffer.timeToDeliver) }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="修改次数" align="center">
            <span v-if="customOffer.extraFields?.revisionTimes">
              {{ customOffer.extraFields?.revisionTimes }} 次
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="申请国家" align="center">
            <span v-if="customOffer.extraFields?.country">
              {{ customOffer.extraFields.country }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="专业方向" align="center">
            <span v-if="customOffer.extraFields?.degree">
              {{ customOffer.extraFields.degree }}
            </span>
          </el-descriptions-item>
          <el-descriptions-item label="服务包括" align="center">
            <div style="display: flex; flex-wrap: wrap">
              <el-tag
                v-for="(tag, index) in renderExtraFields(customOffer.extraFields!)"
                :key="index"
                style="margin: 5px"
              >
                {{ tag }}
              </el-tag>
            </div>
          </el-descriptions-item>
        </el-descriptions>
        <div class="total">
          <div class="summarize">
            <div class="thin dense" style="display: flex; margin-bottom: 0.3rem">
              订单报价
            </div>
            <div class="thin dense" style="margin-bottom: 0.3rem">
              {{ currencyStrFormat(paymentStore.customOffer.price) }}
            </div>
          </div>
          <div class="summarize">
            <div class="thin dense" style="display: flex; margin-bottom: 0.3rem">
              服务费
              <el-popover
                placement="top"
                title="为什么会有服务费？"
                :width="200"
                trigger="hover"
                content="服务费是针对银行的转账的手续费以及平台的技术服务费"
              >
                <template #reference>
                  <el-icon>
                    <QuestionFilled />
                  </el-icon>
                </template>
              </el-popover>
            </div>
            <div class="thin dense" style="margin-bottom: 0.3rem">
              {{ currencyFormat(paymentStore.serviceFee) }}
            </div>
          </div>
          <div class="summarize">
            <span class="thin dense">{{ selectedCoupon?.coupon?.name ?? '优惠券' }}</span>
            <el-tag v-if="readyToPay && !selectedCoupon.coupon" type="info">暂无优惠券</el-tag>
            <span v-else-if="readyToPay">{{ couponButtonText }}</span>
            <el-button v-else link size="large" type="primary" :disabled="couponList.length === 0" @click="couponListDialogVisible = true">
              {{ couponButtonText }}
            </el-button>
          </div>
          <div class="summarize">
            <span class="total-amount">合计</span>
            <span class="total-amount">{{ currencyFormat(paymentStore.customerViewPrice) }}</span>
          </div>
        </div>
        <div style="display: flex; justify-content: center;" v-if="!readyToPay">
          <el-button type="primary" size="large" @click="handleConfirmOrder">立即支付</el-button>
        </div>
      </div>
    </div>
    <couponDialog :coupon-list="couponList" v-if="couponListDialogVisible" @close-dialog="couponListDialogVisible = false" :card-click-callback="handleCouponClick" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { tsToStr, renderPriceExtraFields, currencyFormat, responseUnwrapper, currencyStrFormat } from '@/utils'
import { usePaymentStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { Coupon } from '@/model'
import { couponGetSelfCoupons } from '@/api'
import couponDialog from '@/views/sharedViews/wallet/couponDialog.vue'

const emits = defineEmits(['orderConfirmed'])

const paymentStore = usePaymentStore()

const { customOffer, selectedCoupon, readyToPay } = storeToRefs(paymentStore)

const renderExtraFields = renderPriceExtraFields(customOffer.value.businessType)

const handleConfirmOrder = () => {
  paymentStore.createOrder().then(() => {
    emits('orderConfirmed')
  })
}

// 获取优惠券
const couponList = ref<Coupon[]>([])
const couponListDialogVisible = ref(false)
couponGetSelfCoupons('可使用', [0, 1]).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    couponList.value = data
  }
})

const handleCouponClick = (coupon: Coupon) => {
  selectedCoupon.value = coupon
  couponListDialogVisible.value = false
}

const couponButtonText = computed(() => {
  if (selectedCoupon.value.id) {
    return currencyFormat(paymentStore.couponDiscount)
  } else if (couponList.value.length > 0) {
    return `${couponList.value.length} 张可用`
  } else {
    return '暂无可用优惠券'
  }
})

</script>

<style scoped lang="less">
.order-info {
  height: 100%;
  width: 100%;
  padding: 0 25px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  position: relative;
  .order-info-content {
    width: 100%;
    margin-bottom: 20px;
    .title {
      margin-bottom: 0px;
      margin-top: 25px;
      text-align: center;
      font-weight: 200;
      font-size: 19px;
      font-size: 1.2rem;
    }
    .line {
      height: 1px;
      width: 100%;
      margin-top: 10px;
      margin-bottom: 10px;
      background: #ddd;
    }
  }
}

.summarize {
  display: flex; justify-content: space-between;
  margin-top: .3rem;
  .total-amount {
    font-size: 1.3rem;
  }
}
.total {
  margin-top: 25px;
  // font-size: 20px;
  // font-size: 1.3rem;
  // height: auto;
  // margin-bottom: 20px;
}
</style>
