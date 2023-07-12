<template>
  <div>
    <div>
      <h1>账号安全</h1>
      <p>完善账号安全相关配置, 至少需要完善两个认证</p>
    </div>
    <el-divider></el-divider>
    <div class="form">
      <el-form label-width="50%">
        <el-form-item class="form-item">
          <template #label>
            <el-col>
              <div class="form-item-label required">邮箱</div>
              <p class="form-item-tip">通过邮箱给您发送消息通知，有订单不怕错过！</p>
            </el-col>
          </template>
          <el-button size="large" type="primary" @click="openDialog('email')" v-if="!userInfo.email"
            >立刻认证</el-button
          >
          <el-button v-else type="success" disabled size="large">已认证</el-button>
        </el-form-item>
        <el-form-item class="form-item">
          <template #label>
            <el-col>
              <div class="form-item-label required">手机号</div>
              <p class="form-item-tip">通过手机短信给您发送消息通知，有订单不怕错过！</p>
            </el-col>
          </template>
          <el-button size="large" type="primary" @click="openDialog('phone')" v-if="!userInfo.phone"
            >立刻绑定</el-button
          >
          <el-button v-else type="success" disabled size="large">已认证</el-button>
        </el-form-item>
        <!-- <el-form-item class="form-item">
          <template #label>
            <el-col>
              <div class="form-item-label required">微信</div>
              <p class="form-item-tip">关注微信公众号，大事动态不错过！</p>
            </el-col>
          </template>
          <el-button
            size="large"
            type="primary"
            @click="openDialog('wechat')"
            v-if="!userInfo.wechat"
            >立刻绑定</el-button
          >
          <el-button v-else type="success" disabled size="large">已认证</el-button>
        </el-form-item> -->
        <el-divider></el-divider>
        <div style="display: flex; justify-content: center">
          <el-button size="large" @click="lastStep"> 上一步</el-button>
          <el-button size="large" type="primary" @click="submit">搞定！去发布商品！</el-button>
        </div>
      </el-form>
    </div>
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="30%">
      <loginEmail
        :after-login-redirect="'#'"
        :button-text="'立即绑定'"
        v-if="openDialogType === 'email'"
        @handleCloseDialog="handleDialogClosed"
      />
      <loginWeixin
        v-else-if="openDialogType === 'wechat'"
        @handleCloseDialog="handleDialogClosed"
      />
      <loginPhone
        :button-text="'立即绑定'"
        v-else-if="openDialogType === 'phone'"
        @handleCloseDialog="handleDialogClosed"
      />
    </el-dialog>
    <batchPublishDialog v-if="batchPublishDialogVisible" @close-dialog="handleCloseBatchPublishDialog" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import loginEmail from '@/views/customerViews/login/login-email.vue'
import loginWeixin from '@/views/customerViews/login/login-weixin.vue'
import loginPhone from '@/views/customerViews/login/login-phone.vue'
import { ElMessage } from 'element-plus'
import { tutorFinishRegister, userGetAccountSecuritySetting } from '@/api'
import { responseUnwrapper } from '@/utils'
import type { UserAccountSecuritySetting } from '@/model'
import { useLoginStore } from '@/store'
import batchPublishDialog from '@/views/tutorViews/serviceGoods/batchPublishDialog/batchPublishDialog.vue'
import router from '@/router'

// TODO-API 这里应该用请求拿到用户的邮箱手机号等信息
const userInfo = ref<UserAccountSecuritySetting>({
  email: false,
  phone: false,
  wechat: true
})

userGetAccountSecuritySetting().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    userInfo.value = data
  }
})

const openDialogType = ref('')
const dialogVisible = ref(false)
const dialogTitle = ref('')

const openDialog = (type: string) => {
  openDialogType.value = type
  dialogVisible.value = true
  if (type === 'email') {
    dialogTitle.value = '绑定邮箱'
  } else if (type === 'phone') {
    dialogTitle.value = '绑定手机号'
  } else if (type === 'wechat') {
    dialogTitle.value = '微信扫码一键绑定'
  }
}

const emits = defineEmits(['lastStep'])
const lastStep = () => {
  emits('lastStep')
}

const loginStore = useLoginStore()
const batchPublishDialogVisible = ref(false)
const submit = () => {
  let cnt = 0
  if (userInfo.value.email) cnt++
  if (userInfo.value.phone) cnt++
  if (userInfo.value.wechat) cnt++
  if (cnt < 2) {
    ElMessage.error('至少需要完成两种认证方式噢～')
  } else {
    tutorFinishRegister().then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('认证成功！')
        loginStore.userInfo.isTutor = true
        loginStore.reloadUserInfo()
        batchPublishDialogVisible.value = true
      }
    })
  }
}

const handleCloseBatchPublishDialog = (serviceGoodsCreated: boolean) => {
  batchPublishDialogVisible.value = false
  if (serviceGoodsCreated) {
    router.push('/tutor/service-goods')
  }
}

const handleDialogClosed = (type: string) => {
  if (type === 'email') {
    userInfo.value.email = true
  } else if (type === 'phone') {
    userInfo.value.phone = true
  } else if (type === 'wechat') {
    userInfo.value.wechat = true
  }
  openDialogType.value = ''
}
</script>

<style scoped lang="less">
@import url('./form.less');
</style>
