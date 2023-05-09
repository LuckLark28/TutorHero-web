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
          </el-col>
          <el-col :span="5">
            <div class="chatroom-card-right">
              <rightDashBoard v-if="currentConversationUserInfo.id" />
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

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const imStore = useIMStore()
const currentConversationUserInfo = storeToRefs(imStore).currentUser

onMounted(() => {
  if (query.with) {
    conversationListRef.value.handleChooseConversationByTargetId(query.with as string)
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
