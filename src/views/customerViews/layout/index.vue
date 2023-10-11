<template>
  <div class="block-in-main">
    <el-container>
      <el-aside width="250px">
        <el-menu
          :default-active="defaultActive"
          class="el-menu-vertical"
          @select="onMenuSelect"
        >
          <div style="height: 30px"></div>
          <div class="user-section" v-if="userInfo.id" @click="handleUserInfoClicked">
            <el-image
              class="user-avatar"
              :src="userInfo.avatar"
              fit="cover"
            />
            <div class="user-nickname__wrapper">
              <div class="user-nickname">{{ userInfo.nickname }}</div>
              <div class="user-number">第 {{ loginStore.userCount }} 位用户</div>
            </div>
          </div>
          <div class="user-section" v-else>
            <el-image
              class="user-avatar"
              :src="getAssetsFile('globalStatic/title-icon.jpg')"
              fit="cover"
              style="border-radius: 10px;"
            />
            <div class="user-nickname__wrapper">
              <div class="user-nickname">TutorHero</div>
              <div class="user-number">为你的留学保驾护航</div>
            </div>
            <!-- <span class="platform-title">TutorHero</span> -->
          </div>
          <el-divider />
          <template v-for="(item, index) in menuConfig" :key="index">
            <el-menu-item :index="item.path">
              <el-icon>
                <Menu  v-if="item.icon === 'menu'" />
                <Message v-else-if="item.icon === 'message'" />
                <Tickets v-else-if="item.icon === 'tickets'" />
                <Wallet v-else-if="item.icon === 'wallet'" />
                <Setting v-else-if="item.icon === 'setting'" />
                <Coin v-else-if="item.icon === 'coin'" />
                <Service v-else-if="item.icon === 'service'" />
              </el-icon>
              <span v-if="item.path === 'become-tutor'">{{ isTutor ? '切换到 tutor' : '成为 tutor' }}</span>
              <span v-else>{{ item.title }}</span>
              <div style="flex-grow: 1;" />
              <template v-if="item.needAuth && !userInfo.id">
                <el-icon><Lock /></el-icon>
              </template>
              <div class="badge" v-if="imStore.unreadMessageCount > 0 && item.path === 'chatroom'">{{ imStore.unreadMessageCount }}</div>
            </el-menu-item>
          </template>
          <el-image class="mini-program" src="https://oss.tutorhero.top/static/%E6%89%AB%E7%A0%81_%E6%90%9C%E7%B4%A2%E8%81%94%E5%90%88%E4%BC%A0%E6%92%AD%E6%A0%B7%E5%BC%8F-%E5%BE%AE%E4%BF%A1%E6%A0%87%E5%87%86%E7%BB%BF%E7%89%88.png" :preview-src-list="['https://oss.tutorhero.top/static/%E6%89%AB%E7%A0%81_%E6%90%9C%E7%B4%A2%E8%81%94%E5%90%88%E4%BC%A0%E6%92%AD%E6%A0%B7%E5%BC%8F-%E5%BE%AE%E4%BF%A1%E6%A0%87%E5%87%86%E7%BB%BF%E7%89%88.png']" hide-on-click-modal />
          <el-button class="justify-center new-demand" type="primary" @click="handleOpenDemandDialog">
            <div>
              <div style="text-align: center; font-size: 30px;">
                <el-icon><CirclePlus /></el-icon>
              </div>
              <div style="font-size: 18px; margin-top: 10px;">发布新需求</div>
            </div>
          </el-button>
        </el-menu>
      </el-aside>
      <el-main>
        <RouterView v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </RouterView>
      </el-main>
    </el-container>
    <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
    <el-dialog v-model="userEditDialogVisible" center width="30%" style="border-radius: 10px;" :show-close="false">
      <div style="display: flex; justify-content: center;">
        <div class="user-section" v-if="userInfo.id">
          <el-image
            class="user-avatar"
            :src="getAssetsFile('globalStatic/title-icon.jpg')"
            fit="cover"
          />
          <div class="user-nickname__wrapper">
            <div class="user-nickname">{{ userInfo.nickname }}</div>
            <div class="user-number">第 {{ loginStore.userCount }} 位用户</div>
          </div>
        </div>
      </div>
      <el-divider>使用小程序，修改头像和昵称</el-divider>
      <div class="justify-center">
        <el-image src="https://oss.tutorhero.top/static/mini-program-code.jpg" />
      </div>
      <el-divider></el-divider>
      <div class="justify-center">
        <el-button type="danger" size="large" @click="handleLogout">退出登录</el-button>
      </div>
    </el-dialog>
    <login @handleCloseDialog="loginStore.setShowLoginDialog(false)" v-if="loginStore.showLoginDialog" />
    <staticQrCodeDialog
      @close-dialog="customerServiceDialogVisable = false"
      v-if="customerServiceDialogVisable"
      :image-path="getOssFile('PC-%E5%AE%A2%E6%88%B7%E6%94%AF%E6%8C%81.png')"
    >
      <template #title>
        <h1>添加客服，问题随时问～</h1>
        <h2>还有各种留学社群和精彩活动，等你来加入～</h2>
      </template>
    </staticQrCodeDialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { getAssetsFile, getOssFile, responseUnwrapper } from '@/utils';
import { useLoginStore, useIMStore, usePostDemandStore } from '@/store'
import { storeToRefs } from 'pinia'
import { useRouter, RouterView } from 'vue-router'
import * as RongIMLib from '@rongcloud/imlib-next'
import type { UserBaseInfo } from '@/model'
import { userGetPublicInfos, userGetUserCount } from '@/api'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import login from '@/views/customerViews/login/index.vue'
import staticQrCodeDialog from '@/views/sharedViews/qrcodeDialog/staticQrCodeDialog.vue'

const loginStore = useLoginStore()
const { userInfo } = storeToRefs(loginStore)

const router = useRouter()
const defaultActive = ref('dashboard')

const urlSplit = location.href.split('/')

if (urlSplit[urlSplit.length - 1] && urlSplit[urlSplit.length - 1] !== 'dashboard') {
  defaultActive.value = urlSplit[urlSplit.length - 1].split('?')[0]
}

const customerServiceDialogVisable = ref(false)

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

const handleLogout = () => {
  userEditDialogVisible.value = false
  loginStore.clearAll()
  router.push('/v2/dashboard')
}

const menuConfig = [{
  title: 'Dashboard',
  icon: 'menu',
  path: 'dashboard',
  needAuth: false,
}, {
  title: '我的需求',
  icon: 'tickets',
  path: 'demands',
  needAuth: true,
}, {
  title: '聊天信息',
  icon: 'message',
  path: 'chatroom',
  needAuth: true,
}, {
  title: '我的钱包',
  icon: 'wallet',
  path: `wallet`,
  needAuth: true,
}, {
  title: '成为 Tutor',
  icon: 'coin',
  path: 'become-tutor'
}, {
  title: '账号设置',
  icon: 'setting',
  path: `account`,
  needAuth: true,
}, {
  title: '官方客服',
  icon: 'service',
  path: 'service',
}]

const userEditDialogVisible = ref(false)
const handleUserInfoClicked = () => {
  userEditDialogVisible.value = true
}

const postDemandStore = usePostDemandStore()
const { showPostDemandDialog } = storeToRefs(postDemandStore)
const handleOpenDemandDialog = () => {
  if (loginStore.userInfo.id) {
    postDemandStore.showPostDemandDialog = true
  } else {
    loginStore.showLoginDialog = true
  }
}

setTimeout(() => {
  if (!loginStore.userInfo.id) {
    userGetUserCount().then(res => {
      const data = responseUnwrapper(res)
      if (data) {
        loginStore.userCount = data
      }
    })
  }
}, 100)

const isTutor = computed(() => {
  return loginStore.userInfo.id && loginStore.userInfo.isTutor
})

const onMenuSelect = (key: string) => {
  const doNotNeedAuth = ['dashboard', 'become-tutor', 'service']
  if (!doNotNeedAuth.includes(key) && !userInfo.value.id) {
    loginStore.showLoginDialog = true
    return
  }
  console.log(key);

  switch(key) {
    case 'dashboard':
      router.push('/v2/dashboard')
      break
    case 'demands':
      router.push('/v2/demands')
      break
    case 'chatroom':
      router.push('/v2/chatroom')
      break
    case 'wallet':
      router.push('/v2/wallet')
      break
    case 'become-tutor':
      router.push(isTutor.value ? '/tutor/dashboard' : '/become-tutor')
      break
    case 'account':
      router.push('/v2/account')
      break
    case 'service':
      customerServiceDialogVisable.value = true
      break
  }
}

</script>

<style scoped lang="less">
.el-menu-vertical {
  height: calc(100vh - 4rem);
}
.user-section {
  display: flex;
  cursor: pointer;
  .user-avatar {
    width: 50px;
    height: 50px;
    border-radius: 25px;
  }
  .user-nickname__wrapper {
    margin-left: 10px;
    .user-nickname {
      // line-height: 50px;
      font-size: 18px;
      font-weight: bold;
      margin: 5px 0;
    }
    .user-number {
      margin-top: 5px;
      font-size: 14px;
      color: var(--el-color-info);
    }
  }
}

.mini-program {
  position: absolute;
  width: 95%;
  bottom: 140px;
}

.new-demand {
  position: absolute;
  bottom: 30px;
  width: 95%;
  height: 100px;
  border-radius: 10px;
}
.badge {
  width: 20px;
  height: 20px;
  border-radius: 10px;
  text-align: center;
  background-color: red;
  line-height: 20px;
  color: white;
  font-size: 14px;
}


// 元素开始进入的状态 | 元素离开结束的状态
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
// 元素进入结束的状态 ｜ 元素开始离开的状态。     这里不写也可以！！！！！！
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}
// 元素进入 ｜ 结束时，过渡的效果
.fade-enter-active,
.fade-leave-active {
  // 过渡动画的使用
  transition: opacity .1s linear .1s;
}

:deep(.el-menu-item) {
  padding-left: 0 !important;
  font-size: 18px;
  .el-icon {
    font-size: 20px;
  }
}

:deep(.el-sub-menu) {
  .el-sub-menu__title {
    padding: 0 !important;
    font-size: 18px;
    .el-icon {
      font-size: 20px;
    }
  }
  .el-menu-item {
    padding-left: calc(var(--el-menu-base-level-padding) + var(--el-menu-level) * var(--el-menu-level-padding)) !important;
  }
}

:deep(.el-main) {
  padding: 0 var(--el-main-padding);
}

</style>
