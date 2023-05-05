import { responseUnwrapper, stringEllipsis } from '@/utils'
import { userGetPublicInfos } from '@/api'
import type { IConversationOption } from '@rongcloud/imlib-next'
import type { IConversationProfile, IUserProfile } from '@rongcloud/imkit'
import { useLoginStore } from '@/store'
// imkit 为核心模块
import { defineCustomElements, imkit } from '@rongcloud/imkit'

// 引入 imkit 的自定义组件, conversation-list, message-list
defineCustomElements()

const loginStore = useLoginStore()

// 初始化 imkit
const customService = {
  // 获取用户详情
  getUserProfile: (userId: string): Promise<IUserProfile> => {
    // 需要通过 userId 向应用服务器获取 user 信息，拼接成如下格式
    // 注意：userInfo 的 Key 不可修改
    const userInfo = {
      id: userId,
      displayName: loginStore.userInfo.nickname,
      name: loginStore.userInfo.nickname,
      portraitUri: loginStore.userInfo.avatar
    }
    return Promise.resolve(userInfo)
  },

  // 获取会话详情
  getConversationProfile: (
    conversations: IConversationOption[]
  ): Promise<IConversationProfile[]> => {
    // SDK 返回 conversations 为会话列表，可根据返回的 conversations 向应用服务器请求会话详情信息。
    // 请根据具体 conversation 信息匹配 name、portraitUri 拼接到 converationInfo 信息中。
    return new Promise((resolve) => {
      const userIds = conversations?.map((e) => e.targetId)
      if (userIds && userIds.length > 0) {
        userGetPublicInfos(userIds).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            const userIdMapBasicInfo = new Map()
            data.forEach((e) => {
              userIdMapBasicInfo.set(e.id, e)
            })
            const tmp = conversations.map((conversation) => {
              return {
                ...conversation,
                id: conversation.targetId,
                displayName: userIdMapBasicInfo.get(conversation.targetId).nickname,
                name: userIdMapBasicInfo.get(conversation.targetId).nickname,
                portraitUri: userIdMapBasicInfo.get(conversation.targetId).avatar
              }
            })
            resolve(tmp)
          }
        })
      }
    })
  }
}

imkit.init({
  appkey: '82hegw5u86nxx',
  service: customService,
  libOption: { appkey: '82hegw5u86nxx' },
  conversationPullCount: 40,
  customMessage: {
    lastMessage: {
      't:ChatMessage': (message) => {
        return stringEllipsis(message.content.text, 20)
      }
    },
    userMessage: {
      't:ChatMessage': (message) => {
        const content = message.content
        const imageUrl = 'http://rtq84r7ii.bkt.clouddn.com/FiT9WF0a81tOSzdb_3d7HzMUtMMR'
        return `
          <div style='padding: 0.5em 0.8333em;'>
            <div>${content.text}</div>
            <br />
            <image style="width: 80px; cursor: pointer" onclick="imgClick('${imageUrl}')" src='${imageUrl}'></image>
            <image style="width: 80px; cursor: pointer" onclick="imgClick('${imageUrl}')" src='${imageUrl}'></image>
            <image style="width: 80px; cursor: pointer" onclick="imgClick('${imageUrl}')" src='${imageUrl}'></image>
            <image style="width: 80px; cursor: pointer" onclick="imgClick('${imageUrl}')" src='${imageUrl}'></image>
            <image style="width: 80px; cursor: pointer" onclick="imgClick('${imageUrl}')" src='${imageUrl}'></image>
          </div>
        `
      }
    },
    notifyMessage: {}
  }
})
