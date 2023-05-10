import type { UserBaseInfo } from '@/model'
import { defineStore } from 'pinia'
import type { IAReceivedMessage, IAReceivedConversation } from '@rongcloud/imlib-next'

export const useIMStore = defineStore({
  id: 'im',
  state: () => ({
    currentUser: <UserBaseInfo>{
      id: '',
      nickname: '',
      avatar: '',
      country: ''
    },
    lastestChatMessage: <IAReceivedMessage | null>{},
    isOnline: false,
    currentConversation: <IAReceivedConversation>{},
    conversationList: <IAReceivedConversation[]>[],
    unreadMessageCount: 0,
    userIdUserMap: new Map<string, UserBaseInfo>(),
    userIdIsOnlineMap: new Map<string, boolean>()
  }),
  getters: {},
  actions: {
    setCurrentUser(user: UserBaseInfo) {
      this.currentUser = user
    },
    setLastestChatMessage(message: IAReceivedMessage | null) {
      this.lastestChatMessage = message
    },
    setIsOnline(isOnline: boolean) {
      this.isOnline = isOnline
    },
    setCurrentConversation(conversation: IAReceivedConversation) {
      this.currentConversation = conversation
    },
    setConversationList(conversationList: IAReceivedConversation[]) {
      this.conversationList = conversationList
    },
    setUnreadMessageCount(count: number) {
      this.unreadMessageCount = count
    },
    setUserIdUserMap(map: Map<string, UserBaseInfo>) {
      this.userIdUserMap = map
    },
    setUserIdIsOnlineMap(map: Map<string, boolean>) {
      this.userIdIsOnlineMap = map
    }
  }
})
