import Vue from 'vue'
import App from '@/App.vue'
import Router from 'vue-router'
import 'element-ui/lib/theme-chalk/index.css'
import ElementUI from 'element-ui'
import router from '@/router';
import axios from 'axios';
import '@/mock/mock.js'

Vue.prototype.$axios = axios;
Vue.config.productionTip = false
Vue.use(ElementUI)
Vue.use(Router)

new Vue({
  router,
  render: h => h(App),
}).$mount('#app')
