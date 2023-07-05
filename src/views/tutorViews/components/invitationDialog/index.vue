<template>
  <div>
    <el-dialog :model-value="true" width="800px" top="12vh" @close="handleCloseDialog">
      <h1 class="title">
        邀请朋友，两人都可以获得
        <span
          style="
            font-size: 1.4rem;
            background-color: var(--el-color-danger);
            color: white;
            border-radius: 10px;
            padding: 2px 6px;
          "
          >佣金10%减免券</span
        >
      </h1>
      <h2 class="subtitle">
        您已成功推荐 {{ inviteCount }} 位朋友成为 TutorHero
        <el-link type="primary" href="/wallet">我的优惠券</el-link>
      </h2>
      <el-divider></el-divider>
      <div class="invitation">
        <el-card>
          <h2>专属邀请码</h2>
          <h4>朋友输入邀请码完成注册，即算邀请成功</h4>
          <h1 class="invitation-code">{{ code }}</h1>
          <el-button type="primary" size="large" @click="copyCode">复制邀请码</el-button>
        </el-card>
        <el-card>
          <h2>专属邀请链接</h2>
          <h4>朋友通过邀请链接完成注册，即算邀请成功</h4>
          <h4 class="invitation-code">{{ link }}</h4>
          <el-button type="primary" size="large" @click="copyLink">复制邀请连接</el-button>
        </el-card>
      </div>
      <el-divider></el-divider>
      <h1 class="title">如何才知道邀请成功?</h1>
      <h3 class="subtitle">邀请成功后，会有系统通知告诉您！</h3>
      <h3 class="subtitle">
        同时您可以在 <el-link type="primary" href="/wallet">我的优惠券</el-link> 中查看优惠券
      </h3>
      <h3 class="subtitle">
        被他人邀请？<el-button link type="primary" @click="handleEnterCode"
          >填写他的邀请码</el-button
        >
      </h3>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { userGetInviteCode, tutorGetInvited, tutorGetInviteCount } from '@/api'
import { responseUnwrapper } from '@/utils'
import { ElMessage, ElMessageBox } from 'element-plus'

const emits = defineEmits(['closeDialog'])

const handleCloseDialog = () => {
  emits('closeDialog')
}

const link = ref('')
const code = ref('')
userGetInviteCode().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    code.value = data
    link.value = `www.tutorhero.top/s2/${data}`
  }
})

const inviteCount = ref(0)
tutorGetInviteCount().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    inviteCount.value = data
  }
})

const copyLink = () => {
  navigator.clipboard.writeText(link.value)
}

const copyCode = () => {
  navigator.clipboard.writeText(code.value)
}

const handleEnterCode = () => {
  ElMessageBox.prompt('请输入邀请码', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    // inputPattern: /\d{6}/,
    inputPattern: /^[a-zA-Z0-9]{12}$/,
    inputErrorMessage: '邀请码格式不正确'
  })
    .then(({ value }) => {
      if (value === code.value) {
        ElMessage.error('不能填写自己的邀请码')
        return
      }
      tutorGetInvited(value).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('成功绑定邀请关系！')
        }
      })
    })
    .catch(() => {})
}
</script>

<style scoped lang="less">
.title {
  text-align: center;
  color: var(--el-color-black);
}

.subtitle {
  text-align: center;
  color: gray;
}

.invitation {
  display: flex;
  text-align: center;
  justify-content: space-evenly;
  .invitation-code {
    border-radius: 10px;
    height: 2.5rem;
    line-height: 2.5rem;
    background-color: var(--el-color-info-light-7);
  }
}

:deep(.el-dialog__header) {
  display: none;
}
:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
