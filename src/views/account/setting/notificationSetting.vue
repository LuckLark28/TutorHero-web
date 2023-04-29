<template>
  <div>
    <el-card v-loading="loading">
      <el-row class="info-row">
        <el-col :span="6">
          <div style="font-size: 1rem; font-weight: bold">消息通知</div>
          <p style="line-height: 1.5rem; font-size: 14px; color: var(--el-text-color-primary)">
            为了保证重要的订单交付信息能够及时通知到您，一些消息提醒是<span style="color: red"
              >无法关闭</span
            >的!
          </p>
        </el-col>
        <el-col :span="8" :offset="4">
          <div style="font-size: 1rem; font-weight: bold">类型</div>
          <p class="type-item">聊天室信息</p>
          <p class="type-item">订单消息</p>
          <p class="type-item">订单状态更新</p>
          <p class="type-item">评价提醒</p>
          <p class="type-item">tutor 评语</p>
        </el-col>
        <el-col :span="6">
          <div style="font-size: 1rem; font-weight: bold">邮件</div>
          <p class="type-item">
            <el-checkbox
              v-model="notificationSetting.chatroomNotification"
              @change="(val: boolean) => handleChangeNotification(val, 'chatroomNotification')"
            />
          </p>
          <p class="type-item">
            <el-checkbox
              v-model="notificationSetting.orderActivityNotification"
              @change="(val: boolean) => handleChangeNotification(val, 'orderActivityNotification')"
            />
          </p>
          <p class="type-item">
            <el-checkbox
              v-model="notificationSetting.orderStatusUpdateNotification"
              @change="(val: boolean) => handleChangeNotification(val, 'orderStatusUpdateNotification')"
            />
          </p>
          <p class="type-item">
            <el-checkbox
              v-model="notificationSetting.rateReminderNotification"
              @change="(val: boolean) => handleChangeNotification(val, 'rateReminderNotification')"
            />
          </p>
          <p class="type-item">
            <el-checkbox
              v-model="notificationSetting.tutorCommentNotification"
              @change="(val: boolean) => handleChangeNotification(val, 'tutorCommentNotification')"
            />
          </p>
        </el-col>
      </el-row>
      <el-divider />

      <div style="font-size: 1rem; font-weight: bold; margin-left: 1rem">实时消息提醒</div>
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
            <el-switch
              v-model="notificationSetting.allowRealTimeMessage"
              @change="(val: boolean) => handleChangeNotification(val, 'allowRealTimeMessage')"
            />
          </p>
          <p class="type-item">
            <el-switch
              v-model="notificationSetting.allowAudio"
              @change="(val: boolean) => handleChangeNotification(val, 'allowAudio')"
            />
          </p>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import type { NotificationSetting } from '@/model'
import { userGetNotificationSetting, userUpdateNotificationSetting } from '@/api'
import { responseUnwrapper, getAssetsFile } from '@/utils'

const loading = ref(false)
const notificationSetting = ref<NotificationSetting>({
  chatroomNotification: false,
  orderActivityNotification: false,
  orderStatusUpdateNotification: false,
  rateReminderNotification: false,
  tutorCommentNotification: false,
  allowRealTimeMessage: false,
  allowAudio: false
})

userGetNotificationSetting().then((res) => {
  const data = responseUnwrapper(res)

  if (data) {
    notificationSetting.value = res.data
    loading.value = false
  }
})

const handleChangeNotification = (val: boolean, type: string) => {
  ElMessageBox.confirm('确认修改吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      userUpdateNotificationSetting(type, val).then((res) => {
        if (res.success) {
          ElMessage.success('修改成功！')
        } else {
          ElMessage.error('修改失败, 请重试或联系客服！')
        }
      })
    })
    .catch(() => {
      notificationSetting.value[type as keyof typeof notificationSetting.value] = !val
    })
}

const showDemoMessage = () => {
  ElNotification({
    title: '哈喽!',
    message: `<img style="width: 40px" src=${getAssetsFile(
      'home/banner.svg'
    )}><span style="color: black">欢迎来到 TutorHeroes!</span>`,
    duration: 3000,
    dangerouslyUseHTMLString: true
  })
}

const showDemoAudio = () => {
  new Audio(getAssetsFile('globalStatic/notification.mp3')).play()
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
