// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router'
import VueClipboards from 'vue-clipboard2'
import '../../app/public/js/view-mode'
Vue.config.productionTip = false
router.beforeEach((to, from, next) => {
  if (to.matched.some(res => res.meta.requireAuth)) { // 验证是否需要登陆
        if (localStorage.getItem('tlmall_token')) { // 查询本地存储信息是否已经登陆
          next();
        } else {
          next({
            path: '/login', // 未登录则跳转至login页面
            });
        }
  } else {
    next();
  }
});
router.beforeEach((to, from, next) => {
  /* 路由发生变化修改页面title */
  if (to.meta.title) {
    document.title = to.meta.title;
  }
  next();
})
Vue.use(VueClipboards);
/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>'
})

