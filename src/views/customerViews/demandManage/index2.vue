<template>
  <div>
    <el-tabs v-model="status" @tab-click="handleTabsChange" type="border-card" style="height: calc(100vh - 4rem);">
      <el-tab-pane
        v-for="tab in demandStatus"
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
import { useRouter } from 'vue-router'
import { demandStatus } from '@/constants'

const router = useRouter()
const pathParams = router.currentRoute.value.query

const status = ref(pathParams.status as string ?? 'bidding')

const demandManageStore = useDemandManageStore()
const { currentPage, pageSize } = storeToRefs(demandManageStore)

const loadingTable = ref(true)
const loadData = () => {
  demandManageStore.loadTableData(demandStatus.filter(e => e.value === status.value)[0].label).then(() => {
    loadingTable.value = false
  })
}

loadData()

const handleTabsChange = (tab: TabsPaneContext) => {
  status.value = tab.props.name! as string
  loadData()
}

watch(currentPage, () => {
  loadData()
})

watch(pageSize, () => {
  loadData()
})


</script>

<style scoped lang="less"></style>
