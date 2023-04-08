import { createStore } from 'vuex'

import type { IRootState } from './types'
import login from './login/login'

const store = createStore<any>({
  state: () => {
    return {}
  },
  mutations: {},
  getters: {},
  actions: {},
  modules: { login }
})

export default store
