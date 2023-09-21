import type { AuthDTO } from '@/api/user/dto'
import { login } from '@/api/user/auth'
import {
  userGetSelfUserBasicInfo,
  userGetNotificationSetting,
  imGetIMToken,
  userGetSelfEmail,
  imUpdateLastLogin,
  userGetUserNumber
} from '@/api'
import { responseUnwrapper } from '@/utils'

import type { UserBaseInfo, NotificationSetting } from '@/model'
import { defineStore } from 'pinia'
import { getAssetsFile } from '@/utils'
import * as RongIMLib from '@rongcloud/imlib-next'
import { ElMessage } from 'element-plus'

export const useLoginStore = defineStore('login', {
  state: () => ({
    email: <string>'',
    userInfo: <UserBaseInfo>{
      id: '',
      nickname: '',
      avatar: '',
      gender: '',
      isTutor: false,
      timeCreated: ''
    },
    notificationSetting: <NotificationSetting>{
      chatroomNotification: false,
      orderActivityNotification: false,
      orderStatusUpdateNotification: false,
      rateReminderNotification: false,
      tutorCommentNotification: false,
      allowRealTimeMessage: false,
      allowAudio: false
    },
    IMToken: '',
    showLoginDialog: false,
    showQRCodeDialog: false,
    currentRole: <'customer' | 'tutor' | null>null,
    isV2: true,
    userCount: 0,
  }),
  getters: {},
  actions: {
    async accountLoginAction(payload: AuthDTO) {
      // 先登录 拿到 accessToken 和 refreshToken
      const data = responseUnwrapper(await login(payload))
      if (data) {
        ElMessage.success('登录成功')
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        // 拿到 userInfo 和 notificationSetting
        const userInfo = responseUnwrapper(await userGetSelfUserBasicInfo())
        if (userInfo) {
          // 新注册一天内，没有展示过客服二维码，就展示
          if (Date.now() - Number(userInfo.timeCreated) * 1000 < 86400000) {
            if (!localStorage.getItem('neverShowNewUserQR')) {
              this.showQRCodeDialog = true
            }
          }

          localStorage.setItem('currentRole', 'customer')
          this.currentRole = 'customer'
          localStorage.setItem('userInfo', JSON.stringify(userInfo))
          this.userInfo = userInfo
          // 拿到 IM 的token
          const IMToken = responseUnwrapper(await imGetIMToken(userInfo!.id, userInfo!.nickname))
          if (IMToken) {
            localStorage.setItem('IMToken', IMToken as string)
            this.IMToken = IMToken as string
          }
          const notificationSetting = responseUnwrapper(await userGetNotificationSetting())
          if (notificationSetting) {
            localStorage.setItem('notificationSetting', JSON.stringify(notificationSetting))
            this.notificationSetting = notificationSetting
          }
          const email = responseUnwrapper(await userGetSelfEmail())
          if (email && email !== '') {
            localStorage.setItem('email', email)
            this.email = email
          }
          // 获取用户是第几个注册的用户
          userGetUserNumber().then(res => {
            const data = responseUnwrapper(res)
            if (data) {
              this.userCount = data
              localStorage.setItem('userNumber', data.toString())
            }
          })
        }
      }
    },
    loadUserInfoFromCache() {
      const userInfo = localStorage.getItem('userInfo')
      this.currentRole = localStorage.getItem('currentRole') as 'customer' | 'tutor' | null
      this.email = localStorage.getItem('email') || ''
      if (userInfo) {
        this.userInfo = JSON.parse(userInfo)
        if (this.userInfo.avatar === '') {
          this.userInfo.avatar = getAssetsFile('globalStatic/default-avatar.png')
        }
        const IMToken = localStorage.getItem('IMToken')
        if (IMToken) {
          this.IMToken = IMToken
          // 连接 融云 服务器
          RongIMLib.connect(this.IMToken).then((res) => {
            if (res.code === RongIMLib.ErrorCode.SUCCESS) {
              if (
                Date.now() - parseInt(localStorage.getItem('lastLoginUpdated') || '0') >
                5 * 60 * 1000
              ) {
                imUpdateLastLogin()
                localStorage.setItem('lastLoginUpdated', Date.now().toString())
              }
              console.log('链接成功, 链接用户 id 为: ', res.data?.userId)
            } else {
              console.warn('链接失败, code:', res.code)
            }
          })
        }
        this.userCount = parseInt(localStorage.getItem('userNumber')!)
      }
    },
    async reloadUserInfo() {
      if (localStorage.getItem('accessToken') === null) {
        this.clearAll()
      } else {
        // 重新加载用户信息
        const userInfo = responseUnwrapper(await userGetSelfUserBasicInfo())
        if (userInfo) {
          localStorage.setItem('userInfo', JSON.stringify(userInfo))
          this.userInfo = userInfo
        }
      }
    },
    clearAll() {
      const email = localStorage.getItem('email')
      const neverShowNewUserQR = localStorage.getItem('neverShowNewUserQR')
      localStorage.clear()
      if (email) {
        localStorage.setItem('email', email)
      }
      if (neverShowNewUserQR) {
        localStorage.setItem('neverShowNewUserQR', neverShowNewUserQR)
      }
      this.$reset()
    },
    setShowLoginDialog(value: boolean) {
      this.showLoginDialog = value
    },
    setCurrentRole(value: 'customer' | 'tutor') {
      localStorage.setItem('currentRole', value)
      this.currentRole = value
    }
  }
})
