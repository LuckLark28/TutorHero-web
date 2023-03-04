import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import 'normalize.css'

import { globalRegister } from './global'
import './assets/main.css'
import '@/service'

const app = createApp(App)

globalRegister(app)
app.use(router)
app.use(store)

app.mount('#app')
