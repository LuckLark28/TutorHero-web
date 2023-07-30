<template>
  <div>
    <div style="display: flex; justify-content: space-between">
      <div class="header">
        <slot name="header"></slot>
      </div>
    </div>
    <el-row v-if="services.length > 0">
      <el-col :span="6" v-for="(serviceGood, index) in services" :key="index">
        <serviceGoodView
          :serviceGood="serviceGood"
          style="margin: 10px;"
        />
      </el-col>
    </el-row>
    <!-- <el-space v-if="services.length > 0" wrap :size="50">
    </el-space> -->
    <el-empty v-else description="暂无数据" />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import serviceGoodView from '@/views/customerViews/components/serviceGoods/serviceGood.vue'
import type { ServiceBasicInfo } from '@/model'

defineProps({
  services: {
    type: Array as PropType<ServiceBasicInfo[]>,
    required: true
  }
})
</script>

<style scoped lang="less">
.header {
  width: 100%;
  font-size: 1.8rem;
  font-weight: bold;
  margin: 1.5rem 0;
}
</style>
