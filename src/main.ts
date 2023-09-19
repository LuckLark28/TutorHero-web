import { createApp, h } from 'vue'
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
import { userAddUserAction } from '@/api'

GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${version}/pdf.worker.min.js`

const app = createApp({
  render: () => h(App)
})

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus)

import { useLoginStore } from './store'
const loginStore = useLoginStore()
router.beforeEach(async (to, _, next) => {
  loginStore.loadUserInfoFromCache()
  const userInfo = loginStore.userInfo
  userAddUserAction({
    path: to.path,
    userId: userInfo.id
  })

  if (to.path.includes('/v2/')) {
    loginStore.isV2 = true
  } else {
    loginStore.isV2 = false
  }

  if (!to.meta.needAuth) {
    if (loginStore.currentRole === 'tutor') {
      loginStore.currentRole = 'customer'
    }
    next()
    return
  }

  if (!userInfo.id) {
    // 如果没有用户信息，说明 token 有问题
    // 清除 token
    loginStore.reloadUserInfo()
    next('/home')
  } else if (to.path.split('/')[1] === 'tutor') {
    if (!userInfo.isTutor) {
      // 如果是要访问 tutor 页面，但是不是导师，跳转到首页
      next({ path: '/home' })
    } else {
      // 如果是要访问 tutor 页面，同时是导师，跳转到 tutor 页面
      loginStore.currentRole = 'tutor'
      next()
    }
  } else {
    // 如果是要访问非 tutor 页面，跳转到非 tutor 页面
    loginStore.currentRole = 'customer'
    next()
  }
})

app.mount('#app')
