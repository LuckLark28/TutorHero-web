<template>
  <div class="block-in-main">
    <div style="display: flex; justify-content: space-between;">
      <h2 style="margin-top: 0;">我的案例库</h2>
      <el-button :icon="CirclePlus" size="large" type="primary" @click="handleCreateNew">
        新建案例
      </el-button>
    </div>
    <el-tabs v-model="businessType" @tab-click="handleTabsChange" type="border-card">
      <el-tab-pane
        v-for="tab in BUSINESS_TYPE.slice(1)"
        :key="tab.value"
        :name="tab.value"
        :label="tab.label"
        style="overflow-y: scroll; height: 700px"
      >
        <el-row>
          <el-col v-bind="rowConfig" v-for="(item, index) in tableData" :key="index">
            <caseCardVue :item="item" :show-button="true" />
          </el-col>
        </el-row>
      </el-tab-pane>
    </el-tabs>
    <div style="display: flex; justify-content: right; margin-top: 1rem">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="8"
        small
        background
        layout="total, prev, pager, next"
        :total="total"
      />
    </div>
    <caseDialog v-if="caseDialogVisible" @close-dialog="caseDialogVisible = false" :mode="caseDialogMode" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCaseManageStore } from '@/store'
import { storeToRefs } from 'pinia'
import { CirclePlus } from '@element-plus/icons-vue'
import caseDialog from './caseDialog.vue'
import caseCardVue from '@/views/sharedViews/serviceDetail/caseCard.vue'
import { SERVICE_TYPE_NUMBER_MAP, BUSINESS_TYPE } from '@/constants'
import type { TabsPaneContext } from 'element-plus'

const customOfferManageStore = useCaseManageStore()
const { tableData, currentPage, total } = storeToRefs(customOfferManageStore)

const businessType = ref(SERVICE_TYPE_NUMBER_MAP['留学申请'])

const loadingTable = ref(true)
const loadData = () => {
  customOfferManageStore.loadTableData({
    businessType: businessType.value
  }).then(() => {
    loadingTable.value = false
  })
}

loadData()

const handleTabsChange = (tab: TabsPaneContext) => {
  businessType.value = tab.props.name! as number
  loadData()
}

watch(currentPage, () => {
  loadData()
})

const caseDialogVisible = ref(false)
const caseDialogMode = ref('add')
const handleCreateNew = () => {
  caseDialogMode.value = 'add'
  caseDialogVisible.value = true
}

const rowConfig = {
  xs: 12,
  sm: 8,
  md: 8,
  lg: 6,
  xl: 6,
}

</script>

<style scoped lang="less">
</style>
