<template>
  <div class="global-header">
    <div class="header block-in-main">
      <div>
        <el-link class="title" :underline="false" href="/tutor/dashboard">TutorHero</el-link>
        <el-button text class="subtitle" :underline="false" @click="router.push('/tutor/dashboard')"
          >DashBoard</el-button
        >
        <el-button
          text
          class="subtitle"
          :underline="false"
          @click="router.push('/tutor/global-demand')"
          >公域需求池</el-button
        >
        <el-dropdown
          trigger="click"
          @command="handleCommand"
          style="height: 100%"
          @visible-change="accountManageArrow = !accountManageArrow"
        >
          <el-button text class="subtitle" :underline="false">
            账户管理
            <el-icon class="el-icon--right">
              <ArrowDownBold
                :class="{
                  arrowTransform: accountManageArrow,
                  arrowTransformReturn: !accountManageArrow
                }"
              />
            </el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人主页</el-dropdown-item>
              <el-dropdown-item command="case">案例库</el-dropdown-item>
              <!-- <el-dropdown-item command="serviceGoods">我的商品</el-dropdown-item> -->
              <el-dropdown-item command="myOrders">我的订单</el-dropdown-item>
              <el-dropdown-item command="bids">我的报价</el-dropdown-item>
              <el-dropdown-item command="myIncome" divided>我的收入</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <!-- <el-dropdown
          trigger="click"
          @command="handleCommand"
          style="height: 100%"
          @visible-change="learnArrow = !learnArrow"
        >
          <el-button text class="subtitle" :underline="false">
            学习 & 成长
            <el-icon class="el-icon--right">
              <ArrowDownBold
                :class="{ arrowTransform: learnArrow, arrowTransformReturn: !learnArrow }"
              />
            </el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="offLineCommunity">tutor 线下交流会</el-dropdown-item>
              <el-dropdown-item command="learningCenter">学习中心</el-dropdown-item>
              <el-dropdown-item command="invite">学习资料免费看</el-dropdown-item>
              <el-dropdown-item command="tutorLevel" divided>Tutor 等级权益</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown> -->
      </div>
      <div>
        <div class="navi-group">
          <el-button link class="navi" @click="invitationDialogVisable = true" type="primary">
            邀请领奖励
          </el-button>
          <chatBoxPopover />
          <el-popover>
            <template #reference>
              <span class="navi icon-navi">
                <el-icon size="22px"><Headset /></el-icon>
              </span>
            </template>
            <slot name="popover-content">
              <h4 style="margin: 5px 0; text-align: center">微信扫码添加您的专属服务顾问</h4>
              <el-image :src="getOssFile('PC%20-%20Tutor%20%E5%AE%A2%E6%9C%8D.png')" />
            </slot>
          </el-popover>
          <el-button
            plain
            style="margin-left: 0"
            class="navi icon-navi"
            @click="$router.push('/wallet')"
          >
            <span style="font-size: 18px; font-weight: 400">{{
              currencyStrFormat(walletAccount.balance)
            }}</span>
          </el-button>
          <el-popover trigger="click" placement="bottom" width="16rem">
            <template #reference>
              <span class="navi icon-navi">
                <el-avatar :size="30" :src="userInfo.avatar" />
              </span>
            </template>
            <slot name="popover-content">
              <div class="tutor-info">
                <!-- <el-avatar :src="userInfo.avatar" /> -->
                <div class="tutor-nickname">
                  <div>{{ userInfo.nickname }}</div>
                  <div style="color: var(--el-color-primary)">{{ loginStore.email }}</div>
                </div>
              </div>
              <el-row>
                <el-button
                  style="width: 80%; margin: 0.5rem auto"
                  type="primary"
                  @click="switchToCustomer"
                  >切换到客户端</el-button
                >
              </el-row>
              <el-divider style="margin: 0" />
              <el-row>
                <el-button
                  size="large"
                  text
                  class="popover-item"
                  @click="router.push('/account/profile/' + userInfo.id)"
                  >个人主页</el-button
                >
              </el-row>
              <el-row>
                <el-button
                  size="large"
                  text
                  class="popover-item"
                  @click="invitationDialogVisable = true"
                  >邀请领奖励</el-button
                >
              </el-row>
              <el-row>
                <el-button
                  size="large"
                  text
                  class="popover-item"
                  @click="router.push('/account/setting')"
                  >设置</el-button
                >
              </el-row>
              <el-divider style="margin: 0" />
              <el-row>
                <el-button size="large" text class="popover-item" @click="$router.push('/tutor/orders')"
                  >我的订单</el-button
                >
              </el-row>
              <el-row>
                <el-button size="large" text class="popover-item" @click="$router.push('/tutor/offer-manage')"
                  >我的报价</el-button
                >
              </el-row>
              <el-row>
                <el-button size="large" text class="popover-item" @click="$router.push('/wallet')"
                  >我的收入</el-button
                >
              </el-row>
              <el-divider style="margin: 0" />
              <el-row>
                <el-button size="large" text class="popover-item" @click="logout">Logout</el-button>
              </el-row>
            </slot>
          </el-popover>
        </div>
      </div>
    </div>
    <invitationDialog
      v-if="invitationDialogVisable"
      @closeDialog="invitationDialogVisable = false"
    />
    <staticQrCodeDialog
      v-if="qrCodeDialogVisible"
      @close-dialog="qrCodeDialogVisible = false"
      v-bind="qrCodeDialogConfig"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLoginStore } from '@/store'
import { useRouter } from 'vue-router'
import { currencyStrFormat, developingNow, getOssFile, newWindowTo } from '@/utils'
import chatBoxPopover from '@/components/globalChatBox/chatBoxPopover.vue'
import invitationDialog from '@/views/tutorViews/components/invitationDialog/index.vue'
import { useWalletStore } from '@/store'
import { storeToRefs } from 'pinia'
import staticQrCodeDialog from '@/views/sharedViews/qrcodeDialog/staticQrCodeDialog.vue'

const router = useRouter()
const loginStore = useLoginStore()

const userInfo = loginStore.userInfo

const qrCodeDialogVisible = ref(false)
const qrCodeDialogConfig = ref({
  title: '',
  subtitle: '',
  imagePath: ''
})

const handleCommand = (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/account/profile/' + userInfo.id)
      break
    case 'myOrders':
      router.push('/tutor/orders')
      break
    case 'serviceGoods':
      router.push('/tutor/service-goods')
      break
    case 'myIncome':
      router.push('/wallet')
      break
    case 'offLineCommunity':
      qrCodeDialogConfig.value = {
        title: '扫码添加专属客服',
        subtitle: '朋友圈精彩不断，更有各种活动 + 社群等你来！',
        imagePath: getOssFile('PC%20-%20Tutor%20%E5%AE%A2%E6%9C%8D.png')
      }
      qrCodeDialogVisible.value = true
      break
    case 'learningCenter':
      developingNow()
      break
    case 'tutorLevel':
      newWindowTo('https://tutorhero.feishu.cn/wiki/IE6AwU0JtieiQ7k1OJTcoZx4nVb')
      break
    case 'bids':
      router.push('/tutor/offer-manage')
      break
    case 'case':
      router.push('/tutor/cases')
      break
  }
}

const walletStore = useWalletStore()
walletStore.loadBalance()
const { walletAccount } = storeToRefs(walletStore)

const accountManageArrow = ref(false)
// const learnArrow = ref(false)

const switchToCustomer = () => {
  loginStore.setCurrentRole('customer')
  router.push('/home')
}

const invitationDialogVisable = ref(false)

const logout = () => {
  loginStore.clearAll()
  router.push('/')
}
</script>

<style scoped lang="less">
.header {
  margin: 0.8rem auto;
  display: flex;
  justify-content: space-between;
  .title {
    height: 100%;
    vertical-align: middle;
    font-size: 1.6rem;
    font-weight: 900;
  }
  .subtitle {
    height: 100%;
    vertical-align: middle;
    font-size: 1.2rem;
    margin-left: 2rem;
  }

  .navi-group {
    height: 100%;
    .avatar {
      width: 2.4rem;
    }
    .navi {
      height: 100%;
      vertical-align: middle;
      font-size: 1rem;
      font-weight: bold;
      margin-right: 1.2rem;
    }
    .icon-navi {
      color: var(--el-text-color-regular);
      display: inline-flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
    }
    .icon-navi:hover {
      color: var(--el-color-primary);
    }
  }
}
.popover-item {
  width: 100%;
  letter-spacing: 2px;
}

.tutor-info {
  display: flex;
  justify-content: center;
  .tutor-nickname {
    text-align: center;
    font-size: 1rem;
    font-weight: bold;
  }
}

.arrowTransform {
  transition: 0.2s;
  transform-origin: center;
  transform: rotateZ(-180deg);
}
.arrowTransformReturn {
  transition: 0.2s;
  transform-origin: center;
  transform: rotateZ(0deg);
}
</style>
