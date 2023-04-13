<template>
  <div>
    <globalHeader />
    <div style="background-color: var(--el-fill-color-light)">
      <div style="width: 80rem; margin: 0 auto">
        <flexStepper v-model="stepValue" :step-titles="stepTitles" :freeze="!stepJumpEnabeld" />
      </div>
    </div>
    <div class="wrapper">
      <basicInfo @handleNextStep="nextStep" v-if="stepValue===0" @has-changed="freezeStepJump" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import globalHeader from '../components/globalHeader.vue'
import flexStepper from '@/components/flexStepper.vue'
import basicInfo from './basicInfo.vue'

const stepValue = ref(1)
const stepTitles = ref(['基础信息', '商品详情', '服务要求', '服务案例', '立即发布'])
const nextStep = (step: number) => {
  stepValue.value = step
}

const stepJumpEnabeld = ref(true)
const freezeStepJump = (isChanged: boolean) => {
  stepJumpEnabeld.value = !isChanged
}
</script>

<style scoped lang="less">
.wrapper {
  width: 80rem;
  margin: 0 auto;
}
</style>
