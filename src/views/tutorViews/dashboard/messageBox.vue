<template>
  <div>
    <el-card style="margin-top: 2rem" :body-style="{ padding: '0' }">
      <template #header>
        <div class="chat-card-header">
          <span>聊天消息</span>
          <el-button type="primary" text @click="$router.push('/chatroom')">查看全部</el-button>
        </div>
      </template>
      <div
        class="chat-room"
        v-for="(chat, index) in chatMessages.slice(0, 4)"
        :key="index"
        @click="$router.push('/chatroom?with=' + chat.userId)"
      >
        <el-image class="chat-avatar" :src="chat.avatar" />
        <div style="padding-left: 1rem">
          <div class="chat-nickname">
            <span>{{ chat.nickname }}</span>
            <span style="font-size: 0.8rem; color: lightgray; margin-left: 2rem">{{
              chat.messageTimeStr
            }}</span>
          </div>
          <div class="chat-message">{{ stringEllipsis(chat.message, 30) }}</div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { stringEllipsis, getAssetsFile } from '@/utils'
import { type ChatMessage, MessageType } from '@/model'

const chatMessages = ref<ChatMessage[]>([
  {
    userId: '',
    avatar: getAssetsFile('home/banner.svg'),
    nickname: 'online_tutor',
    message:
      '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
    messageTimeStr: '2023-03-22 20:48',
    messageType: MessageType.TEXT
  },
  {
    userId: '',
    avatar: getAssetsFile('home/banner.svg'),
    nickname: 'online_tutor',
    message:
      '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
    messageTimeStr: '2023-03-22 20:48',
    messageType: MessageType.TEXT
  },
  {
    userId: '',
    avatar: getAssetsFile('home/banner.svg'),
    nickname: 'online_tutor',
    message:
      '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
    messageTimeStr: '2023-03-22 20:48',
    messageType: MessageType.TEXT
  },
  {
    userId: '',
    avatar: getAssetsFile('home/banner.svg'),
    nickname: 'online_tutor',
    message:
      '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
    messageTimeStr: '2023-03-22 20:48',
    messageType: MessageType.TEXT
  }
])
</script>

<style scoped lang="less">
.chat-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 800;
}
.chat-room {
  display: flex;
  border-bottom: solid 1px var(--el-border-color-light);
  padding: 0.7rem 0.5rem;
  cursor: pointer;
  .chat-avatar {
    width: 3rem;
  }
  .chat-nickname {
    font-size: 1rem;
    font-weight: bold;
  }
  .chat-message {
    margin-top: 2px;
    font-size: 0.8rem;
  }
}

.chat-room:hover {
  background-color: var(--el-fill-color);
}
</style>
