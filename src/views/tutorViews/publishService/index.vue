<template>
  <div>
    <globalHeader />
    <div style="background-color: var(--el-fill-color-light)">
      <div style="width: 80%; margin: 0 auto">
        <flexStepper v-model="stepValue" :step-titles="stepTitles" :freeze="!stepJumpEnabeld" />
      </div>
    </div>
    <div class="wrapper">
      <el-card style="width: 60rem; margin: 2rem auto; padding: 1rem 2rem">
        <basicInfo
          @handleNextStep="nextStep"
          :hidden="stepValue !== 0"
          @has-changed="freezeStepJump"
        />
        <price @handleNextStep="nextStep" :hidden="stepValue !== 1" @has-changed="freezeStepJump" />
        <description @handleNextStep="nextStep" :hidden="stepValue !== 2" />
        <!-- <preview v-else-if="stepValue === 3" /> -->
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import globalHeader from '../components/globalHeader.vue'
import flexStepper from '@/components/flexStepper.vue'
import basicInfo from './basicInfo.vue'
import description from './description.vue'
import price from './price.vue'
import preview from './preview.vue'

const stepValue = ref(0)
const stepTitles = ref(['基础信息', '配置价格', '商品详情', '立即发布'])
const nextStep = (step: number) => {
  stepValue.value = step
}

const stepJumpEnabeld = ref(true)
const freezeStepJump = (isChanged: boolean) => {
  stepJumpEnabeld.value = !isChanged
}

// 监听浏览器刷新事件, 如果数据被修改，则提醒用户
window.onbeforeunload = (event) => {
  event.preventDefault()
  event.returnValue = ''
}
onUnmounted(() => {
  window.onbeforeunload = null
})
</script>

<style scoped lang="less">
.wrapper {
  width: 80%;
  margin: 0 auto;
}
</style>
