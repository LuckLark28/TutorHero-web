<template>
  <div>
    <el-card class="account-info-card">
      <template #header>
        <div class="card-header">
          <span></span>
          <div>
            <span style="font-size: 14px;">想要修改个人主页？</span>
            <el-link type="primary" style="font-size: 14px;">前往个人主页</el-link>
          </div>
        </div>
      </template>
      <div>
        <el-row class="info-row">
          <el-col :span="6">
            <span class="info-label">微信</span>
          </el-col>
          <el-col :span="13">
            <span v-if="!accountInfo.openId" class="info-content">
                绑定微信后，可以享受
                <el-tag class="info-content-tag">微信一键登录</el-tag>、
                <el-tag class="info-content-tag">留学专属社群</el-tag>
              </span>
              <el-tag class="info-content-tag" v-else size="large">已绑定</el-tag>
          </el-col>
          <el-col :span="4" :offset="1">
              <el-button v-if="!accountInfo.openId" size="medium" type="primary">绑定微信</el-button>
            </el-col>
        </el-row>
        <el-row class="info-row">
          <el-col :span="6">
            <span class="info-label">邮箱</span>
          </el-col>
          <el-col :span="13">
            <span v-if="!accountInfo.email" class="info-content">
              绑定邮箱后, 即可开启
              <el-tag class="info-content-tag">邮件通知</el-tag>
              , 重要的消息, 比如 tutor 的排课，订单的状态变化等等，会邮件通知给您！
            </span>
              <el-tag class="info-content-tag" v-else size="large">
                {{ accountInfo.email }}
              </el-tag>
          </el-col>
          <el-col :span="4" :offset="1">
              <el-button size="medium" type="primary">
                {{ !accountInfo.email ? '绑定邮箱' : '修改' }}
              </el-button>
            </el-col>
        </el-row>
        <el-row class="info-row">
          <el-col :span="6">
            <span class="info-label">手机</span>
          </el-col>
          <el-col :span="13">
            <span v-if="!accountInfo.phone"  class="info-content">
              绑定手机后，会更方便您的登陆，同时重要消息不会错过！
            </span>
            <el-tag class="info-content-tag" v-else size="large">{{ accountInfo.phone }}</el-tag>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button size="tiny" type="primary">
              {{ !accountInfo.phone ? '绑定手机' : '修改' }}
            </el-button>
          </el-col>
        </el-row>
      </div>
      <el-divider></el-divider>
      <!-- 注销用户 -->
      <el-row class="info-row" style="margin-bottom: 2rem;">
        <el-col :span="6">
          <span class="info-label">注销用户</span>
        </el-col>
        <el-col :span="18">
          <span class="info-content" style="font-size: 14px;">注销用户会发生什么?</span>
          <p class="small-info">- 你的个人主页和发布的"能力"将不再在平台展示</p>
          <p class="small-info">- 所有正在进行的订单将会立刻取消</p>
          <p class="small-info">- 注销后你将不能再重新上架你的"能力"</p>
        </el-col>
      </el-row>
      <el-row class="info-row" style="margin-bottom: 1rem;">
        <el-col :span="6">
          <span class="info-label" style="font-size: 14px;">我因为...</span>
        </el-col>
        <el-col :span="13">
          <el-select style="width: 100%;" placeholder="请选择原因" v-model="leaveReasonSelect">
            <el-option label="我不想再使用了" value="1"></el-option>
            <el-option label="我不想再使用了" value="2"></el-option>
            <el-option label="我不想再使用了" value="3"></el-option>
            <el-option label="我不想再使用了" value="4"></el-option>
            <el-option label="我不想再使用了" value="5"></el-option>
          </el-select>
        </el-col>
      </el-row>
      <el-row class="info-row" style="margin-bottom: 1rem;" v-if="leaveReasonSelect">
        <el-col :span="6">
          <span class="info-label" style="font-size: 14px;">告诉我们更多...(选填)</span>
        </el-col>
        <el-col :span="13">
          <el-input type="textarea" :rows="5" v-model="leaveReason" placeholder="帮助我们做得更好" />
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="20"></el-col>
        <el-col :span="4">
          <el-button type="danger" :disabled="!leaveReasonSelect">狠心离开</el-button>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { UserDetail } from '@/model';
import { ref } from 'vue'

const accountInfo = ref<UserDetail>({
  userId: '',
  openId: '123',
  email: 'wangyg0042@163.com',
  phone: '+86 18013561428',
  nickname: '',
  avatar: '',
})

const leaveReasonSelect = ref('')
const leaveReason = ref('')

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
