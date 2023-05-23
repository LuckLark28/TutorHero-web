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

      <div
        style="display: flex; justify-content: space-around; flex-wrap: wrap"
        v-if="services.length > 0"
      >
        <serviceGood
          v-for="(serviceGood, index) in services"
          :key="index"
          :serviceGood="serviceGood"
          style="padding-bottom: 1rem"
        />
      </div>
      <el-empty v-else description="暂无数据" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { ServiceBasicInfo } from '@/model'
import serviceGood from './serviceGood.vue'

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
