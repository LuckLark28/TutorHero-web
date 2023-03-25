<template>
  <div style="width: 80rem; margin: 1.8rem auto;">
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

      <div style="display: flex; justify-content: space-around; flex-wrap: wrap">
        <serviceGood
          v-for="(serviceGood, index) in services"
          :key="index"
          :serviceGood="serviceGood"
          style="padding-bottom: 1rem"
        />
      </div>
    </el-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Service } from '@/dao'

export default defineComponent({
  name: 'GoodsCardLayout',
  props: {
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
      type: Array as PropType<Service[]>,
      required: true
    }
  },
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.header {
  font-size: 2rem;
  font-weight: bold;
}
</style>
