import { createStore } from 'vuex'

import type { IRootState } from './types'
import login from './login/login'

const store = createStore<IRootState>({
  state: () => {
    return {
      name: 'test',
      age: 18,
      height: 181
    }
  },
  mutations: {},
  getters: {},
  actions: {},
  modules: { login }
})

export default store
