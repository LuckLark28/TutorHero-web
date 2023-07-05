<template>
  <div>
    <el-dialog :model-value="true" width="600px" @close="handleCloseDialog" :show-close="false">
      <h2 style="text-align: center">发布评价</h2>
      <div class="order-info" v-if="order.serviceGoods">
        <el-image class="order-image" :src="order.serviceGoods.image" />
        <div style="padding-left: 1rem">
          <div class="order-title">
            <span>
              {{ stringEllipsis(order.serviceGoods.title, 25) }}
            </span>
          </div>
          <el-tag class="order-status">
            {{ order.status }}
          </el-tag>
        </div>
      </div>
      <div class="order-detail-item">
        <span class="order-detail-label">Deadline</span>
        <span class="order-detail-value">
          {{ tsToStr(order.timeToDeliver) }}
        </span>
      </div>
      <div class="order-detail-item">
        <span class="order-detail-label">总共金额</span>
        <span class="order-detail-value" v-if="order.serviceFee">
          {{ currencyFormat(currency(order.price).add(currency(order.serviceFee))) }}
        </span>
      </div>
      <div class="order-detail-item">
        <span class="order-detail-label">订单号</span>
        <span class="order-detail-value">#{{ order.id }}</span>
      </div>
      <el-divider />
      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item prop="score" label="总体评价" label-width="250px" required>
          <el-rate v-model="form.score" :colors="colors" @change="handleGeneralScoreChange" />
        </el-form-item>
        <el-form-item
          prop="breakdown1"
          label="服务是否满足需求"
          label-width="250px"
          v-if="form.score"
          required
        >
          <el-rate size="large" v-model="form.breakdown1" :colors="colors" />
        </el-form-item>
        <el-form-item
          prop="breakdown2"
          label="商品描述和服务是否一致"
          label-width="250px"
          v-if="form.score"
          required
        >
          <el-rate v-model="form.breakdown2" :colors="colors" />
        </el-form-item>
        <el-form-item
          prop="breakdown3"
          label="Tutor 是否沟通顺畅"
          label-width="250px"
          v-if="form.score"
          required
        >
          <el-rate v-model="form.breakdown3" :colors="colors" />
        </el-form-item>
        <el-form-item prop="content" label="评价内容">
          <el-input
            v-model="form.content"
            type="textarea"
            placeholder="展开说说对服务商品的想法吧..."
          />
        </el-form-item>
        <el-form-item prop="pictures" label="上传图片">
          <imgUploader v-model="form.images" :max-count="3" ref="uploadRef" />
        </el-form-item>
      </el-form>
      <div style="display: flex; justify-content: center">
        <el-button type="primary" @click="handleClick">提交评价</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import imgUploader from '@/components/imgUploader.vue'
import { useLoginStore, useOrderStore, useOrderManageStore } from '@/store'
import { storeToRefs } from 'pinia'
import { stringEllipsis, currencyFormat, tsToStr, responseUnwrapper } from '@/utils'
import currency from 'currency.js'
import type { OrderRateDTO } from '@/api/order/dto'
import { rateCreateNewRate } from '@/api'
import { ElMessage } from 'element-plus'
import { OrderStatusEnum, OrderStatusNameEnum } from '@/constants'

const emits = defineEmits(['closeDialog', 'update:modelValue'])
const { order, rateList } = storeToRefs(useOrderStore())
const loginStore = useLoginStore()
const orderManageStore = useOrderManageStore()
const { orderCount, tableData } = storeToRefs(orderManageStore)

const form = ref({
  score: 0,
  breakdown1: 0,
  breakdown2: 0,
  breakdown3: 0,
  content: '',
  images: []
})
const validateRate = (_: any, value: number, callback: any) => {
  setTimeout(() => {
    if (value < 1) {
      callback(new Error('请给出总体评价'))
    } else {
      callback()
    }
  }, 100)
}
const rules = ref({
  score: [{ validator: validateRate, trigger: 'blur' }]
})
const formRef = ref()

const handleGeneralScoreChange = (value: number) => {
  form.value.breakdown1 = value
  form.value.breakdown2 = value
  form.value.breakdown3 = value
}

const handleClick = () => {
  if (!formRef.value) return
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      const payload: OrderRateDTO = {
        orderId: order.value.id,
        serviceGoodsId: order.value.serviceGoods!.id,
        customerId: loginStore.userInfo.id,
        tutorId: order.value.tutorInfo!.id,
        content: form.value.content,
        score: form.value.score,
        breakdownScore: [form.value.breakdown1, form.value.breakdown2, form.value.breakdown3],
        images: form.value.images
      }
      rateCreateNewRate(payload).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('感谢您的宝贵评价～')
          // 这个判断是考虑 追评 的情况
          if (order.value.status !== OrderStatusNameEnum.FINISHED) {
            order.value.status = OrderStatusNameEnum.FINISHED
            orderCount.value[OrderStatusEnum.WAIT_RATE] =
              parseInt(orderCount.value[OrderStatusEnum.WAIT_RATE]) - 1 + ''
            tableData.value = tableData.value.filter((item) => item.id !== order.value.id)
          }
          rateList.value.push(data)
          handleCloseDialog()
        }
      })
    }
  })
}

const handleCloseDialog = () => {
  emits('closeDialog')
}

const colors = ref(['#99A9BF', '#F7BA2A', '#FF9900'])
</script>

<style scoped lang="less">
.order-info {
  display: flex;
  cursor: pointer;
  .order-image {
    min-width: 13.5rem;
    max-width: 13.5rem;
    min-height: 7.5rem;
    max-height: 7.5rem;
  }
  .order-title {
    font-size: 1.2rem;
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
  font-size: 1rem;
  .order-detail-label {
    color: var(--el-color-info);
    vertical-align: middle;
  }
  .order-detail-value {
    font-weight: 500;
  }
}

:deep(.el-dialog) {
  border-radius: 20px;
}
:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog__body) {
  padding: 10px 30px 30px;
}
</style>
