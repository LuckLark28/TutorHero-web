<template>
  <div>
    <div v-for="(conversation, index) in conversationList" :key="index" class="conversation-cell" @click="handleChooseConversation(conversation)" :class="{'selected': _isSelected(conversation)}">
      <div style="width: 50px;">
        <el-badge :value="conversation.unreadMessageCount" :hidden="conversation.unreadMessageCount === 0">
          <el-avatar :size="45" :src="conversationUserIdMap.get(conversation.targetId)?.avatar"></el-avatar>
        </el-badge>
      </div>
      <div style="margin-left: .5rem; width: 100%;">
        <div class="conversation-title">
          <div class="conversation-name">{{ conversationUserIdMap.get(conversation.targetId)?.nickname }}</div>
          <div v-if="chatTimeLoad" class="conversation-time">{{ tsToFamiliarStr(_isSelected(conversation) ? imStore.lastestChatMessage?.sentTime! : conversation.latestMessage?.sentTime!) }}</div>
        </div>
        <div>{{stringEllipsis((_isSelected(conversation) ? imStore.lastestChatMessage?.content.text : conversation.latestMessage?.content.text), 10) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { responseUnwrapper, stringEllipsis, tsToFamiliarStr } from '@/utils'
import * as RongIMLib from '@rongcloud/imlib-next'
import { userGetPublicInfos, userGetUserBasicInfo } from '@/api'
import type { UserBaseInfo } from '@/model'
import { useIMStore } from '@/store'

const conversationList= ref<RongIMLib.IAReceivedConversation[]>([])
const conversationUserIdMap = ref<Map<String, UserBaseInfo>>(new Map())

RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, () => {
  RongIMLib.getConversationList({
    count: 20,
  }).then(res => {
    conversationList.value = res.data || []
    const userIds =  conversationList.value?.map(item => item.targetId)
    if (userIds && userIds.length > 0) {
      userGetPublicInfos(userIds).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          data.forEach(e => {
            conversationUserIdMap.value.set(e.id, e)
          })
        }
      })
    }
    if (currentSelectedUserId.value !== '') {
      const conversation = conversationList.value.find(item => item.targetId === currentSelectedUserId.value)
      if (conversation) {
        handleChooseConversation(conversation)
      }
    }
  })
})


const imStore = useIMStore()
const currentSelectedUserId = ref('')
const _isSelected = (conversation: RongIMLib.IAReceivedConversation) => {
  return conversation.targetId === imStore.currentUser.id
}
const handleChooseConversation = (conversation: RongIMLib.IAReceivedConversation) => {
  userGetUserBasicInfo(conversation.targetId).then((res) => {
    const data = responseUnwrapper(res)
    console.log(data);

    if (data) {
      currentSelectedUserId.value = conversation.targetId
      imStore.setCurrentUser(data)
      imStore.setLastestChatMessage(conversation.latestMessage)
      console.log(conversation.latestMessage);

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
  const needUpdateConversation = conversationList.value.find(item => item.targetId === targetId)
  if (needUpdateConversation) {
    if (imStore.currentUser.id !== targetId) {
      needUpdateConversation.unreadMessageCount = (needUpdateConversation.unreadMessageCount || 0) + 1
    }
    needUpdateConversation.latestMessage = event.messages[0]
  }
})

// 60 秒重新渲染发送时间
const chatTimeLoad = ref(true)
setInterval(() => {
  chatTimeLoad.value = false;
  chatTimeLoad.value = true;
}, 60000)


defineExpose({
  handleChooseConversationByTargetId
})
</script>

<style scoped lang="less">
.conversation-cell {
  cursor: pointer;
  padding: .8rem;
  border-bottom: 1px solid #ccc;
  display: flex;
  .conversation-title {
    display: flex;
    justify-content: space-between;
    margin-bottom: .5rem;
    line-height: 1.2rem;
    .conversation-name {
      font-size: 1.2rem;
      font-weight: bold;
      line-height: 1.2rem;
    }
    .conversation-time {
      font-size: .8rem;
      color: gray;
      line-height: 1.2rem;
    }
  }
}
.selected {
  background-color: var(--el-color-info-light-7);
}
</style>
