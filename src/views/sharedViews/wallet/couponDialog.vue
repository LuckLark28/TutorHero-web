<template>
  <div>
    <el-dialog
      :model-value="true"
      width="500px"
      title="优惠券列表"
      align="center"
    >
      <el-card v-for="coupon in couponList" :key="coupon.id">

      </el-card>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { PropType } from 'vue';
import type { Coupon } from '@/model'

defineProps({
  couponList: {
    type: Array as PropType<Coupon[]>,
    required: true,
  }
})

</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 10px;
}
</style>
