import type { ChatMessage, CustomOffer, UserBaseInfo } from '@/model'
import { stringEllipsis, getAssetsFile } from '@/utils'
import { registerMessageType } from '@rongcloud/imlib-next'

import * as RongIMLib from '@rongcloud/imlib-next'
import { ElNotification } from 'element-plus'

// 应用初始化以获取 RongIMLib 实例对象，请务必保证此过程只被执行一次
RongIMLib.init({ appkey: import.meta.env.VITE_APP_IM_APP_KEY })

export const ChatMessageType = registerMessageType<ChatMessage>(
  't:ChatMessage',
  true,
  true,
  [],
  false
)

export const QuoteMessageType = registerMessageType<CustomOffer>('t:Quote', true, true, [], false)

const videoSound = new Audio(getAssetsFile('globalStatic/notification.mp3'))

// 全局消息事件监听
RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, (evt) => {
  const message = evt.messages[0]
  const user = message.content.user
  localStorage.getItem('user')
  const userInfo: UserBaseInfo = JSON.parse(localStorage.getItem('userInfo')!)
  if (userInfo.id === message.content.targetUserId) {
    videoSound.play()
    if (!window.location.href.includes('/chatroom')) {
      ElNotification({
        title: `${user.nickname} 发来一条消息～`,
        message: `${stringEllipsis(message.content.text, 30)}`,
        duration: 3000,
        onClick: () => {
          window.open(`/chatroom?with=${message.senderUserId}`)
        }
      })
    }
  }
})
