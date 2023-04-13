import { createApp } from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'
import 'normalize.css'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import './assets/main.css'
import '@/api'
import 'element-plus/theme-chalk/el-message.css'
import 'element-plus/theme-chalk/el-message-box.css'
import 'element-plus/theme-chalk/el-notification.css'

import { GlobalWorkerOptions, version } from 'pdfjs-dist'

GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${version}/pdf.worker.min.js`

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(store)
app.use(router)

router.beforeEach(async (to, _, next) => {
  if (!to.meta.needAuth && to.path !== '/') {
    next()
    return
  }

  const accessToken = localStorage.getItem('accessToken')

  if (accessToken == null) {
    // 如果没有 token，跳转到落地页
    if (to.path === '/') {
      next()
    } else {
      next('/')
    }
    return
  }
  // 如果有 token， 获取用户信息，并加载到 store 中
  store.dispatch('login/loadUserInfo')
  const userInfo = store.state.login.userInfo

  if (!userInfo) {
    // 如果没有用户信息，说明 token 有问题
    // 清除 token，跳转到落地页
    store.dispatch('login/clearUserInfo')
    next('/')
    return
  } else if (to.path === '/') {
    // 如果有用户信息，且是落地页，跳转到首页
    next({ path: '/home' })
    return
  } else if (to.path.split('/')[1] === 'tutor' && !userInfo.isTutor) {
    // 如果是要访问 tutor 页面，但是不是导师，跳转到首页
    next({ path: '/home' })
    return
  }
  next()
})

app.mount('#app')
