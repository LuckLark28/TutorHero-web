<template>
  <div>
    <el-dialog
      :model-value="true"
      width="50%"
      top="10vh"
      center
      :close-on-press-escape="false"
      :close-on-click-modal="false"
      @close="postDemandStore.showPostDemandDialog = false"
    >
      <template #header>
        <h2>发布学业需求</h2>
      </template>
      <div style="padding: 0 50px">
        <el-steps :active="currentStep" simple finish-status="success">
          <el-step title="描述学业需求" :icon="Edit" />
          <el-step title="时间和预算" :icon="Calendar" />
          <el-step title="发布成功" :icon="SuccessFilled" />
        </el-steps>
        <briefDescriptionForm :hidden="currentStep !== 0" />
        <timeAndBudgetForm :hidden="currentStep !== 1" />
        <postSuccess v-if="currentStep === 2" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { Edit, Calendar, SuccessFilled } from '@element-plus/icons-vue'
import briefDescriptionForm from './briefDescriptionForm.vue'
import timeAndBudgetForm from './timeAndBudgetForm.vue'
import postSuccess from './postSuccess.vue'
import { usePostDemandStore } from '@/store'
import { storeToRefs } from 'pinia'

const postDemandStore = usePostDemandStore()
const { currentStep } = storeToRefs(postDemandStore)
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
