import type { Module } from 'vuex'
import type { IRootState } from '../types'
import type { ServiceDTO } from '@/api/service/dto'


interface ServiceStats {
  serviceBasicInfo: ServiceDTO
}

const serviceModule: Module<ServiceStats, IRootState> = {
  namespaced: true,
  state() {
    return {
      serviceBasicInfo: {
        title: '',
        courseCategoryId: '',
        searchTags: []
      },
    }
  },
  getters: {
    serviceBasicInfo(state) {
      return state.serviceBasicInfo
    }
  },
  mutations: {
    setServiceBasicInfo(state, payload: ServiceDTO) {
      state.serviceBasicInfo = payload
    }
  },
  actions: {
    saveBasicInfo({ commit }, payload: ServiceDTO) {
      // TODO-API
      commit('setServiceBasicInfo', payload)
    }
  }
}

export default serviceModule
