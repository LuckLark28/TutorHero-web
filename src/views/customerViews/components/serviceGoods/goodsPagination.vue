<template>
  <div>
    <div class="search-bar">
      <el-space :size="40">
        <filterInputPopover :popover-title="'学校'" :button-title="'学校'">
          <template #popover-content> content </template>
        </filterInputPopover>
        <filterInputPopover :popover-title="'Tutor'" :button-title="'Tutor'">
          <template #popover-content> content </template>
        </filterInputPopover>
        <filterInputPopover :popover-title="'预算'" :button-title="'预算'">
          <template #popover-content> content </template>
        </filterInputPopover>
        <filterInputPopover :popover-title="'交付时间'" :button-title="'交付时间'">
          <template #popover-content> content </template>
        </filterInputPopover>
      </el-space>
    </div>
    <div class="service-goods">
      <serviceGood
        v-for="(item, index) in services"
        :key="index"
        :serviceGood="item"
        style="margin: 1rem 0"
      />
    </div>
    <el-pagination
      background
      layout="prev, pager, next, jumper"
      :total="1000"
      :current-page="page"
      :page-size="offset"
      @current-change="handleCurrentChange"
      class="pagination"
    />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import filterInputPopover from '../filterInputPopover.vue'
import serviceGood from './serviceGood.vue'

import type { ServiceBasicInfo } from '@/model'

defineProps({
  services: {
    type: Array as PropType<ServiceBasicInfo[]>,
    required: true
  },
  page: {
    type: Number,
    default() {
      return 1
    }
  },
  offset: {
    type: Number,
    default() {
      return 24
    }
  }
})

const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
}
</script>

<style scoped lang="less">
.service-goods {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}
.pagination {
  justify-content: center;
  margin-top: 1.2rem;
}
.search-bar {
  margin-bottom: 1rem;
}
</style>
