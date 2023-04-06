<template>
  <div>
    <el-card>
      <el-row class="info-row">
        <el-col :span="6">
          <div style="font-size: 1rem; font-weight: bold;">消息通知</div>
          <p style="line-height: 1.5rem; font-size: 14px; color: var(--el-text-color-primary);">
            为了保证重要的订单交付信息能够及时通知到您，一些消息提醒是<span style="color: red;">无法关闭</span>的!
          </p>
        </el-col>
        <el-col :span="8" :offset="4">
          <div style="font-size: 1rem; font-weight: bold;">类型</div>
          <p class="type-item">聊天室信息</p>
          <p class="type-item">订单消息</p>
          <p class="type-item">订单状态更新</p>
          <p class="type-item">评价提醒</p>
          <p class="type-item">tutor 评语</p>
        </el-col>
        <el-col :span="6">
          <div style="font-size: 1rem; font-weight: bold;">邮件</div>
          <p class="type-item">
            <el-checkbox v-model="chatRoomMessage" />
          </p>
          <p class="type-item">
            <el-checkbox v-model="orderMessage" />
          </p>
          <p class="type-item">
            <el-checkbox v-model="orderStatusUpdate" />
          </p>
          <p class="type-item">
            <el-checkbox v-model="rateReminder" />
          </p>
          <p class="type-item">
            <el-checkbox v-model="tutorComment" />
          </p>
        </el-col>
      </el-row>
      <el-divider />

      <div style="font-size: 1rem; font-weight: bold; margin-left: 1rem;">实时消息提醒</div>
      <el-row class="info-row">
        <el-col :span="6"></el-col>
        <el-col :span="8" :offset="4">
          <p class="type-item">
            允许实时消息弹窗
            <el-button link type="primary" @click="showDemoMessage">试试效果</el-button>
          </p>
          <p class="type-item">
            允许声音
            <el-button link type="primary" @click="showDemoAudio">试试效果</el-button>
          </p>
        </el-col>
        <el-col :span="6">
          <p class="type-item">
            <el-switch v-model="allowRealTimeMessage" />
          </p>
          <p class="type-item">
            <el-switch v-model="allowSound" />
          </p>
        </el-col>
      </el-row>

    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, h } from 'vue';
import { ElNotification } from 'element-plus';

const chatRoomMessage = ref(true)
const orderMessage = ref(true)
const orderStatusUpdate = ref(true)
const rateReminder = ref(true)
const tutorComment = ref(true)

const allowRealTimeMessage = ref(true)
const allowSound = ref(true)

const showDemoMessage = () => {
  ElNotification({
    title: '哈喽!',
    // message: h('p', { style: 'color: black' }, '欢迎来到 TutorHeroes!'),
    message: '<img style="width: 40px" src="/src/assets/home/banner.svg"><span style="color: black">欢迎来到 TutorHeroes!</span>',
    duration: 3000,
    dangerouslyUseHTMLString: true,
  })
}

const showDemoAudio = () => {
  new Audio('/src/assets/notification.mp3').play()
}

</script>

<style scoped lang="less">
.type-item {
  color: var(--el-text-color-primary);
  line-height: 1.5rem;
  font-size: 14px;
}
.info-row {
  margin: 1rem 0 3rem 1rem;
  vertical-align: middle;
}
:deep(.el-checkbox) {
  height: 20px;
}
:deep(.el-switch) {
  height: 20px;
}
</style>
