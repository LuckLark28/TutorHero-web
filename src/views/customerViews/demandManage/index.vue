<template>
  <div class="block-in-main">
    <el-tabs v-model="status" @tab-click="handleTabsChange" type="border-card">
      <el-tab-pane
        v-for="tab in demandStatusOptions"
        :key="tab.value"
        :name="tab.value"
        :label="tab.label"
        style="height: 700px"
      >
        <demandTableVue :store-object="demandManageStore" v-loading="loadingTable" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useDemandManageStore } from '@/store'
import type { TabsPaneContext } from 'element-plus'
import { storeToRefs } from 'pinia'
import demandTableVue from '@/views/sharedViews/demand/demandTable.vue'

const status = ref(0)

const demandManageStore = useDemandManageStore()
const { currentPage, pageSize } = storeToRefs(demandManageStore)

const loadingTable = ref(true)
const loadData = () => {
  demandManageStore.loadTableData(status.value + '').then(() => {
    loadingTable.value = false
  })
}

loadData()

const handleTabsChange = (tab: TabsPaneContext) => {
  status.value = tab.props.name! as number
  loadData()
}

watch(currentPage, () => {
  loadData()
})

watch(pageSize, () => {
  loadData()
})

const demandStatusOptions = [
  {
    label: 'TutorHero 竞价中',
    value: 0
  },
  {
    label: '已成交',
    value: 1
  },
  {
    label: '已超时失效',
    value: 2
  },
  {
    label: '待支付',
    value: 3
  }
]
</script>

<style scoped lang="less"></style>
