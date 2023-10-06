<template>
  <el-popover trigger="click" width="350px">
    <template #reference>
      <span class="navi icon-navi">
        <el-icon size="22px"><Message /></el-icon>
        <span v-if="imStore.unreadMessageCount > 0">{{ imStore.unreadMessageCount }}</span>
      </span>
    </template>
    <chatBoxPreview />
  </el-popover>
</template>

<script setup lang="ts">
import { responseUnwrapper } from '@/utils'
import chatBoxPreview from './chatBoxPreviewList.vue'
import * as RongIMLib from '@rongcloud/imlib-next'
import { useIMStore } from '@/store'
import { userGetPublicInfos, imGetOnlineStatus } from '@/api'
import type { UserBaseInfo } from '@/model'
import { storeToRefs } from 'pinia'
import { onUnmounted } from 'vue'

const imStore = useIMStore()
const { userIdUserMap } = storeToRefs(imStore)

const connectedEventListener = () => {
  RongIMLib.getConversationList({
    count: 100
  }).then((res) => {
    if (res.data) {
      imStore.conversationListLoaded = true
      const conversationList = res.data.sort(
        (a, b) => (b.latestMessage?.sentTime || 0) - (a.latestMessage?.sentTime || 0)
      )
      imStore.setConversationList(conversationList)
      const userIds = conversationList.slice(0, 20).map((item) => item.targetId)
      const conversationUserIdMap: Map<string, UserBaseInfo> = new Map()
      if (userIds && userIds.length > 0) {
        // 第一步，获取会话列表对应的用户信息
        userGetPublicInfos(userIds).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            data.forEach((e) => {
              conversationUserIdMap.set(e.id, e)
            })
            imStore.setUserIdUserMap(conversationUserIdMap)
          }
          // 第二步，获取会话列表对应的用户在线状态
          getOnlineStatus()
        })
      }
    }
  })
}
const messageListener = (event: RongIMLib.IMessagesEvent) => {
  const targetId = event.messages[0].targetId
  const senderId = event.messages[0].senderUserId
  // 一个是当前用户作为收消息的主体，监听别人发来的消息
  const needUpdateSenderConversation = imStore.conversationList.find((item) => item.targetId === targetId)
  // 一个是当前用户作为发消息的主体，监听自己发出去的消息。要这么做的原因是多端需要同步
  const needUpdateConversation = imStore.conversationList.find((item) => item.targetId === senderId)

  if (needUpdateConversation) {
    // 如果是已有会话，则修改
    needUpdateConversation.latestMessage = event.messages[0]
    needUpdateConversation.unreadMessageCount = (needUpdateConversation.unreadMessageCount || 0) + 1
  } else if (needUpdateSenderConversation) {
    // 是已有会话，但是因为多端同步的原因，新消息的发送者是当前用户自己
    needUpdateSenderConversation.latestMessage = event.messages[0]
  } else {
    // 如果是新增会话，则新增
    const newConversation: RongIMLib.IAReceivedConversation = {
      targetId,
      latestMessage: event.messages[0],
      unreadMessageCount: 1,
      conversationType: event.messages[0].conversationType
    }
    imStore.setConversationList([newConversation, ...imStore.conversationList])
  }
}

// 监听新消息
RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, messageListener)
// 监听连接
RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, connectedEventListener)

onUnmounted(() => {
  RongIMLib.removeEventListener(RongIMLib.Events.CONNECTED, connectedEventListener)
  RongIMLib.removeEventListener(RongIMLib.Events.MESSAGES, messageListener)
})

const getOnlineStatus = () => {
  const userIds: string[] = []
  for (let key of userIdUserMap.value.keys()) {
    userIds.push(key)
  }
  const userIdIsOnlineMap = new Map()
  if (userIds.length > 0) {
    imGetOnlineStatus(userIds).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        Object.keys(data).forEach((key) => {
          userIdIsOnlineMap.set(key, data[key])
        })
        imStore.setUserIdIsOnlineMap(userIdIsOnlineMap)
      } else {
        clearInterval(interval)
      }
    })
  }
}

// 60 秒重新渲染在线状态
const interval = setInterval(() => {
  getOnlineStatus()
}, 60000)
</script>

<style scoped lang="less">
.navi {
  height: 100%;
  vertical-align: middle;
  font-size: 1rem;
  font-weight: bold;
  margin-right: 1.2rem;
}
.icon-navi {
  color: var(--el-text-color-regular);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
</style>
