<template>
  <div style="width: 80%; margin: 1.8rem auto">
    <div style="display: flex; justify-content: space-between">
      <div class="header">
        {{ title }}
      </div>
      <textActionButton style="font-size: 1.2rem" type="primary" :underline="false">
        查看更多
      </textActionButton>
    </div>
    <div style="display: flex; justify-content: space-between; flex-wrap: wrap">
      <serviceGood v-for="(item, index) in services" :key="index" :serviceGood="item" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import serviceGood from './serviceGood.vue'
import type { ServiceBasicInfo } from '@/model'

defineProps({
  title: {
    type: String,
    required: true
  },
  services: {
    type: Array as PropType<ServiceBasicInfo[]>,
    required: true
  }
})
</script>

<style scoped lang="less">
.header {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 20px;
}
</style>
