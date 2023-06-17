<template>
  <div>
    <div style="min-width: 1080px;">
      <el-steps :space="200" :active="activeStep" simple finish-status="success">
        <el-step v-for="item in stepTitles" :key="item" :title="item" />
      </el-steps>
    </div>
    <div class="wrapper block-in-main">
      <tutorProfileForm :hidden="activeStep !== 0" @next-step="activeStep = 1" />
      <educationBackground
        :hidden="activeStep !== 1"
        @next-step="activeStep = 2"
        @last-step="activeStep = 0"
      />
      <accountSecurity :hidden="activeStep !== 2" @last-step="activeStep = 1" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import tutorProfileForm from './tutorProfileForm.vue'
import educationBackground from './educationBackground.vue'
import accountSecurity from './accountSecurity.vue'

const activeStep = ref(0)

const stepTitles = ref(['完善个人资料', '填写学历背景', '完善账户安全'])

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
.header {
  width: 80%;
  margin: 0 auto;
  display: flex;
  .title {
    line-height: 4rem;
    vertical-align: middle;
    font-size: 1.6rem;
    font-weight: 900;
  }
}
.stepper {
  background-color: white;
}
.wrapper {
  margin: 3rem auto;
}
</style>
