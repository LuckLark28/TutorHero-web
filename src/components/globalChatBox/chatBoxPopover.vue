<template>
  <el-popover trigger="click" width="300px">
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

const imStore = useIMStore()
const { userIdUserMap } = storeToRefs(imStore)
RongIMLib.addEventListener(RongIMLib.Events.CONNECTED, () => {
  RongIMLib.getConversationList({
    count: 100
  }).then((res) => {
    if (res.data) {
      let chatMessageUnread = 0
      const conversationList = res.data.sort(
        (a, b) => (b.latestMessage?.sentTime || 0) - (a.latestMessage?.sentTime || 0)
      )
      imStore.setConversationList(conversationList)
      conversationList.forEach((e) => {
        chatMessageUnread += e.unreadMessageCount || 0
      })
      imStore.setUnreadMessageCount(chatMessageUnread)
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
          console.log(userIdUserMap.value)
          getOnlineStatus()
        })
      }
    }
  })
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
      }
    })
  }
}

// 60 秒重新渲染发送时间
setInterval(() => {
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
