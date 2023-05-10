<template>
  <div>
    <div
      class="chat-room"
      v-for="(chat, index) in conversationList"
      :key="index"
      @click="$router.push('/chatroom?with=' + chat.targetId)"
    >
      <div style="width: 40px">
        <el-badge :value="chat.unreadMessageCount" :hidden="chat.unreadMessageCount == 0">
          <el-avatar :size="45" :src="userIdUserMap.get(chat.targetId)?.avatar" />
        </el-badge>
      </div>
      <div style="padding-left: 1rem; width: 80%">
        <div class="title">
          <div>
            <span class="chat-nickname">{{ userIdUserMap.get(chat.targetId)?.nickname }}</span>
            <el-tag
              size="small"
              style="margin-left: 0.5rem"
              :type="userIdIsOnlineMap.get(chat.targetId) ? '' : 'info'"
              >{{ userIdIsOnlineMap.get(chat.targetId) ? '在线' : '离线' }}</el-tag
            >
          </div>
          <span class="chat-time">{{ tsToFamiliarStr(chat.latestMessage?.sentTime!) }}</span>
        </div>
        <div class="chat-message">{{ stringEllipsis(chat.latestMessage?.content.text, 25) }}</div>
      </div>
    </div>
    <div class="show-more" v-if="showMore">
      <el-button type="primary" link @click="naviToAll">查看全部</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { stringEllipsis, tsToFamiliarStr } from '@/utils'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'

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
    .chat-nickname {
      font-size: 1rem;
      font-weight: bold;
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
