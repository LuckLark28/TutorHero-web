<template>
  <div>
    <el-card class="account-info-card" v-loading="loading">
      <!-- <template #header>
        <div class="card-header">
          <span></span>
          <div>
            <span style="font-size: 14px">想要修改个人主页？</span>
            <el-link
              type="primary"
              style="font-size: 14px"
              :href="'/account/profile/' + accountInfo?.id"
              >前往个人主页</el-link
            >
          </div>
        </div>
      </template> -->
      <div>
        <el-row class="info-row">
          <el-col :span="6">
            <span class="info-label">微信</span>
          </el-col>
          <el-col :span="13">
            <span v-if="!accountInfo?.openId" class="info-content">
              绑定微信后，可以享受
              <el-tag class="info-content-tag">微信一键登录</el-tag>、
              <el-tag class="info-content-tag">留学专属社群</el-tag>
            </span>
            <el-tag class="info-content-tag" v-else size="large">已绑定</el-tag>
          </el-col>
          <el-col :span="4" :offset="1">
            <!-- <el-button
              v-if="!accountInfo?.openId"
              type="primary"
              @click="handleOpenDialog('wechat')"
              >绑定微信</el-button
            > -->
            <el-button v-if="!accountInfo?.openId" type="primary" @click="developingNow"
              >绑定微信</el-button
            >
          </el-col>
        </el-row>
        <el-row class="info-row">
          <el-col :span="6">
            <span class="info-label">邮箱</span>
          </el-col>
          <el-col :span="13">
            <span v-if="!accountInfo?.email" class="info-content">
              绑定邮箱后, 即可开启
              <el-tag class="info-content-tag">邮件通知</el-tag>
              , 重要的消息, 比如 tutor 的排课，订单的状态变化等等，会邮件通知给您！
            </span>
            <el-tag class="info-content-tag" v-else size="large">
              {{ accountInfo.email }}
            </el-tag>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button
              :type="!accountInfo?.email ? 'primary' : 'warning'"
              @click="handleOpenDialog('email')"
            >
              {{ !accountInfo?.email ? '绑定邮箱' : '修改' }}
            </el-button>
          </el-col>
        </el-row>
        <el-row class="info-row">
          <el-col :span="6">
            <span class="info-label">手机</span>
          </el-col>
          <el-col :span="13">
            <span v-if="!accountInfo?.phone" class="info-content">
              绑定手机后，会更方便您的登录，同时重要消息不会错过！
            </span>
            <el-tag class="info-content-tag" v-else size="large">{{ accountInfo.phone }}</el-tag>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button
              :type="!accountInfo?.phone ? 'primary' : 'warning'"
              @click="handleOpenDialog('phone')"
            >
              {{ !accountInfo?.phone ? '绑定手机' : '修改' }}
            </el-button>
            <!-- <el-button type="primary" @click="developingNow">
              {{ !accountInfo?.phone ? '绑定手机' : '修改' }}
            </el-button> -->
          </el-col>
        </el-row>
      </div>
      <el-divider></el-divider>
      <!-- 注销用户 -->
      <el-row class="info-row" style="margin-bottom: 2rem">
        <el-col :span="6">
          <span class="info-label">注销用户</span>
        </el-col>
        <el-col :span="18">
          <span class="info-content" style="font-size: 14px">注销用户会发生什么?</span>
          <p class="small-info">- 你的个人主页和发布的"能力"将不再在平台展示</p>
          <p class="small-info">- 所有正在进行的订单将会立刻取消</p>
          <p class="small-info">- 注销后你将不能再重新上架你的"能力"</p>
        </el-col>
      </el-row>
      <el-row class="info-row" style="margin-bottom: 1rem">
        <el-col :span="6">
          <span class="info-label" style="font-size: 14px">我因为...</span>
        </el-col>
        <el-col :span="13">
          <el-select style="width: 100%" placeholder="请选择原因" v-model="leaveReasonSelect">
            <el-option-group
              v-for="group in leaveReasonOptions"
              :key="group.label"
              :label="group.label"
            >
              <el-option
                :label="item"
                :value="item"
                v-for="(item, index) in group.options"
                :key="index"
              ></el-option>
            </el-option-group>
          </el-select>
        </el-col>
      </el-row>
      <el-row class="info-row" style="margin-bottom: 1rem" v-if="leaveReasonSelect">
        <el-col :span="6">
          <span class="info-label" style="font-size: 14px">告诉我们更多...(选填)</span>
        </el-col>
        <el-col :span="13">
          <el-input
            type="textarea"
            :rows="5"
            v-model="leaveReason"
            placeholder="帮助我们做得更好"
          />
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="20"></el-col>
        <el-col :span="4">
          <el-button type="danger" :disabled="!leaveReasonSelect" @click="handleUserWriteOff"
            >狠心离开</el-button
          >
        </el-col>
      </el-row>
    </el-card>
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="30%" center>
      <login-email
        :after-login-redirect="'/customer/account'"
        :button-text="'立即绑定'"
        v-if="openDialogType === 'email'"
        @handleCloseDialog="handleCloseLoginDialog"
      />
      <login-weixin
        :after-login-redirect="'/customer/account'"
        :button-text="'立即绑定'"
        v-else-if="openDialogType === 'wechat'"
        @handleCloseDialog="handleCloseLoginDialog"
      />
      <login-phone
        :button-text="'立即绑定'"
        v-else-if="openDialogType === 'phone'"
        @handleCloseDialog="handleCloseLoginDialog"
      />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import type { UserDetail } from '@/model'
import { ref } from 'vue'
import { userGetUserDetail } from '@/api'
import { developingNow, responseUnwrapper } from '@/utils'
import loginEmail from '@/views/customerViews/login/login-email.vue'
import loginWeixin from '@/views/customerViews/login/login-weixin.vue'
import loginPhone from '@/views/customerViews/login/login-phone.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { userWriteOff } from '@/api'
import { useRouter } from 'vue-router'
import { useLoginStore } from '@/store'

const loginStore = useLoginStore()
const router = useRouter()

const loading = ref(true)
const accountInfo = ref<UserDetail>()

userGetUserDetail().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    accountInfo.value = data
  } else {
    ElMessage.error('账户异常, 获取用户信息失败')
    loginStore.clearAll()
    router.push('/')
  }
  loading.value = false
})

const leaveReasonOptions = [
  {
    label: '账户问题',
    options: ['我有别的账户了', '我以后用不到 TutorHeroes 了', '其他']
  },
  {
    label: '购买服务遇到问题',
    options: [
      '我找不到我想要的服务',
      'TutorHeroes 太难用了',
      '我不喜欢 TutorHeroes 的政策',
      '我对这里的 tutor 有不好的体验'
    ]
  },
  {
    label: '出售服务遇到问题',
    options: [
      '没有订单',
      '太多订单了忙不过来',
      'TutorHeroes 太难用了',
      '我不喜欢 TutorHeroes 的政策',
      '我对这里的买家有不好的体验'
    ]
  }
]
const leaveReasonSelect = ref('')
const leaveReason = ref('')
const handleUserWriteOff = () => {
  if (leaveReasonSelect.value.length > 0) {
    ElMessageBox.confirm('你确定要注销账户吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(() => {
        userWriteOff(leaveReasonSelect.value, leaveReason.value).then((res) => {
          if (res.success) {
            ElMessage.success('注销成功')
            loginStore.clearAll()
            router.push('/')
          } else {
            ElMessage.error('注销失败, 请联系客服！')
          }
        })
      })
      .catch(() => {})
  }
}

const dialogVisible = ref(false)
const openDialogType = ref('')
const dialogTitle = ref('')
const handleOpenDialog = (type: string) => {
  openDialogType.value = type
  switch (type) {
    case 'email':
      dialogTitle.value = '绑定邮箱'
      break
    case 'phone':
      dialogTitle.value = '绑定手机'
      break
    case 'wechat':
      dialogTitle.value = '微信扫码一键绑定'
      break
  }
  dialogVisible.value = true
}

const handleCloseLoginDialog = () => {
  dialogVisible.value = false
  location.reload()
}
</script>

<style scoped lang="less">
.account-info-card {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .info-row {
    margin: 1rem 0 3rem 1rem;
    vertical-align: middle;
    // line-height: 100;
    .info-label {
      text-align: left;
      font-size: 1rem;
      font-weight: bold;
      line-height: 32px;
    }
    .info-content {
      line-height: 32px;
      .info-content-tag {
        font-size: 14px;
      }
    }
  }
  .small-info {
    color: var(--el-text-color-primary);
    font-size: 12px;
  }
}
</style>
