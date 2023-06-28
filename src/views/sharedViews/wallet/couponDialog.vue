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
      <el-card :body-style="{ padding: '10px 50px 20px'}" v-for="coupon in couponList" :key="coupon.id" class="coupon-card" @click="cardClickCallback(coupon)">
        <h2 style="text-align: center;">
          {{ coupon.coupon.name }}
          <el-tooltip
            effect="dark"
            placement="top"
            :content="coupon.coupon.description"
            >
            <el-icon><QuestionFilled /></el-icon>
          </el-tooltip>
        </h2>
        <div style="display: flex; justify-content: center;">
          <el-tag>有效期至: {{ tsToStr(coupon.timeExpired) }}</el-tag>
        </div>
      </el-card>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import type { Coupon } from '@/model'
import { tsToStr } from '@/utils';

const emits = defineEmits(['closeDialog'])

defineProps({
  couponList: {
    type: Array as PropType<Coupon[]>,
    required: true,
  },
  cardClickCallback: {
    type: Function,
    default() {
      return () => {}
    }
  }
})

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
