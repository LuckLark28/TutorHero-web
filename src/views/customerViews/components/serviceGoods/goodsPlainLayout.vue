<template>
  <div>
    <div style="display: flex; justify-content: space-between">
      <div class="header">
        <slot name="header"></slot>
      </div>
    </div>
    <div
      style="display: flex; justify-content: space-between; flex-wrap: wrap"
      v-if="services.length > 0"
    >
      <serviceGood
        v-for="(item, index) in services"
        :key="index"
        :serviceGood="item"
      />
    </div>
    <el-empty v-else description="暂无数据" />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import serviceGood from './serviceGood.vue'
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
