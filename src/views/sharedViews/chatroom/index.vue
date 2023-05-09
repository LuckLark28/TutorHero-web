<template>
  <div>
    <tutorGlobalHeader v-if="userInfo.isTutor" />
    <customerGlobalHeader v-else />
    <el-card class="chatroom-card">
      <div class="chatroom-card__main">
        <el-row>
          <el-col style="height: 100%" :span="5">
            <div class="chatroom-card__left_list">
              <conversationList ref="conversationListRef" />
            </div>
          </el-col>
          <el-col :span="14">
            <div class="chatroom-main__content">
              <div class="message-area">
                <messageList v-if="currentConversationUserInfo.id" ref="messageListRef" />
              </div>
              <advancedInput
                class="sending-area"
                :input-rows="4"
                :current-user-id="userInfo.id"
                :target-user-id="currentConversationUserInfo.id"
                :allow-customer-offer="true"
                :disabled="!currentConversationUserInfo.id"
                @sendMessage="onNewMessage"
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
import advancedInput from '@/components/advancedInput.vue'
import * as RongIMLib from '@rongcloud/imlib-next'
import { useRouter } from 'vue-router'
// imkit 为核心模块
// import { imkit } from '@rongcloud/imkit'
// 核心导入
// import './initImkit'
import conversationList from './conversationList.vue'
import messageList from './messageList.vue'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

RongIMLib.init({
  appkey: '82hegw5u86nxx'
})
RongIMLib.connect(loginStore.IMToken)
RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, () => {
  console.log('IM connected')
})

const imStore = useIMStore()
const currentConversationUserInfo = storeToRefs(imStore).currentUser

onMounted(() => {
  if (query.with) {
  conversationListRef.value.handleChooseConversationByTargetId(query.with as string)
    // userGetUserBasicInfo(query.with as string).then((res) => {
    //   const data = responseUnwrapper(res)
    //   if (data) {
    //     currentConversationUserInfo.value = data
    //     imkit.selectConversation({
    //       conversationType: RongIMLib.ConversationType.PRIVATE,
    //       targetId: currentConversationUserInfo.value.id
    //     })
    //   }
    // })
  }
})


// 获取路径参数，直接进入聊天对象
const router = useRouter()
const query = router.currentRoute.value.query
const conversationListRef = ref()

const messageListRef = ref()
const onNewMessage = (message: IAReceivedMessage) => {
  if (messageListRef.value) {
    messageListRef.value.newMessage(message)
  }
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
      height: calc(100% - 152.8px);
    }
    .sending-area {
      width: 100%;
      position: absolute;
      bottom: 0;
      transition: height 1s;
    }
  }

  .chatroom-card-right {
    height: 52rem;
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
