import type { ChatMessage } from '@/model'
import { registerMessageType } from '@rongcloud/imlib-next'

import * as RongIMLib from '@rongcloud/imlib-next'
import { ElNotification } from 'element-plus'

// 应用初始化以获取 RongIMLib 实例对象，请务必保证此过程只被执行一次
RongIMLib.init({ appkey: '82hegw5u86nxx' })

export const ChatMessageType = registerMessageType<ChatMessage>(
  't:ChatMessage',
  true,
  true,
  [],
  false
)

// 添加事件监听
RongIMLib.addEventListener(RongIMLib.Events.MESSAGES, (evt) => {
  console.log(evt)
  const message = evt.messages[0]

  const user = message.content.user

  ElNotification({
    title: `${user.nickname} 发来一条消息～`,
    message: `${message.content.text}`,
    duration: 3000,
    onClick: () => {
      window.open(`/chatroom?with=${message.senderUserId}`)
    }
    // dangerouslyUseHTMLString: true
  })
})
