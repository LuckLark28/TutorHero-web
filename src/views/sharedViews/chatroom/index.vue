<template>
  <div>
    <tutorGlobalHeader v-if="userInfo.isTutor" />
    <customerGlobalHeader v-else />
    <el-card class="chatroom-card">
      <div class="chatroom-card__main">
        <el-row>
          <el-col style="height: 100%" :span="5">
            <div class="chatroom-card__left_list">
              <conversationList ref="conversationListRef" @changeConversation="changeConversation" />
            </div>
          </el-col>
          <el-col :span="14">
            <div class="chatroom-main__content">
              <div class="message-area">
                <messageList v-if="loadMessageList" ref="messageListRef" />
              </div>
              <advancedInput
                class="sending-area"
                :input-rows="4"
                :target-user-id="currentUser.id"
                :allow-customer-offer="true"
                :disabled="!currentUser.id"
                @sendMessage="onNewMessage"
              />
            </div>
          </el-col>
          <el-col :span="5">
            <div class="chatroom-card-right">
              <rightDashBoard v-if="currentUser.id" />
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
import { useRouter } from 'vue-router'
import conversationList from './conversationList.vue'
import messageList from './messageList.vue'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'
import rightDashBoard from './rightDashBoard.vue'
import * as RongIMLib from '@rongcloud/imlib-next'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const imStore = useIMStore()
const { currentUser } = storeToRefs(imStore)

// 获取路径参数，直接进入聊天对象, 需要等待 IM 链接成功
const router = useRouter()
const query = router.currentRoute.value.query
const conversationListRef = ref()

onMounted(() => {
  if (imStore.isConnected) {
    if (query.with) {
      conversationListRef.value.handleChooseConversationByTargetId(query.with as string)
    }
  } else {
    const connectedEventListener = () => {
      if (query.with) {
        conversationListRef.value.handleChooseConversationByTargetId(query.with as string)
        // 定位到聊天对象以后, 取消监听
        RongIMLib.removeEventListener(RongIMLib.Events.CONNECTED, connectedEventListener)
      }
    }
    RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, connectedEventListener)
  }
})

const loadMessageList = ref(false)
const changeConversation = () => {
  loadMessageList.value = false
  setTimeout(() => {
    loadMessageList.value = true
  }, 100)
}

// 编辑框发送新消息，添加到 messageList
const messageListRef = ref()
const onNewMessage = (message: IAReceivedMessage) => {
  if (messageListRef.value) {
    messageListRef.value.newMessage(message)
  }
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
  }
}
</style>
