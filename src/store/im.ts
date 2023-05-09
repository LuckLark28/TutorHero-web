import type { UserBaseInfo } from '@/model'
import { defineStore } from 'pinia'
import type { IAReceivedMessage } from '@rongcloud/imlib-next'

export const useIMStore = defineStore({
  id: 'im',
  state: () => ({
    currentUser: <UserBaseInfo>{
      id: '',
      nickname: '',
      avatar: '',
      country: '',
    },
    lastestChatMessage: <IAReceivedMessage | null>{},
  }),
  getters: {},
  actions: {
    setCurrentUser(user: UserBaseInfo) {
      this.currentUser = user
    },
    setLastestChatMessage(message: IAReceivedMessage | null) {
      this.lastestChatMessage = message
    }
  }
})
