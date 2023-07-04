<template>
  <div>
    <el-empty
      :image-size="100"
      :description="'暂无消息'"
      v-if="conversationList.length === 0"
    ></el-empty>
    <div v-else>
      <div
        class="chat-room"
        v-for="(chat, index) in conversationList.slice(0, 5)"
        :key="index"
        @click="naviToChat(chat)"
      >
        <div style="width: 40px">
          <el-badge :value="chat.unreadMessageCount" :hidden="chat.unreadMessageCount == 0">
            <el-avatar :size="45" :src="userIdUserMap.get(chat.targetId)?.avatar" />
          </el-badge>
        </div>
        <div style="padding-left: 1rem; width: 80%">
          <div class="title">
            <div class="left-nickname">
              <span class="chat-nickname">{{
                stringEllipsis(userIdUserMap.get(chat.targetId)?.nickname || '', 12)
              }}</span>
              <el-tag
                size="small"
                style="margin-left: 0.3rem"
                :type="userIdIsOnlineMap.get(chat.targetId) ? '' : 'info'"
                >{{ userIdIsOnlineMap.get(chat.targetId) ? '在线' : '离线' }}</el-tag
              >
            </div>
            <span class="chat-time">{{ tsToFamiliarStr(chat.latestMessage?.sentTime!) }}</span>
          </div>
          <div class="chat-message">
            <span v-if="chat.latestMessage?.messageType === 't:ChatMessage'">{{
              stringEllipsis(chat.latestMessage?.content.text, 10)
            }}</span>
            <span v-else-if="chat.latestMessage?.messageType === 't:Quote'">[定制化报价单]</span>
          </div>
        </div>
      </div>
      <div class="show-more" v-if="showMore">
        <el-button type="primary" link @click="naviToAll">查看全部</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { stringEllipsis, tsToFamiliarStr } from '@/utils'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { IAReceivedConversation } from '@rongcloud/imlib-next'
import { useRouter } from 'vue-router'

defineProps({
  showMore: {
    type: Boolean,
    default: true
  }
})

const imStore = useIMStore()

const { conversationList, userIdUserMap, userIdIsOnlineMap } = storeToRefs(imStore)

const naviToAll = () => {
  window.open('/chatroom', '_blank')
}

const router = useRouter()
const naviToChat = (chat: IAReceivedConversation) => {
  router.push(`/chatroom?with=${chat.targetId}`)
}
</script>

<style scoped lang="less">
.chat-room {
  display: flex;
  border-bottom: solid 1px var(--el-border-color-light);
  padding: 0.7rem 0.5rem;
  cursor: pointer;
  .title {
    display: flex;
    justify-content: space-between;
    line-height: 1rem;
    .left-nickname {
      .chat-nickname {
        font-size: 1rem;
        font-weight: bold;
      }
    }
    .chat-time {
      font-size: 0.8rem;
      color: var(--el-color-info-light-3);
    }
  }
  .chat-message {
    margin-top: 2px;
    font-size: 0.8rem;
  }
}
.chat-room:hover {
  background-color: var(--el-fill-color);
}
.show-more {
  display: flex;
  justify-content: right;
  margin-top: 0.6rem;
}
</style>
