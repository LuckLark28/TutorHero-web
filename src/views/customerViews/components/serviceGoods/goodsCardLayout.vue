<template>
  <div>
    <el-card>
      <template #header>
        <div style="display: flex; justify-content: space-between">
          <div class="header">
            <slot name="header"></slot>
          </div>
        </div>
      </template>
      <el-row v-if="services.length > 0">
        <el-col :span="6" v-for="(serviceGood, index) in services" :key="index">
          <serviceGoodView
            :serviceGood="serviceGood"
            style="margin: 10px;"
          />
        </el-col>
      </el-row>
      <el-empty v-else description="暂无数据" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { ServiceBasicInfo } from '@/model'
import serviceGoodView from './serviceGood.vue'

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
}
</style>
