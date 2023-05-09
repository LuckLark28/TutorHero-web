<template>
  <div style="height: 100%;">
    <div style="height: 100%;">
      <div class="conversation-title">
        <div class="conversation-title__nickname">
          {{ currentConversationUserInfo.nickname }}
        </div>
        <el-row>
          <el-col :span="6">
            <el-form-item label="上次登陆">
              <el-tag>{{ tsToFamiliarStr(userStatistics.lastLogin) }}</el-tag>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="当地时间">
              <el-tag>{{ tsToStr(userStatistics.localTime) }}</el-tag>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <ul class="chat-thread" ref="chatThreadRef" id="chat-thread">
        <div v-if="!hasMore" style="text-align: center">-- 到头啦～ --</div>
        <!-- t:ChatMessage 普通的对话消息 -->
        <li :class="_isOther(item) ? 'other' : 'self'" v-for="(item, index) in messages" :key="index">
          <div v-if="item.messageType === 't:ChatMessage'">
            <span>{{ item.content.text }}</span>
            <div v-if="item.content.attachments && item.content.attachments.length > 0" style="margin-top: .5rem;">
              <div style="font-size: .8rem; color: gray;">
                {{ item.content.attachments.length }} 个文件
              </div>
              <div style="margin-top: .2rem; display: flex;">
                <div v-for="(attachment, index) in item.content.attachments" :key="index" class="chat-file">
                  <el-image v-if="attachment.type?.startsWith('image')" :src="attachment.url" @click="handlePreviewImage(attachment.url)" />
                  <el-image v-else :src="mapFileTypeToDefaultIcon(attachment.type)" @click="handleOpenFile(attachment.url)" />
                </div>
              </div>
            </div>
            <div class="chat-status" :class="_isOther(item) ? 'other' : 'self'">
              <span v-if="chatTimeLoad">{{ tsToFamiliarStr(item.sentTime) }}</span>
              <span v-if="!_isOther(item)" style="margin-left: .5rem;" :style="{color: item.expansion?.readStatus === '1' ? 'var(--el-color-success)' : ''}">{{ item.expansion?.readStatus === '1' ? '已读' : '未读' }}</span>
            </div>
          </div>
          <!-- t:Quote 报价模板消息 -->
          <div v-else-if="item.messageType === 't:Quote'">
            <div style="color: gray; margin-bottom: .5rem;" v-if="_isOther(item)">你收到一份定制化报价单</div>
            <div style="color: gray; margin-bottom: .5rem;" v-else>你发起一份定制化报价单</div>
            <el-card class="message-quote" shadow="never" :class="_isOther(item) ? 'other' : 'self'">
              <template #header>
                <div class="quote-header">
                  <span class="quote-header-title">{{ item.content.serviceGoodsName }}</span>
                  <span class="quote-header-price">{{ currencyFormat(item.content.price) }}</span>
                </div>
              </template>
              <div>
                {{ item.content.description }}
              </div>
              <el-divider />
              <div>
                <div style="font-weight: bold;">这个报价包括: </div>
                <div style="display: flex; margin-top: .7rem;">
                  <span style="display: flex;">
                    <el-icon style="margin-right: .5rem;"><AlarmClock /></el-icon>交付时间: {{ tsToStr(item.content.timeToDeliver) }}
                  </span>
                  <span style="display: flex; margin-left: 1rem;">
                    <el-icon style="margin-right: .5rem;"><Refresh /></el-icon>修改次数: {{ item.content.extraFields.revisionTimes }} 次
                  </span>
                </div>
                <div style="display: flex; flex-wrap: wrap; margin-top: .3rem;">
                  <div v-for="(value, key) in item.content.extraFields" :key="key">
                    <span style="padding: .5rem 1rem .5rem 0; display: flex; font-size: .8rem;" v-if="PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) && value != 0">
                      <el-icon style="color: var(--el-color-success);"><Select /></el-icon>
                      <div style="margin-left: .3rem; line-height: 1rem" v-if="EXTRA_FIELD_IN_NUMBER.indexOf(key as unknown as string) !== -1">{{ value + ' ' + PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}</div>
                      <div style="margin-left: .3rem; line-height: 1rem" v-else>{{ PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}</div>
                    </span>
                  </div>
                </div>
                <el-divider />
                <div style="text-align: center;">
                  <div style="color: gray">报价有效期截止: {{ tsToStr(parseInt(item.content.timeCreated) + 86400) }}</div>
                  <el-button type="primary" size="large" style="margin-top: 1rem;" v-if="item.expansion?.status == '0' && _isOther(item)">接受报价</el-button>
                  <el-button type="warning" size="large" style="margin-top: 1rem;" v-else-if="item.expansion?.status == '0' && !_isOther(item)">修改报价</el-button>
                  <div v-else-if="item.expansion?.status == '1'">
                    <el-button type="info" disabled size="large" style="margin-top: 1rem;">已成交</el-button>
                    <el-button link type="primary" size="large" style="margin-top: 1rem;">查看订单</el-button>
                  </div>
                  <el-button type="info" disabled size="large" style="margin-top: 1rem;" v-else>已失效</el-button>

                </div>
              </div>
            </el-card>
          </div>
        </li>
      </ul>
    </div>
    <!-- <el-empty v-else></el-empty> -->
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { useIMStore } from '@/store'
import { useLoginStore } from '@/store';
import { storeToRefs } from 'pinia'
import { tsToFamiliarStr, tsToStr, currencyFormat } from '@/utils';
import * as RongIMLib from '@rongcloud/imlib-next'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'
import { mapFileTypeToDefaultIcon } from '@/utils'
import { PRICE_PACKAGE_EXTRA_FIELD_MAP, EXTRA_FIELD_IN_NUMBER } from '@/constants'

const imStore = useIMStore()
const currentConversationUserInfo = storeToRefs(imStore).currentUser

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const userStatistics = ref({
  lastLogin: Date.now() - 1000 * 60 * 60 * 24,
  localTime: Date.now(),
})

const conversation = {
    conversationType: RongIMLib.ConversationType.PRIVATE,
    targetId: currentConversationUserInfo.value.id
}

const _isOther = (item: IAReceivedMessage) => {
  return item.senderUserId === imStore.currentUser.id
}

const messages = ref<IAReceivedMessage[]>([])
const hasMore = ref(false)
const chatThreadRef = ref()
RongIMLib.getHistoryMessages(conversation, {
  count: 40,
}).then((res) => {
  if (res.data) {
    console.log(res.data.list);
    // 更新消息的已读状态
    res.data.list.forEach(ele => {
      if (ele.expansion?.readStatus === '0' && ele.senderUserId !== userInfo.id) {
        RongIMLib.updateMessageExpansion({ readStatus: '1' }, ele);
      }
    })

    messages.value = res.data.list
    hasMore.value = res.data.hasMore
    nextTick(() => {
      setTimeout(() => {
        chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
      }, 100)
    })
  }
})

RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, (event) => {
  messages.value.push(event.messages[0])
  // 更新消息的已读状态
  if (event.messages[0].expansion?.readStatus === '0' && event.messages[0].senderUserId !== userInfo.id) {
    RongIMLib.updateMessageExpansion({ readStatus: '1' }, event.messages[0]);
  }
  // 清除 conversation 的未读消息数
  RongIMLib.clearMessagesUnreadStatus(conversation)
  nextTick(() => {
    chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
  })
})

const newMessage = (message: IAReceivedMessage) => {
  messages.value.push(message)
  nextTick(() => {
    chatThreadRef.value.scrollTo({ top: chatThreadRef.value.scrollHeight, behavior: 'smooth' })
  })
}

const handlePreviewImage = (url: string) => {
  const container = document.createElement("div")
    container.style.width = "100%";
    container.style.height = "100%";
    container.style.position = "absolute";
    container.style.top = "0";
    container.style.left = "0";
    container.style.backgroundColor = "rgba(0, 0, 0, .5)";
    container.onclick = () => {
      container.remove();
    }
    document.getElementById("main")?.appendChild(container);

    const image = document.createElement("img")
    image.src = url;
    image.style.marginLeft = '25%';
    image.style.marginTop = '10%';
    image.style.maxWidth = '50%';
    container.appendChild(image);
}

const handleOpenFile = (url: string) => {
  window.open(url, '_blank')
}

const onScroll = () => {
  const scrollTop = chatThreadRef.value.scrollTop
  const scrollHeight = chatThreadRef.value.scrollHeight
  if (scrollTop === 0 && hasMore.value) {
    RongIMLib.getHistoryMessages(conversation, {
      count: 40,
      timestamp: messages.value[0].sentTime,
    }).then((res) => {
      if (res.data) {
        messages.value = res.data.list.concat(messages.value)
        hasMore.value = res.data.hasMore
        nextTick(() => {
          chatThreadRef.value.scrollTop = chatThreadRef.value.scrollHeight - scrollHeight + scrollTop
        })
      }
    })

  }
}

onMounted(() => {
  // 监听滚动事件
  chatThreadRef.value.addEventListener("scroll", onScroll)
  // 设置聊天的头像
  document.getElementById('chat-thread')?.style.setProperty('--self-background-image', `url(${userInfo.avatar})`)
  if (currentConversationUserInfo.value.avatar) {
    document.getElementById('chat-thread')?.style.setProperty('--other-background-image', `url(${currentConversationUserInfo.value.avatar})`)
  }
  // 监听拓展信息更新
  RongIMLib.addEventListener(RongIMLib.Events.EXPANSION, ({ updatedExpansion }) => {
    messages.value.filter(item => item.messageUId === updatedExpansion?.messageUId).forEach(item => {
      item.expansion = updatedExpansion?.expansion
    })
  })
})

onUnmounted(() => {
  chatThreadRef.value.removeEventListener("scroll", onScroll)
  // RongIMLib.removeEventListener(RongIMLib.Events.EXPANSION, );
})

defineExpose({
  newMessage
})

// 60 秒重新渲染发送时间
const chatTimeLoad = ref(true)
setInterval(() => {
  chatTimeLoad.value = false;
  chatTimeLoad.value = true;
}, 60000)

</script>

<style scoped lang="less">
@scrollbar-width: 10px;
@chat-thread-bgd-color: rgba(25,147,147,0.2);
@chat-thread-msg-arrow-size: 15px;
@chat-thread-avatar-size: 50px;
@chat-thread-offset: calc(@chat-thread-avatar-size + 20px);
// @self-background-image:
// @other-msg-bg-image: url(/src/assets/globalStatic/default-avatar.png);

.conversation-title {
  height: 80px;
  border-bottom: 1px solid #ccc;
  padding: 0 1rem;
  .conversation-title__nickname {
    font-size: 1.5rem;
    padding: .5rem 0;
    font-weight: bold;
  }
}

.chat-thread {
  height: calc(100% - 91px);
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
    padding: 16px 20px 5px 20px;
    font-size: 1rem;
    border-radius: 10px;
    background-color: @chat-thread-bgd-color;
    margin: 0 @chat-thread-offset 20px;
    animation: show-chat-even 0.15s 1 ease-in;
    -moz-animation: show-chat-even 0.15s 1 ease-in;
    -webkit-animation: show-chat-even 0.15s 1 ease-in;
  }
  .chat-status {
    margin-top: .3rem; font-size: .4rem; color: gray; display: flex;
  }
  .chat-status .self {
    justify-content: left;
  }
  .chat-status .other {
    justify-content: right;
  }
  .chat-file {
    max-width: 80px; max-height: 80px;
    cursor: pointer;
  }
  .message-quote {
    width: 600px;
    margin-bottom: 10px;
    .quote-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: bold;
    }
  }
  .message-quote .self {
    float: right;
  }
  .message-quote .other {
    float: left;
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
	color: #0AD5C1;
}

.chat-thread li.other {
	float: left;
	color: #0EC879;
}
</style>
