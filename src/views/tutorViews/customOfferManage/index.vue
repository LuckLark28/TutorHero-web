<template>
  <div class="block-in-main">
    <h2>我的报价单</h2>
    <el-tabs v-model="status" @tab-click="handleTabsChange" type="border-card">
      <el-tab-pane
        v-for="tab in demandStatusOptions"
        :key="tab.value"
        :name="tab.value"
        :label="tab.label"
        style="height: 700px"
      >
        <customOfferTable v-loading="loadingTable" />
      </el-tab-pane>
    </el-tabs>
    <div style="display: flex; justify-content: right; margin-top: 1rem">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        small
        background
        layout="total, prev, pager, next"
        :total="total"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCustomOfferManageStore } from '@/store'
import type { TabsPaneContext } from 'element-plus'
import { storeToRefs } from 'pinia'
import customOfferTable from './customOfferTable.vue'

const status = ref(0)

const customOfferManageStore = useCustomOfferManageStore()
const { currentPage, pageSize, total } = storeToRefs(customOfferManageStore)

const loadingTable = ref(true)
const loadData = () => {
  customOfferManageStore.loadTableData(status.value).then(() => {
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

const demandStatusOptions = [
  {
    label: '待接受',
    value: 0
  },
  {
    label: '已接受',
    value: 1
  },
  {
    label: '竞标失败',
    value: 3
  },
  {
    label: '超时失效',
    value: 2
  }
]
</script>

<style scoped lang="less"></style>
