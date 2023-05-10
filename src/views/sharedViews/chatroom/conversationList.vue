<template>
  <div>
    <div
      v-for="(conversation, index) in conversationList"
      :key="index"
      class="conversation-cell"
      @click="handleChooseConversation(conversation)"
      :class="{ selected: _isSelected(conversation) }"
    >
      <div style="width: 50px">
        <el-badge
          :value="conversation.unreadMessageCount"
          :hidden="conversation.unreadMessageCount === 0"
        >
          <el-avatar :size="45" :src="userIdUserMap.get(conversation.targetId)?.avatar"></el-avatar>
        </el-badge>
      </div>
      <div style="margin-left: 0.5rem; width: 100%">
        <div class="conversation-title">
          <div class="conversation-name">
            {{ userIdUserMap.get(conversation.targetId)?.nickname }}
            <el-tag v-if="userIdIsOnlineMap.get(conversation.targetId)">在线</el-tag>
            <el-tag v-else type="info">离线</el-tag>
          </div>
          <div v-if="chatTimeLoad" class="conversation-time">
            {{
              tsToFamiliarStr(
                _isSelected(conversation)
                  ? imStore.lastestChatMessage?.sentTime!
                  : conversation.latestMessage?.sentTime!
              )
            }}
          </div>
        </div>
        <div class="conversation-content">
          {{
            stringEllipsis(
              _isSelected(conversation)
                ? imStore.lastestChatMessage?.content.text
                : conversation.latestMessage?.content.text,
              10
            )
          }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { responseUnwrapper, stringEllipsis, tsToFamiliarStr } from '@/utils'
import * as RongIMLib from '@rongcloud/imlib-next'
import { userGetUserBasicInfo } from '@/api'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'

const imStore = useIMStore()
const { conversationList, userIdUserMap, userIdIsOnlineMap } = storeToRefs(imStore)

const currentSelectedUserId = ref('')
const _isSelected = (conversation: RongIMLib.IAReceivedConversation) => {
  return conversation.targetId === imStore.currentUser.id
}
const handleChooseConversation = (conversation: RongIMLib.IAReceivedConversation) => {
  userGetUserBasicInfo(conversation.targetId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      currentSelectedUserId.value = conversation.targetId
      imStore.setCurrentUser(data)
      imStore.setLastestChatMessage(conversation.latestMessage)
      imStore.setIsOnline(userIdIsOnlineMap.value.get(conversation.targetId) || false)
      // 清除 conversation 的未读消息数
      if (conversation.unreadMessageCount && conversation.unreadMessageCount > 0) {
        RongIMLib.clearMessagesUnreadStatus(conversation)
        conversation.unreadMessageCount = 0
      }
    }
  })
}

const handleChooseConversationByTargetId = (targetId: string) => {
  currentSelectedUserId.value = targetId
}

// 监听新消息
RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, (event) => {
  const targetId = event.messages[0].senderUserId
  const needUpdateConversation = conversationList.value.find((item) => item.targetId === targetId)
  if (needUpdateConversation) {
    if (imStore.currentUser.id !== targetId) {
      needUpdateConversation.unreadMessageCount =
        (needUpdateConversation.unreadMessageCount || 0) + 1
      imStore.setUnreadMessageCount(imStore.unreadMessageCount + 1)
    }
    needUpdateConversation.latestMessage = event.messages[0]
  }
})

defineExpose({
  handleChooseConversationByTargetId
})

const chatTimeLoad = ref(false)
// 60 秒重新渲染发送时间
setInterval(() => {
  chatTimeLoad.value = false
  chatTimeLoad.value = true
}, 60000)
</script>

<style scoped lang="less">
.conversation-cell {
  cursor: pointer;
  padding: 0.8rem;
  border-bottom: 1px solid #ccc;
  display: flex;
  .conversation-title {
    display: flex;
    justify-content: space-between;
    // margin-bottom: 0.5rem;
    line-height: 1.2rem;
    .conversation-name {
      font-size: 1.2rem;
      font-weight: bold;
      line-height: 1.2rem;
    }
    .conversation-time {
      font-size: 0.8rem;
      color: gray;
      line-height: 1.2rem;
    }
  }
  .conversation-content {
    font-size: 0.9rem;
    color: gray;
  }
}
.selected {
  background-color: var(--el-color-info-light-7);
}
</style>
