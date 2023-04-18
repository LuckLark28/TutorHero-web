<template>
  <div>
    <el-dialog
      v-model="centerDialogVisible"
      width="50%"
      top="10vh"
      center
      :close-on-press-escape="false"
      :close-on-click-modal="false"
      @close="handleCloseDialog"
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
        <briefDescriptionForm
          :hidden="currentStep !== 0"
          @saveBriefDescription="saveBriefDescription"
        />
        <timeAndBudgetForm
          :hidden="currentStep !== 1"
          @saveTimeAndBudget="saveTimeAndBudget"
          @lastStep="currentStep = 0"
        />
        <postSuccess
          v-if="currentStep === 3"
          @handleCloseDialog="handleCloseDialog"
          :demandObject="demandObject"
        />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue'
import { Edit, Calendar, SuccessFilled } from '@element-plus/icons-vue'
import briefDescriptionForm from './briefDescriptionForm.vue'
import timeAndBudgetForm from './timeAndBudgetForm.vue'
import postSuccess from './postSuccess.vue'
import type { BriefInformationForm, TimeAndBudgetForm } from './model'
import type { Demand } from '@/model'
import { postDemand } from '@/api'
import { responseUnwrapper } from '@/utils'
import { ElMessage } from 'element-plus'

const emit = defineEmits(['closePostDemandDialog'])

const centerDialogVisible = ref(true)
const currentStep = ref(0)

const demandObject: Demand = {
  id: '123',
  userId: '123',
  category: '',
  majorDirection: [],
  title: '',
  detail: '',
  attachments: [],
  timeToDeliver: 0,
  budget: 0
}

const handleCloseDialog = () => {
  emit('closePostDemandDialog')
}

const saveBriefDescription = (data: BriefInformationForm) => {
  demandObject.category = data.primaryCategory
  demandObject.majorDirection = data.majorDirection
  demandObject.detail = data.demandDetail
  demandObject.attachments = data.attachments
  demandObject.universityId = data.universityId
  demandObject.courseCode = data.courseCode
  currentStep.value = 1
}

const saveTimeAndBudget = (data: TimeAndBudgetForm) => {
  demandObject.budget = data.hasBudget ? 0 : data.budget!
  demandObject.timeToDeliver = data.hasTimeLimit ? 0 : data.timeToDeliverTs

  // postDemand(demandObject).then((res) => {
  //   const resData = responseUnwrapper(res)
  //   if (resData) {
  //     demandObject.id = resData.id
  //     demandObject.timeToDeliver = resData.timeToDeliver
  //     currentStep.value = 3
  //   } else {
  //     ElMessage.error('提交需求失败，请重新提交！')
  //   }
  // })
  currentStep.value = 3
}
</script>

<style scoped lang="less"></style>
