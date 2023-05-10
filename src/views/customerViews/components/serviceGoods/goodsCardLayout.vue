<template>
  <div style="width: 80%; margin: 1.8rem auto">
    <el-card>
      <template #header>
        <div style="display: flex; justify-content: space-between">
          <span class="header">{{ title }}</span>
          <textActionButton
            style="font-size: 1.2rem"
            type="primary"
            :underline="false"
            v-if="showActionButton"
          >
            {{ actionButtonText }}
          </textActionButton>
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
import textActionButton from '@/components/textActionButton.vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  showActionButton: {
    type: Boolean,
    default() {
      return false
    }
  },
  actionButtonText: {
    type: String,
    default() {
      return '查看更多'
    }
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
}
</style>
