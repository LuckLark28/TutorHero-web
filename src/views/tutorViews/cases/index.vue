<template>
  <div class="block-in-main">
    <div style="display: flex; justify-content: space-between;">
      <h2 style="margin-top: 0;">我的案例库</h2>
      <el-button :icon="CirclePlus" size="large" type="primary" @click="handleCreateNew">
        新建案例
      </el-button>
    </div>
    <el-tabs v-model="status" @tab-click="handleTabsChange" type="border-card">
      <el-tab-pane
        v-for="tab in demandStatusOptions"
        :key="tab.value"
        :name="tab.value"
        :label="tab.label"
        style="height: 700px"
      >
        <div style="display: flex; flex-wrap: wrap;">
          <el-card class="case-card" v-for="(item, index) in tableData" :key="index">
            <!-- <h2>标题</h2> -->
            <p>{{ item }}</p>
            <el-image :src="image" v-for="image in item.files" :key="image" />
            <el-tag>{{ item.universityBasicInfo.chineseName }}</el-tag>
            <el-tag>{{ item.courseCategory.chineseName }}</el-tag>
            <el-tag v-if="item.lot">{{ item.lot }}</el-tag>
          </el-card>
        </div>
        <!-- <caseTable v-loading="loadingTable" /> -->
      </el-tab-pane>
    </el-tabs>
    <div style="display: flex; justify-content: right; margin-top: 1rem">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="15"
        small
        background
        layout="total, prev, pager, next"
        :total="total"
      />
    </div>
    <caseDialog v-if="createNewCaseDialogVisible" @close-dialog="createNewCaseDialogVisible = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCaseManageStore } from '@/store'
import type { TabsPaneContext } from 'element-plus'
import { storeToRefs } from 'pinia'
import { CirclePlus } from '@element-plus/icons-vue'
import caseDialog from './caseDialog.vue'
import caseTable from './caseTable.vue'

const status = ref(0)

const customOfferManageStore = useCaseManageStore()
const { tableData, currentPage, total } = storeToRefs(customOfferManageStore)

const loadingTable = ref(true)
const loadData = () => {
  customOfferManageStore.loadTableData({}).then(() => {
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

const createNewCaseDialogVisible = ref(false)
const handleCreateNew = () => {
  createNewCaseDialogVisible.value = true
}

const demandStatusOptions = [
  {
    label: '客户可见',
    value: 0
  },
  {
    label: '待审核',
    value: 1
  },
  {
    label: '用户不可见',
    value: 2
  },
]

</script>

<style scoped lang="less">
.case-card {
  width: 20rem;
  height: 20rem;
}
</style>
