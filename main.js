import App from './App'
import axios from 'axios'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif
// #ifdef VUE3

// 引入mini-ui插件 全部组件
import Vue from 'vue';
import Mint from 'mint-ui';
Vue.use(Mint);
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif