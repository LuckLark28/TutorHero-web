import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import 'normalize.css'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import './assets/main.css'
import '@/service'
import 'element-plus/theme-chalk/el-message.css'

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(router)
app.use(store)

app.mount('#app')
