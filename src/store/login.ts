import type { AuthDTO } from '@/api/user/dto'
import { login } from '@/api/user/auth'
import { userGetUserBasicInfo, userGetNotificationSetting } from '@/api/user'
import { responseUnwrapper } from '@/utils'

import type { UserBaseInfo, NotificationSetting } from '@/model'
import { defineStore } from 'pinia'
import { getAssetsFile } from '@/utils'

export const useLoginStore = defineStore('login', {
  state: () => ({
    userInfo: <UserBaseInfo>{
      id: '',
      nickname: '',
      avatar: '',
      country: '',
      isTutor: false
    },
    notificationSetting: <NotificationSetting>{
      chatroomNotification: false,
      orderActivityNotification: false,
      orderStatusUpdateNotification: false,
      rateReminderNotification: false,
      tutorCommentNotification: false,
      allowRealTimeMessage: false,
      allowAudio: false
    }
  }),
  getters: {},
  actions: {
    async accountLoginAction(payload: AuthDTO) {
      // 先登录 拿到 accessToken 和 refreshToken
      const data = responseUnwrapper(await login(payload))
      if (data) {
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        // 拿到 userInfo 和 notificationSetting
        const userInfo = responseUnwrapper(await userGetUserBasicInfo())
        const notificationSetting = responseUnwrapper(await userGetNotificationSetting())
        if (userInfo) {
          localStorage.setItem('userInfo', JSON.stringify(userInfo))
          this.userInfo = userInfo
        }
        if (notificationSetting) {
          localStorage.setItem('notificationSetting', JSON.stringify(notificationSetting))
          this.notificationSetting = notificationSetting
        }
      }
    },
    loadUserInfoFromCache() {
      const userInfo = localStorage.getItem('userInfo')
      if (userInfo) {
        this.userInfo = JSON.parse(userInfo)
        if (this.userInfo.avatar === '') {
          this.userInfo.avatar = getAssetsFile('globalStatic/default-avatar.png')
        }
      }
    },
    async reloadUserInfo() {
      // 重新加载用户信息
      const userInfo = responseUnwrapper(await userGetUserBasicInfo())
      if (userInfo) {
        localStorage.setItem('userInfo', JSON.stringify(userInfo))
        this.userInfo = userInfo
      }
    },
    clearAll() {
      localStorage.clear()
      this.$reset()
    }
  }
})
