import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'
import 'normalize.css'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import './assets/main.css'
import '/src/api'
import 'element-plus/theme-chalk/el-message.css'
import 'element-plus/theme-chalk/el-message-box.css'
import 'element-plus/theme-chalk/el-notification.css'

import { GlobalWorkerOptions, version } from 'pdfjs-dist'
import ElementPlus from 'element-plus'
import '@/config/im'

GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${version}/pdf.worker.min.js`

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus)

import { useLoginStore } from './store'
const loginStore = useLoginStore()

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
  loginStore.loadUserInfoFromCache()
  const userInfo = loginStore.userInfo

  if (!userInfo.id) {
    // 如果没有用户信息，说明 token 有问题
    // 清除 token，跳转到落地页
    loginStore.clearAll()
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
