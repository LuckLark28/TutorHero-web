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
        <el-badge is-dot :type="userIdIsOnlineMap.get(conversation.targetId) ? 'primary' : 'info'">
          <el-avatar :size="45" :src="userIdUserMap.get(conversation.targetId)?.avatar"></el-avatar>
        </el-badge>
      </div>
      <div style="margin-left: 0.5rem; width: 100%">
        <div class="conversation-title">
          <div class="conversation-name">
            {{ stringEllipsis(userIdUserMap.get(conversation.targetId)?.nickname!, 12) }}
            <!-- <el-tag v-if="userIdIsOnlineMap.get(conversation.targetId)">在线</el-tag> -->
            <!-- <el-tag v-else type="info">离线</el-tag> -->
          </div>
          <div v-if="chatTimeLoad" class="conversation-time">
            {{ tsToFamiliarStr(conversation.latestMessage?.sentTime!) }}
          </div>
        </div>
        <div class="conversation-content">
          <div style="width: calc(100% - 20px)">
            <span v-if="conversation.latestMessage?.messageType === 't:ChatMessage'">{{
              stringEllipsis(conversation.latestMessage?.content.text, 20)
            }}</span>
            <span v-else-if="conversation.latestMessage?.messageType === 't:Quote'"
              >[定制化报价单]</span
            >
          </div>
          <div style="width: 20px">
            <el-badge
              style="margin-top: 10px"
              :value="conversation.unreadMentionedCount"
              :hidden="conversation.unreadMentionedCount === 0"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { responseUnwrapper, stringEllipsis, tsToFamiliarStr } from '@/utils'
import type { IAReceivedConversation } from '@rongcloud/imlib-next'
import { userGetUserBasicInfo, imGetOnlineStatus } from '@/api'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import * as RongIMLib from '@rongcloud/imlib-next'

const emits = defineEmits(['changeConversation'])

const imStore = useIMStore()
const { conversationList, userIdUserMap, userIdIsOnlineMap } = storeToRefs(imStore)

const currentSelectedUserId = ref('')
const _isSelected = (conversation: IAReceivedConversation) => {
  return conversation.targetId === imStore.currentUser.id
}
const handleChooseConversation = (conversation: IAReceivedConversation) => {
  userGetUserBasicInfo(conversation.targetId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      currentSelectedUserId.value = conversation.targetId
      imStore.setCurrentUser(data)
      emits('changeConversation')
    }
  })
}

const handleChooseConversationByTargetId = (targetId: string) => {
  userGetUserBasicInfo(targetId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      // 如果这个用户本来不存在会话列表中，则需要添加该用户
      if (!conversationList.value.find((item) => item.targetId === targetId)) {
        conversationList.value.push({
          conversationType: RongIMLib.ConversationType.PRIVATE,
          targetId,
          unreadMessageCount: 0,
          latestMessage: null
        })
        userIdUserMap.value.set(targetId, data)
        imGetOnlineStatus([targetId]).then((res) => {
          const onlineData = responseUnwrapper(res)
          if (onlineData) {
            Object.keys(onlineData).forEach((key) => {
              userIdIsOnlineMap.value.set(key, onlineData[key])
            })
          }
        })
      }
      currentSelectedUserId.value = targetId
      imStore.setCurrentUser(data)
      emits('changeConversation')
    }
  })
}

defineExpose({
  handleChooseConversationByTargetId
})

const chatTimeLoad = ref(true)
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
      font-size: 1rem;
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
    display: flex;
    font-size: 0.9rem;
    color: gray;
  }
}
.selected {
  background-color: var(--el-color-info-light-7);
}
:deep(.el-badge__content--primary) {
  width: 12px;
  height: 12px;
}
:deep(.el-badge__content--info) {
  width: 12px;
  height: 12px;
}
</style>
