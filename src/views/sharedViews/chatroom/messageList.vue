<template>
  <div style="height: 100%" v-loading="loading">
    <div style="height: 100%">
      <div class="conversation-title">
        <div>
          <span
            class="conversation-title__nickname other"
            @click="handleUserClick(currentUser.id, $event)"
            >{{ currentUser.nickname }}</span
          >
          <el-tag :type="imStore.isOnline ? '' : 'info'">{{
            imStore.isOnline ? '在线' : '离线'
          }}</el-tag>
        </div>
        <el-row style="margin-top: 0.5rem">
          <!-- <el-tag
            style="font-size: 0.8rem"
            v-if="!imStore.isOnline && chatTimeLoad && userStatistics"
            >上次登陆: {{ tsToFamiliarStr(userStatistics.lastLogin) }}</el-tag
          > -->
          <el-tag style="font-size: 0.8rem; margin-left: 0.4rem" type="warning"
            >当地时间: {{ userStatistics?.localTime }}</el-tag
          >
          <!-- <el-tag style="font-size: 0.8rem; margin-left: 0.4rem" type="info"
            >平均回复时间: {{ minutesToFuzzyStr(averageReplyTime) }}</el-tag
          > -->
        </el-row>
      </div>
      <el-alert
        title="TutorHero 提醒您，请勿私加对方的联系方式，以防上当受骗。TutorHero 平台全程担保您的交易安全，异常订单全额赔付！"
        type="error"
        :closable="false"
        v-if="!userInfo.isTutor"
      />
      <el-alert
        title="TutorHero 提醒您，请勿私加同学的联系方式，一经发现，账号将会被限制接单或被永久封禁！"
        type="error"
        :closable="false"
        v-else
      />
      <ul class="chat-thread" ref="chatThreadRef" id="chat-thread">
        <div v-if="!hasMore && messages.length > 0" style="text-align: center">
          -- 聊天记录到头啦～ --
        </div>
        <li
          :class="_isOther(item) ? 'other' : 'self'"
          v-for="(item, index) in messages"
          :key="index"
          @click="handleUserClick(currentUser.id, $event)"
        >
          <div class="message-inside">
            <div v-if="item.messageType === 't:ChatMessage'">
              <normalMessage :message="item" />
            </div>
            <div v-else-if="item.messageType === 't:Quote'">
              <quoteMessage :message="item" :is-other="_isOther(item)" />
            </div>
            <div class="chat-status" :class="_isOther(item) ? 'other' : 'self'">
              <span v-if="chatTimeLoad">{{ tsToFamiliarStr(item.sentTime) }}</span>
              <span
                v-if="!_isOther(item)"
                style="margin-left: 0.5rem"
                :style="{
                  color: item.expansion?.readStatus === '1' ? 'var(--el-color-success)' : ''
                }"
                >{{ item.expansion?.readStatus === '1' ? '已读' : '未读' }}</span
              >
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useIMStore } from '@/store'
import { useLoginStore } from '@/store'
import { storeToRefs } from 'pinia'
import {
  tsToFamiliarStr,
  tsToStr,
  responseUnwrapper
  // minutesToFuzzyStr
} from '@/utils'
import * as RongIMLib from '@rongcloud/imlib-next'
import type { IAReceivedMessage, IExpansionListenerData } from '@rongcloud/imlib-next'

import { imGetLastLogin, getCustomOffer } from '@/api'
import normalMessage from './messages/normalMessage.vue'
import quoteMessage from './messages/quoteMessage.vue'
import { CustomOfferStatus } from '@/constants'

const imStore = useIMStore()
const { currentUser } = storeToRefs(imStore)

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const userStatistics = ref<{
  lastLogin: number
  localTime: string
  // country: string
}>()

imGetLastLogin(currentUser.value.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    const currentTs = Date.now()
    const localTimezoneOffset = new Date().getTimezoneOffset()
    const UTCTs = currentTs + localTimezoneOffset * 60 * 1000 - data.timezoneOffset * 60 * 1000
    userStatistics.value = {
      lastLogin: parseInt(data.lastLoginTime),
      localTime: tsToStr(UTCTs).substring(11, 16)
    }
  }
})

const getCurrentConversation = () => {
  return {
    conversationType: RongIMLib.ConversationType.PRIVATE,
    targetId: currentUser.value.id
  }
}

const _isOther = (item: IAReceivedMessage) => {
  return item.senderUserId === imStore.currentUser.id
}
const loading = ref(true)
const messages = ref<IAReceivedMessage[]>([])
const hasMore = ref(false)
const chatThreadRef = ref()

const getHistoryMessages = () => {
  loading.value = true
  RongIMLib.getHistoryMessages(getCurrentConversation(), {
    count: 40
  }).then((res) => {
    if (res.data) {
      // 更新消息的已读状态
      res.data.list.forEach((ele) => {
        if (ele.expansion?.readStatus === '0' && ele.senderUserId !== userInfo.id) {
          RongIMLib.updateMessageExpansion(
            {
              ...ele.expansion,
              readStatus: '1'
            },
            ele
          )
        }
        // 如果是报价信息，
        if (ele.messageType === 't:Quote') {
          // 如果过期
          if (Date.now() - ele.sentTime > 864000000 && ele.expansion?.orderStatus !== '2') {
            RongIMLib.updateMessageExpansion(
              {
                ...ele.expansion,
                orderStatus: CustomOfferStatus.TIME_OUT
              },
              ele
            )
          } else if (ele.expansion?.orderStatus === CustomOfferStatus.WAITING_ACCEPT) {
            const customOfferId = ele.content.id

            getCustomOffer(customOfferId).then((res) => {
              const data = responseUnwrapper(res)
              console.log(data);
              if (data && data.status === '已接受') {
                RongIMLib.updateMessageExpansion(
                  {
                    ...ele.expansion,
                    orderStatus: CustomOfferStatus.ACCEPTED
                  },
                  ele
                )
              }
            })
          }
        }
      })
      messages.value = res.data.list
      hasMore.value = res.data.hasMore
      loading.value = false

      const toUpdateConversation = imStore.conversationList.find(
        (item) => item.targetId === currentUser.value.id
      )
      if (toUpdateConversation) {
        if (toUpdateConversation.unreadMessageCount) {
          RongIMLib.clearMessagesUnreadStatus(toUpdateConversation)
        }
        toUpdateConversation.unreadMessageCount = 0
      }

      nextTick(() => {
        setTimeout(() => {
          chatThreadRef.value.scrollTo({
            top: chatThreadRef.value.scrollHeight,
            behavior: 'smooth'
          })
        }, 100)
      })
    }
  })
}
getHistoryMessages()

const messageListener = (event: RongIMLib.IMessagesEvent) => {
  // 1. 如果是当前会话的消息，就添加到消息列表
  if (event.messages[0].senderUserId === currentUser.value.id) {
    messages.value.push(event.messages[0])
    // 更新消息的已读状态
    if (
      event.messages[0].expansion?.readStatus === '0' &&
      event.messages[0].senderUserId !== userInfo.id
    ) {
      RongIMLib.updateMessageExpansion(
        {
          ...event.messages[0].expansion,
          readStatus: '1'
        },
        event.messages[0]
      )
    }
    // 清除 conversation 的未读消息数
    const toUpdateConversation = imStore.conversationList.find(
      (item) => item.targetId === currentUser.value.id
    )!

    nextTick(() => {
      toUpdateConversation.unreadMessageCount = 0
      RongIMLib.clearMessagesUnreadStatus(toUpdateConversation)
      chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
    })
  } else if (event.messages[0].targetId === currentUser.value.id) {
    // 这里表示自己发出去的消息，监听是为了多端同步
    messages.value.push(event.messages[0])
    nextTick(() => {
      chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
    })
  }
}

const expansionUpdatedListener = ({ updatedExpansion }: IExpansionListenerData) => {
  messages.value
    .filter((item) => item.messageUId === updatedExpansion?.messageUId)
    .forEach((item) => {
      item.expansion = updatedExpansion?.expansion
    })
}

const onScroll = () => {
  const scrollTop = chatThreadRef.value.scrollTop
  const scrollHeight = chatThreadRef.value.scrollHeight
  if (scrollTop === 0 && hasMore.value) {
    RongIMLib.getHistoryMessages(getCurrentConversation(), {
      count: 40,
      timestamp: messages.value[0].sentTime
    }).then((res) => {
      if (res.data) {
        messages.value = res.data.list.concat(messages.value)
        hasMore.value = res.data.hasMore
        nextTick(() => {
          chatThreadRef.value.scrollTop =
            chatThreadRef.value.scrollHeight - scrollHeight + scrollTop
        })
      }
    })
  }
}

onMounted(() => {
  // 监听滚动事件
  chatThreadRef.value.addEventListener('scroll', onScroll)
  // 设置聊天的头像
  const style = document.getElementById('chat-thread')?.style
  if (style) {
    style.setProperty('--self-background-image', `url('${userInfo.avatar}')`)
    if (currentUser.value.avatar && currentUser.value.avatar !== '') {
      style.setProperty('--other-background-image', `url('${currentUser.value.avatar}')`)
    }
  }

  // 监听拓展信息更新
  RongIMLib.addEventListener(RongIMLib.Events.EXPANSION, expansionUpdatedListener)
  // 监听新消息的到来
  RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, messageListener)
})

onUnmounted(() => {
  RongIMLib.removeEventListener(RongIMLib.Events.EXPANSION, expansionUpdatedListener)
  RongIMLib.removeEventListener(RongIMLib.Events.MESSAGES, messageListener)
})

const newMessage = (message: IAReceivedMessage) => {
  messages.value.push(message)
  nextTick(() => {
    chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
  })
}

const handleUserClick = (userId: string, event: MouseEvent) => {
  const eventTarget = event.target as Element
  if (
    eventTarget.className.indexOf('self') !== -1 ||
    eventTarget.className.indexOf('other') !== -1
  ) {
    window.open(`/account/profile/${userId}`, '_blank')
  }
}

// 60 秒重新渲染发送时间
const chatTimeLoad = ref(true)
setInterval(() => {
  chatTimeLoad.value = false
  chatTimeLoad.value = true
}, 60000)

defineExpose({
  newMessage
})
</script>

<style scoped lang="less">
@scrollbar-width: 10px;
@chat-thread-msg-arrow-size: 15px;
@chat-thread-avatar-size: 50px;
@chat-thread-offset: calc(@chat-thread-avatar-size + 20px);
// @self-background-image:
// @other-msg-bg-image: url(/src/assets/globalStatic/default-avatar.png);

.conversation-title {
  height: 70px;
  border-bottom: 1px solid #ccc;
  padding: 0.5rem 1rem;
  .conversation-title__nickname {
    text-decoration: underline;
    font-size: 1.5rem;
    font-weight: bold;
    margin-right: 1rem;
    cursor: pointer;
  }
}

.chat-thread {
  height: calc(100% - 91px - 36.9px);
  margin: 0 auto;
  padding: 10px 0 0 0;
  list-style: none;
  overflow-y: scroll;
  overflow-x: hidden;
  --self-background-image: url(/src/assets/globalStatic/default-avatar.png);
  --other-background-image: url(/src/assets/globalStatic/default-avatar.png);

  li {
    position: relative;
    clear: both;
    display: inline-block;
    font-size: 1rem;
    border-radius: 10px;
    margin: 0 @chat-thread-offset 20px;
    animation: show-chat-even 0.15s 1 ease-in;
    -moz-animation: show-chat-even 0.15s 1 ease-in;
    -webkit-animation: show-chat-even 0.15s 1 ease-in;
    .message-inside {
      padding: 16px 20px 10px 20px;
    }
  }
  .chat-status {
    margin-top: 0.3rem;
    font-size: 12px;
    display: flex;
  }
  .chat-status.self {
    justify-content: left;
    color: gray;
  }
  .chat-status.other {
    color: var(--el-color-info-light-9);
  }
}

.chat-thread li:before {
  position: absolute;
  top: 0;
  width: @chat-thread-avatar-size;
  height: @chat-thread-avatar-size;
  border-radius: @chat-thread-avatar-size;
  content: '';
  background-size: @chat-thread-avatar-size;
  pointer-events: all;
  cursor: pointer;
}

.chat-thread li.other:before {
  left: -60px;
  background-image: var(--other-background-image);
}

.chat-thread li.self:before {
  right: -60px;
  background-image: var(--self-background-image);
}

.chat-thread li.self {
  float: right;
  color: black;
  background-color: var(--el-color-info-light-8);
  :deep(.file-count) {
    font-size: 0.8rem;
    color: gray;
  }
}

.chat-thread li.other {
  float: left;
  color: white;
  background-color: var(--el-color-primary);
  :deep(.file-count) {
    font-size: 0.8rem;
    color: white;
  }
}
</style>
