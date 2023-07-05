<template>
  <div>
    <el-dialog
      :model-value="true"
      width="500px"
      title="优惠券列表"
      @close="emits('closeDialog')"
      center
      append-to-body
    >
      <el-card
        :body-style="{ padding: '10px 50px 20px' }"
        v-for="coupon in couponList"
        :key="coupon.id"
        class="coupon-card"
        @click="cardClickCallback(coupon)"
      >
        <h2 style="text-align: center">
          {{ coupon.coupon.name }}
          <el-tooltip effect="dark" placement="top" :content="coupon.coupon.description">
            <el-icon><QuestionFilled /></el-icon>
          </el-tooltip>
        </h2>
        <div style="display: flex; justify-content: center">
          <el-tag>有效期至: {{ tsToStr(coupon.timeExpired) }}</el-tag>
        </div>
        <div style="display: flex; justify-content: center; margin-top: 1rem;" v-if="coupon.couponType === CouponTypeNameEnum.TUTOR_BONUS">
          <el-button type="primary" @click="handleUseTutorBonusCoupon(coupon)">立即使用</el-button>
        </div>
      </el-card>
    </el-dialog>
    <el-dialog
      v-model="selectPaymentDialogVisible"
      width="500px"
      title="请选择应用该券的订单"
      append-to-body
    >
      <el-card v-for="payment in paymentList" :key="payment.id" style="cursor: pointer;" @click="handleChoosePayment(payment)">
        <h3>订单完成日期：{{ tsToStr(payment.timeCreated) }}</h3>
        <h3>订单号：{{ payment.orderId }}</h3>
        <h3>收益金额：{{ currencyStrFormat(payment.totalAmount) }}</h3>
      </el-card>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { PropType } from 'vue'
import type { CouponUserMap, Bill } from '@/model'
import { currencyStrFormat, responseUnwrapper, tsToStr } from '@/utils'
import { CouponTypeNameEnum }  from '@/constants/wallet'
import { walletGetBillList, couponTutorUseCoupon } from '@/api'
import { PaymentTypeEnum } from '@/constants/wallet'
import { ElMessage, ElMessageBox } from 'element-plus'

const emits = defineEmits(['closeDialog'])

defineProps({
  couponList: {
    type: Array as PropType<CouponUserMap[]>,
    required: true
  },
  cardClickCallback: {
    type: Function,
    default() {
      return () => {}
    }
  }
})

const selectPaymentDialogVisible = ref(false)
const paymentList = ref<Bill[]>([])
let selectedCoupon: CouponUserMap | null = null
const handleUseTutorBonusCoupon = (coupon: CouponUserMap) => {
  selectedCoupon = coupon
  walletGetBillList(1, 100, {
    paymentType: PaymentTypeEnum.BILL_TO_WALLET,
    timeCreatedFrom: Math.floor(Date.now() / 1000) - 86400,
    timeCreatedTo: Math.floor(Date.now() / 1000),
  }).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      paymentList.value = data.list
      selectPaymentDialogVisible.value = true
    }
  })
}

const handleChoosePayment = (payment: Bill) => {
  ElMessageBox.confirm('确定要使用该优惠券吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    couponTutorUseCoupon(selectedCoupon?.id!, payment.id).then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('使用成功')
        location.reload()
      }
    })
  }).catch(() => { })
}

</script>

<style scoped lang="less">
.coupon-card {
  margin-bottom: 1rem;
  cursor: pointer;
}
:deep(.el-dialog) {
  border-radius: 10px;
}
</style>
