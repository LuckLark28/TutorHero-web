import type { ChatMessage, ResponseWrapper } from '@/model'
import * as RongIMLib from '@rongcloud/imlib-next'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

// 获取会话列表
// export function getConversationList(): Promise<RongIMLib.IAsyncRes<RongIMLib.IAReceivedConversation[]>> {
//   return RongIMLib.getConversationList()
// }

// 获取历史消息
// export function getHistoryMessages(conversation: RongIMLib.IConversationOption, option?: RongIMLib.GetHistoryMessageOption): Promise<RongIMLib.IAsyncRes<RongIMLib.GetHistoryMessageResult>> {
//   return RongIMLib.getHistoryMessages(conversation, option)
// }

export function imGetIMToken(userId: string, name: string): Promise<ResponseWrapper<String>> {
  return httpRequest.get({
    url: '/im/getToken',
    params: {
      userId,
      name
    }
  })
}

export function imSendMessage(targetId: string, message: RongIMLib.BaseMessage<ChatMessage>) {
  return RongIMLib.sendMessage(
    {
      conversationType: RongIMLib.ConversationType.PRIVATE,
      targetId: targetId
    },
    message
  )
}

export function imGetOnlineStatus(
  userIds: string[]
): Promise<ResponseWrapper<{ [key: string]: boolean }>> {
  return httpRequest.get({
    url: '/im/online_status',
    params: {
      userIds
    }
  })
}

export function imUpdateLastLogin(): Promise<ResponseWrapper<string>> {
  return httpRequest.put({
    url: '/im/last-login'
  })
}

export function imGetLastLogin(userId: string): Promise<ResponseWrapper<number>> {
  return httpRequest.get({
    url: '/im/last-login',
    params: {
      userId
    }
  })
}
