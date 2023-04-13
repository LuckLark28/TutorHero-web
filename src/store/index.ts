import { createStore } from 'vuex'

import login from './login/login'
import service from './service'

const store = createStore<any>({
  state: () => {
    return {}
  },
  mutations: {},
  getters: {},
  actions: {},
  modules: { login, service }
})

export default store
