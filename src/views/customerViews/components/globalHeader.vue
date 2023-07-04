<template>
  <div class="global-header">
    <div class="header block-in-main">
      <div>
        <el-link class="title" :underline="false" href="/">TutorHero</el-link>
      </div>
      <div>
        <div class="navi-group">
          <el-button
            type="primary"
            link
            class="navi modile-hidden"
            :underline="false"
            @click="showInvitationDialog"
          >
            邀请领现金
          </el-button>
          <!-- <el-popover trigger="click">
            <template #reference>
              <span class="navi icon-navi">
                <el-icon size="22px"><Bell /></el-icon>
                10
              </span>
            </template>

            开发中，暂无内容
          </el-popover> -->
          <chatBoxPopover />
          <el-button link class="navi" :underline="false" @click="$router.push('/orders')"
            >我的订单</el-button
          >
          <el-button
            link
            class="navi modile-hidden"
            type="primary"
            @click="switchToTutor"
            v-if="userInfo.isTutor"
            >切换到 Tutor</el-button
          >
          <el-button link class="navi modile-hidden" type="primary" @click="handlePostDemand" v-else
            >发布需求</el-button
          >
          <el-popover trigger="click" placement="bottom" width="16rem">
            <template #reference>
              <span class="navi icon-navi">
                <el-avatar :size="30" :src="userInfo.avatar" />
              </span>
            </template>
            <slot name="popover-content">
              <div class="user-info">
                <!-- <el-avatar :src="userInfo.avatar" /> -->
                <div class="user-nickname">
                  <div>{{ userInfo.nickname }}</div>
                  <div style="color: var(--el-color-primary)" v-if="loginStore.email !== ''">
                    {{ stringEllipsis(loginStore.email, 15) }}
                  </div>
                  <el-button type="warning" link v-else href="/account/setting"
                    >绑定邮箱, 不再错过消息！</el-button
                  >
                </div>
              </div>
              <el-divider style="margin: 10px auto 0" />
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
                  @click="router.push('/become-tutor')"
                  type="warning"
                  v-if="!loginStore.userInfo.isTutor"
                  >成为 Tutor</el-button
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
                <el-button size="large" text class="popover-item" @click="$router.push('/wallet')"
                  >我的钱包</el-button
                >
              </el-row>
              <el-row>
                <el-button size="large" text class="popover-item" @click="$router.push('/demands')"
                  >我的需求</el-button
                >
              </el-row>
              <el-divider style="margin: 0" />
              <el-row>
                <el-button
                  size="large"
                  text
                  class="popover-item"
                  @click="
                    newWindowTo('https://tutorhero.feishu.cn/wiki/JGzNwjRfVipRQWkwP9Scis9wnUb')
                  "
                  >帮助中心</el-button
                >
              </el-row>
              <el-row>
                <el-button size="large" text class="popover-item" @click="customerServiceDialogVisable = true"
                  >联系客服</el-button
                >
              </el-row>
              <el-divider style="margin: 0" />
              <el-row>
                <el-button size="large" text class="popover-item" @click="logout">Logout</el-button>
              </el-row>
            </slot>
          </el-popover>
          <!-- <el-dropdown trigger="click" style="cursor: pointer" @command="handleCommand">
            <span>
              <el-avatar :size="35" :src="userInfo.avatar" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">账户信息</el-dropdown-item>
                <el-dropdown-item command="invite">邀请领现金</el-dropdown-item>
                <el-dropdown-item command="postDemand">发布需求</el-dropdown-item>
                <el-dropdown-item command="setting">设置</el-dropdown-item>
                <el-dropdown-item command="becomeTutor" v-if="!userInfo.isTutor" divided
                  >成为 tutor</el-dropdown-item
                >
                <el-dropdown-item command="myWallet" :divided="userInfo.isTutor"
                  >我的钱包</el-dropdown-item
                >
                <el-dropdown-item command="helpCentre" divided>帮助中心</el-dropdown-item>
                <el-dropdown-item command="customerService">联系客服</el-dropdown-item>
                <el-dropdown-item command="logout" divided>Logout</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown> -->
        </div>
      </div>
    </div>
    <invitationDialog
      v-if="invitationDialogVisable"
      @close-dialog="invitationDialogVisable = false"
    />
    <!-- 联系客服 -->
    <staticQrCodeDialog @close-dialog="customerServiceDialogVisable = false" v-if="customerServiceDialogVisable" :image-path="getOssFile('PC-%E5%AE%A2%E6%88%B7%E6%94%AF%E6%8C%81.png')">
      <template #title>
        <h1>添加客服，问题随时问～</h1>
        <h2>还有各种留学社群和精彩活动，等你来加入～</h2>
      </template>
    </staticQrCodeDialog>
    <!-- TODO：公测结束删除 -->
    <staticQrCodeDialog v-if="showQRCodeDialog" :image-path="getOssFile('%E6%96%B0%E7%94%A8%E6%88%B7%E6%B3%A8%E5%86%8C%E5%90%8E%E9%A2%86%E5%88%B8.png')">
      <template #title>
        <h1>公测用户专享优惠！</h1>
        <h2 class="qr-code-text">
          扫码添加客服微信, 领
          <span class="discount">9折优惠券</span>
        </h2>
      </template>
      <template #footer>
        <div>
          <el-button link @click="handleCloseQRCodeDialog(true)">不再显示</el-button>
          <el-button @click="handleCloseQRCodeDialog(false)" type="primary">关闭</el-button>
        </div>
      </template>
      <template #subtitle></template>
    </staticQrCodeDialog>
  </div>
  <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import { useRouter } from 'vue-router'
import { getOssFile, newWindowTo, responseUnwrapper, stringEllipsis } from '@/utils'
import chatBoxPopover from '@/components/globalChatBox/chatBoxPopover.vue'
import * as RongIMLib from '@rongcloud/imlib-next'
import { useIMStore, usePostDemandStore, useLoginStore } from '@/store'
import { userGetPublicInfos } from '@/api'
import type { UserBaseInfo } from '@/model'
import { storeToRefs } from 'pinia'
import invitationDialog from '@/views/customerViews/components/invitationDialog/index.vue'
import staticQrCodeDialog from '@/views/sharedViews/qrcodeDialog/staticQrCodeDialog.vue'

const postDemandStore = usePostDemandStore()
const { showPostDemandDialog } = storeToRefs(postDemandStore)
const router = useRouter()
const loginStore = useLoginStore()

const { userInfo, showQRCodeDialog } = storeToRefs(loginStore)

const imStore = useIMStore()
RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, () => {
  RongIMLib.getConversationList({
    count: 100
  }).then((res) => {
    if (res.data) {
      const conversationList = res.data.sort(
        (a, b) => (b.latestMessage?.sentTime || 0) - (a.latestMessage?.sentTime || 0)
      )
      imStore.setConversationList(conversationList)
      const userIds = conversationList.slice(0, 20).map((item) => item.targetId)
      const conversationUserIdMap: Map<string, UserBaseInfo> = new Map()
      if (userIds && userIds.length > 0) {
        // 第一步，获取会话列表对应的用户信息
        userGetPublicInfos(userIds).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            data.forEach((e) => {
              conversationUserIdMap.set(e.id, e)
            })
            imStore.setUserIdUserMap(conversationUserIdMap)
          }
        })
      }
    }
  })
})

const invitationDialogVisable = ref(false)
const showInvitationDialog = () => {
  invitationDialogVisable.value = true
}
const customerServiceDialogVisable = ref(false)

const switchToTutor = () => {
  loginStore.setCurrentRole('tutor')
  router.push('/tutor/dashboard')
}

const logout = () => {
  loginStore.clearAll()
  router.push('/')
}

const handlePostDemand = () => {
  postDemandStore.showPostDemandDialog = true
}

const handleCloseQRCodeDialog = (neverShow: boolean) => {
  if (neverShow) {
    localStorage.setItem('neverShowNewUserQR', 'true')
  }
  showQRCodeDialog.value = false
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

  .navi-group {
    height: 100%;
    .avatar {
      width: 2rem;
    }
    .navi {
      height: 100%;
      vertical-align: middle;
      font-size: 1rem;
      font-weight: bold;
      margin-right: 1.2rem;
      margin-left: 0;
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
.user-info {
  display: flex;
  justify-content: center;
  // padding: .7rem 1.4rem;
  .user-nickname {
    text-align: center;
    // line-height: 3rem;
    // padding-left: 1rem;
    font-size: 1rem;
    font-weight: bold;
  }
}

.discount {
  font-size: 1.4rem;
  background-color: var(--el-color-danger);
  color: white;
  border-radius: 10px;
  padding: 2px 6px;
}
</style>
