<template>
  <div>
    <div style="width: 100%; border-bottom: 1px solid gray">
      <div class="header">
        <el-link class="title" :underline="false" href="/">TutorHero</el-link>
      </div>
    </div>
    <el-steps :space="200" :active="activeStep" simple finish-status="success">
      <el-step v-for="item in stepTitles" :key="item" :title="item" />
    </el-steps>
    <div class="wrapper">
      <breakdown v-if="activeStep === 0" @next-step="activeStep = 1" />
      <tutorProfileForm :hidden="activeStep !== 1" @next-step="activeStep = 2" @last-step="activeStep = 0" />
      <educationBackground :hidden="activeStep !== 2" @next-step="activeStep = 3" @last-step="activeStep = 1" />
      <accountSecurity :hidden="activeStep !== 3" @last-step="activeStep = 2" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import breakdown from './breakdown.vue';
import tutorProfileForm from './tutorProfileForm.vue';
import educationBackground from './educationBackground.vue';
import accountSecurity from './accountSecurity.vue';

const activeStep = ref(0)

const stepTitles = ref([
  '准备',
  '完善个人资料',
  '了解平台规约',
  '账户安全'
])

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
  width: 80%;
  margin: 3rem auto;
}
</style>
