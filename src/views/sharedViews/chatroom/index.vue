<template>
  <div>
    <tutorGlobalHeader v-if="userInfo.isTutor" />
    <customerGlobalHeader v-else />
    <el-card class="chatroom-card">
      <div class="chatroom-card__main">
        <el-row>
          <el-col style="height: 100%" :span="5">
            <!-- <div class="chatroom-card__title-height" style="border-right: 1px solid #ccc"></div> -->
            <div class="chatroom-card__left_list">
              <conversation-list base-size="7px" ref="conversationListRef" />
              <!-- <el-scrollbar :noresize="true">
                <div class="chatroom-conversation" v-for="item in conversations" :key="item.nickname" :class="{'current-conversation': item.userId === currentConversationUserInfo.id}">
                  <el-badge :value="item.unreadCount" class="chatroom-conversation__avatar" :hidden="item.unreadCount === 0">
                    <el-avatar :src="item.avatar" :size="40" />
                  </el-badge>
                  <div class="chatroom-conversation__info">
                    <div style="display: flex; justify-content: space-between">
                      <span class="chatroom-conversation__nickname">{{ item.nickname }}</span>
                      <span class="chatroom-conversation__time">{{ tsToFamiliarStr(item.time) }}</span>
                    </div>
                    <div class="chatroom-conversation__message">
                      <span>
                        {{ stringEllipsis(item.message, 25) }}
                      </span>
                    </div>
                  </div>
                </div>
              </el-scrollbar> -->
            </div>
          </el-col>
          <el-col :span="14">
            <!-- <div class="chatroom-card__title chatroom-card__title-height">
              <div class="current-user-nickname">{{ currentConversationUserInfo.nickname }}</div>
              <span class="current-user-last-login">上次登录: {{ currentUserInfo.lastLogin }}</span>
              <el-divider direction="vertical" />
              <span class="current-user-last-login">当地时间: {{ currentUserInfo.localTime }}</span>
            </div> -->
            <div class="chatroom-main__content">
              <div class="message-area">
                <message-list ref="messageList" base-size="7px" />
                <!-- <el-scrollbar :noresize="true" ref="contentScrollRef">
                  <div ref="innerRef">
                    <message v-for="(item, index) in messages" :key="index" :msg="item.text" :time="item.time!" :self="item.senderId === userInfo.id" />
                  </div>
                </el-scrollbar> -->
              </div>
              <advancedInput
                class="sending-area"
                :input-rows="8"
                :current-user-id="userInfo.id"
                :target-user-id="currentConversationUserInfo.id"
                :allow-customer-offer="true"
              />
            </div>
            <div></div>
          </el-col>
          <el-col :span="5">
            <div class="chatroom-card-right">
              <div class="about-customer" v-if="currentConversationUserInfo.id">
                <div class="chatroom-card-title">
                  关于{{ currentConversationUserInfo.nickname }}
                </div>
                <el-form label-width="100px" label-position="left">
                  <el-form-item label="上次登录">
                    <el-tag>{{ currentUserInfo.lastLogin }}</el-tag>
                  </el-form-item>
                  <el-form-item label="当地时间">
                    <el-tag>{{ currentUserInfo.localTime }}</el-tag>
                  </el-form-item>
                  <el-form-item label="最高学历" v-if="currentConversationUserInfo.isTutor">
                    <el-tag>{{ currentUserInfo.eductionBackgroud }}</el-tag>
                  </el-form-item>
                  <el-form-item label="平均回复时间" v-if="currentConversationUserInfo.isTutor">
                    <el-tag>{{ currentUserInfo.level }}</el-tag>
                  </el-form-item>
                  <el-form-item label="综合评价" v-if="currentConversationUserInfo.isTutor">
                    <el-tag>{{ currentUserInfo.rate }}</el-tag>
                  </el-form-item>
                </el-form>
              </div>
              <el-empty v-else></el-empty>
              <div class="history-order" v-if="!currentConversationUserInfo.isTutor">
                <div class="chatroom-card-title">与 ta 成交过的订单</div>
                <el-empty></el-empty>
              </div>
              <div class="recommend" v-else>
                <div class="recommend__title">你可能感兴趣</div>
                <el-empty></el-empty>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from '@/views/tutorViews/components/globalHeader.vue'
import { useLoginStore } from '@/store'
import { responseUnwrapper } from '@/utils'
import advancedInput from '@/components/advancedInput.vue'
import { userGetUserBasicInfo } from '@/api'
import * as RongIMLib from '@rongcloud/imlib-next'
import { useRouter } from 'vue-router'
import type { UserBaseInfo } from '@/model'
// imkit 为核心模块
import { imkit } from '@rongcloud/imkit'
// 核心导入
import './initImkit'
// import './chatImagePreview'

// 监听 conversation 的切换事件
const conversationListRef = ref()
onMounted(() => {
  conversationListRef.value.addEventListener(
    'tapConversation',
    handleTapConversation //回调处理函数
  )
})

const handleTapConversation = (conversation: CustomEvent) => {
  userGetUserBasicInfo(conversation.detail.targetId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      currentConversationUserInfo.value = data
    }
  })
}

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const currentConversationUserInfo = ref<UserBaseInfo>({
  id: '',
  avatar: '',
  nickname: '',
  country: '',
  timeCreated: 0
})

// 获取路径参数，直接进入聊天对象
const router = useRouter()
const query = router.currentRoute.value.query
if (query.with) {
  userGetUserBasicInfo(query.with as string).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      currentConversationUserInfo.value = data
      imkit.selectConversation({
        conversationType: RongIMLib.ConversationType.PRIVATE,
        targetId: currentConversationUserInfo.value.id
      })
    }
  })
}

// TODO-API
const currentUserInfo = ref({
  nickname: '苏雪',
  lastLogin: '11小时前',
  localTime: '2021-04-23 11:00:00',
  eductionBackgroud: '本科',
  level: 1,
  averageRepondTime: '1小时',
  rate: 4.5,
  isTutor: false,
  country: '中国'
})
</script>

<script lang="ts">
export function imgClick(imageLink: string) {
  console.log(imageLink)
  const container = document.createElement('div')
  container.style.width = '100%'
  container.style.height = '100%'
  container.style.position = 'absolute'
  container.style.top = '0'
  container.style.left = '0'
  container.style.backgroundColor = 'rgba(0, 0, 0, .5)'
  container.onclick = () => {
    container.remove()
  }
  document.getElementById('main')?.appendChild(container)

  const image = document.createElement('img')
  image.src = imageLink
  image.style.marginLeft = '25%'
  image.style.marginTop = '10%'
  container.appendChild(image)
}
</script>

<style scoped lang="less">
.chatroom-card {
  width: 80%;
  margin: 1rem auto;
}

.chatroom-card__main {
  width: 100%;
  border: 1px solid #ccc;
  .chatroom-card__left_list {
    border-right: 1px solid #ccc;
    height: 52rem;
  }
  .chatroom-main__content {
    position: relative;
    border-right: 1px solid #ccc;
    height: 52rem;
    .message-area {
      width: 100%;
      height: calc(100% - 210px);
    }
    .sending-area {
      width: 100%;
      position: absolute;
      bottom: 0;
    }
  }

  .chatroom-card-right {
    height: 48rem;
    border-left: 1px solid #ccc;
    .chatroom-card-title {
      font-size: 1rem;
      font-weight: bold;
      padding: 1rem 0;
    }
    .about-customer {
      padding-left: 1rem;
      border-bottom: 1px solid #ccc;
    }
    .history-order {
      padding-left: 1rem;
    }
    .recommend {
      padding-left: 1rem;
      .recommend__title {
        font-size: 1rem;
        font-weight: bold;
        padding: 1rem 0;
      }
    }
  }
}
</style>
