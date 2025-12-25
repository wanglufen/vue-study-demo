//负责引入根组件，挂载在index.html上
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia' // 新增
import router from './router' // 引入路由配置

const app = createApp(App)
const pinia = createPinia() // 创建 Pinia 实例
app.use(pinia)
app.use(router)
app.mount('#app')
