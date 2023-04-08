import type { Module } from 'vuex'

import type { ILoginState } from './types'
import type { IRootState } from '../types'
import type { AuthDTO } from '@/api/user/dto'
import { login } from '@/api/user/auth'
import { userGetUserBasicInfo } from '@/api/user'
import { responseUnwrapper } from '@/utils'

const loginModule: Module<ILoginState, IRootState> = {
  namespaced: true,
  state() {
    return {
      userInfo: {
        id: '',
        nickname: '',
        avatar: '',
        country: ''
      }
    }
  },
  getters: {
    userInfo(state) {
      return state.userInfo
    }
  },
  mutations: {
    setUserInfo(state, payload) {
      state.userInfo = payload
    },
    clearUserInfo(state) {
      state.userInfo = {
        id: '',
        nickname: '',
        avatar: '',
        country: ''
      }
    }
  },
  actions: {
    async accountLoginAction({ commit }, payload: AuthDTO) {
      const data = responseUnwrapper(await login(payload))
      if (data) {
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        const userInfo = responseUnwrapper(await userGetUserBasicInfo())
        if (userInfo) {
          localStorage.setItem('userInfo', JSON.stringify(payload))
          commit('setUserInfo', userInfo)
        }
      }
    },
    loadUserInfo({ commit }) {
      const userInfo = localStorage.getItem('userInfo')
      commit('setUserInfo', userInfo)
    },
    clearUserInfo({ commit }) {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('userInfo')
      commit('clearUserInfo')
    }
  }
}

export default loginModule
