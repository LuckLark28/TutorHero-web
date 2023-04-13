import type { Module } from 'vuex'

import type { ILoginState } from './types'
import type { IRootState } from '../types'
import type { AuthDTO } from '@/api/user/dto'
import { login } from '@/api/user/auth'
import { userGetUserBasicInfo, userGetNotificationSetting } from '@/api/user'
import { responseUnwrapper } from '@/utils'
import type { NotificationSetting, UserBaseInfo } from '@/model'

const loginModule: Module<ILoginState, IRootState> = {
  namespaced: true,
  state() {
    return {
      userInfo: {
        id: '',
        nickname: '',
        avatar: '',
        country: '',
        isTutor: false
      },
      notificationSetting: {
        chatroomNotification: false,
        orderActivityNotification: false,
        orderStatusUpdateNotification: false,
        rateReminderNotification: false,
        tutorCommentNotification: false,
        allowRealTimeMessage: false,
        allowAudio: false
      }
    }
  },
  getters: {
    userInfo(state) {
      return state.userInfo
    }
  },
  mutations: {
    setUserInfo(state, payload: UserBaseInfo) {
      state.userInfo = payload
    },
    setNotificationSetting(state, payload: NotificationSetting) {
      state.notificationSetting = payload
    },
    clearUserInfo(state) {
      state.userInfo = {
        id: '',
        nickname: '',
        avatar: '',
        country: '',
        isTutor: false
      }
    },
    clearNotificationSetting(state) {
      state.notificationSetting = {
        chatroomNotification: false,
        orderActivityNotification: false,
        orderStatusUpdateNotification: false,
        rateReminderNotification: false,
        tutorCommentNotification: false,
        allowRealTimeMessage: false,
        allowAudio: false
      }
    }
  },
  actions: {
    async accountLoginAction({ commit }, payload: AuthDTO) {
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
          commit('setUserInfo', userInfo)
        }
        if (notificationSetting) {
          localStorage.setItem('notificationSetting', JSON.stringify(notificationSetting))
          commit('setNotificationSetting', notificationSetting)
        }
      }
    },
    async loadUserInfo({ commit }) {
      // 考虑有 accessToken 的情况，如果缓存没有数据，则重新请求
      // 如果 accessToken 也没有了，那么会自动登出，要求重新登陆
      let userInfo = localStorage.getItem('userInfo')
      if (!userInfo) {
        userInfo = JSON.stringify(responseUnwrapper(await userGetUserBasicInfo()))
        localStorage.setItem('userInfo', userInfo)
      }
      commit('setUserInfo', JSON.parse(userInfo))

      let notificationSetting = localStorage.getItem('notificationSetting')
      if (!notificationSetting) {
        notificationSetting = JSON.stringify(responseUnwrapper(await userGetNotificationSetting()))
        localStorage.setItem('notificationSetting', notificationSetting)
      }
      commit('setNotificationSetting', JSON.parse(notificationSetting))
    },
    async reloadUserInfo({ commit }) {
      // 重新加载用户信息
      const userInfo = responseUnwrapper(await userGetUserBasicInfo())
      if (userInfo) {
        localStorage.setItem('userInfo', JSON.stringify(userInfo))
        commit('setUserInfo', userInfo)
      }
    },
    clearUserInfo({ commit }) {
      // 登出时清除缓存
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('userInfo')
      localStorage.removeItem('notificationSetting')
      commit('clearUserInfo')
    }
  }
}

export default loginModule
