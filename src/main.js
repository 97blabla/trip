import { createApp } from 'vue'
import App from './App.vue'
//引入normalize.css文件
import "normalize.css"
//下面是自己编写的css文件
import "./assets/css/index.css"
import pinia from './stores'
import router from './router'

createApp(App).use(router).use(pinia).mount('#app')
