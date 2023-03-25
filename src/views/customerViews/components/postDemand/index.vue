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

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { Edit, Calendar, SuccessFilled } from '@element-plus/icons-vue'
import briefDescriptionForm from './briefDescriptionForm.vue'
import timeAndBudgetForm from './timeAndBudgetForm.vue'
import postSuccess from './postSuccess.vue'
import type { BriefInformationForm, TimeAndBudgetForm } from './model'
import type { Demand } from '@/dao'
import { postDemand } from '@/service'
import { responseUnwrapper } from '@/utils'
import { ElMessage } from 'element-plus'

export default defineComponent({
  name: 'PostDemand',
  components: {
    briefDescriptionForm,
    timeAndBudgetForm,
    postSuccess
  },
  setup(_, { emit }) {
    const centerDialogVisible = ref(true)
    const currentStep = ref(0)

    const demandObject: Demand = {
      primaryCategory: '',
      majorDirection: [],
      demandDetail: '',
      attachments: [],
      timeToDeliverTs: 0,
      budget: 0
    }

    const handleCloseDialog = () => {
      emit('closePostDemandDialog')
    }

    const saveBriefDescription = (data: BriefInformationForm) => {
      ;(demandObject.primaryCategory = data.primaryCategory),
        (demandObject.majorDirection = data.majorDirection)
      demandObject.demandDetail = data.demandDetail
      demandObject.attachments = data.attachments
      demandObject.universityUuid = data.universityUuid
      demandObject.courseCode = data.courseCode
      currentStep.value = 1
    }

    const saveTimeAndBudget = (data: TimeAndBudgetForm) => {
      demandObject.budget = data.hasBudget ? 0 : data.budget!
      demandObject.timeToDeliverTs = data.hasTimeLimit ? 0 : data.timeToDeliverTs

      postDemand(demandObject).then((res) => {
        if (res.rc === 0) {
          const resData = responseUnwrapper(res)
          demandObject.demandId = resData!.demandId
          demandObject.timeToDeliverStr = resData!.timeToDeliverStr
          currentStep.value = 3
        } else {
          ElMessage.error('提交需求失败，请重新提交！')
        }
      })
    }

    return {
      centerDialogVisible,
      currentStep,
      demandObject,
      handleCloseDialog,
      saveBriefDescription,
      saveTimeAndBudget,
      Edit,
      Calendar,
      SuccessFilled
    }
  }
})
</script>

<style scoped lang="less"></style>
