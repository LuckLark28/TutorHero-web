import { createApp } from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'
import 'normalize.css'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import './assets/main.css'
import '@/service'
import 'element-plus/theme-chalk/el-message.css'
import 'element-plus/theme-chalk/el-message-box.css'
import 'element-plus/theme-chalk/el-notification.css'

import { GlobalWorkerOptions, version } from 'pdfjs-dist';

GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${version}/pdf.worker.min.js`;

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(store)
app.use(router)

router.beforeEach(async (to, from, next) => {
  store.dispatch('login/loadUserInfo')
  const userInfo = store.state.login.userInfo;
  if (!userInfo && to.path !== '/') {
    next({ path: '/' })
    return
  }

  if (to.path === '/' && userInfo && userInfo.id !== '') {
    next({path: '/home'})
    return
  } else if (to.path === '/tutor' && !userInfo.isTutor) {
    next({path: '/home'})
    return
  } else {
    next()
  }
})

app.mount('#app')
