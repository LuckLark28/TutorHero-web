<template>
  <div>
    <el-card class="block-in-main">
      <div class="chatroom-card__main">
        <div class="chatroom-card__left_list">
          <conversationList ref="conversationListRef" @changeConversation="changeConversation" />
        </div>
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
        <div class="chatroom-card-right">
          <rightDashBoard v-if="currentUser.id" />
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import advancedInput from '@/components/advancedInput.vue'
import { useRouter } from 'vue-router'
import conversationList from './conversationList.vue'
import messageList from './messageList.vue'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'
import rightDashBoard from './rightDashBoard.vue'

const imStore = useIMStore()
const { currentUser } = storeToRefs(imStore)

// 获取路径参数，直接进入聊天对象, 需要等待 IM 链接成功
const router = useRouter()
const query = router.currentRoute.value.query
const conversationListRef = ref()

let checkConversationListLoadedTimer = 0

const checkCOnversationListLoaded = () => {
  if (imStore.conversationListLoaded) {
    conversationListRef.value.handleChooseConversationByTargetId(query.with as string)
    clearInterval(checkConversationListLoadedTimer)
  }
}

if (query.with) {
  checkConversationListLoadedTimer = setInterval(() => {
    checkCOnversationListLoaded()
  }, 500)
}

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
.block-in-main {
  margin-top: 10px;
}
.chatroom-card__main {
  width: 100%;
  border: 1px solid #ccc;
  display: flex;
  .chatroom-card__left_list {
    border-right: 1px solid #ccc;
    width: 260px;
    height: 52rem;
  }
  .chatroom-main__content {
    width: calc(100% - 510px);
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
    width: 250px;
    height: 52rem;
    border-left: 1px solid #ccc;
  }
}
</style>
