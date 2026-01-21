import Vue from 'vue'
import VueRouter from 'vue-router'
Vue.use(VueRouter)

import HelloWorld from '@/components/HelloWorld'
import SHOP from '@/components/shop'
import SIGNUP from '@/components/signup'
import ORDERLIST from '@/components/orderlist'
import ADDRESS from '@/components/address'
import ADDADDRESS from '@/components/addAddress'
import EDITADDRESS from '@/components/editAddress'
import LOGIN from '@/components/login'
import ORDERDETAIL from '@/components/orderdetail'
import DOWNLOADS from '@/components/downloads'
import JDCASH from '@/components/jdcash'

export default new VueRouter({
  routes: [
    //vue页面测试时，可作为主页
    {
      path: "/index",
      component: HelloWorld,
    },
    //重定向页面到order_list
    {
      path: "*",
      redirect: "/order_list",
      meta: {
        title: '我的订单'
      }
    },
    //购买页面
    {
      path: "/buy/:signup",
      meta: {
        requireAuth: true, // 配置此条，进入页面前判断是否需要登陆
        title: '订单支付'
      },
      component: SIGNUP
    },
    //商品页面
    {
      path: '/shop/:detail?',
      component: SHOP,
      meta: {
        title: '商品详情'
      }
    },
    //查看订单
    {
      path: '/order_list',
      meta: {
        requireAuth: true, // 配置此条，进入页面前判断是否需要登陆
        title: '我的订单'
      },
      component: ORDERLIST,
    },
    //订单详情
    {
      path: '/order_list/:order_detail?',
      meta: {
        title: '订单详情'
      },
      component: ORDERDETAIL
    },
    //修改地址
    {
      path: '/address',
      component: ADDRESS,
      meta: {
        title: '我的地址'
      },
      children: [
        {
          path: "",
          redirect: "add"
        },
        {
          path: "edit:id?",
          component: EDITADDRESS
        },
        {
          path: "add",
          component: ADDADDRESS
        },
      ],

    },
    //登录
    {
      path: '/login',
      meta: {
        title: '登录'
      },
      component: LOGIN
    },
    //下载页面
    {
      path: '/downloads/:add?',
      meta: {
        title: '下载'
      },
      component: DOWNLOADS
    },
    //京东兑换码
    {
      path: '/jd_cash/:msg?',
      meta: {
        title: '京东兑换码'
      },
      component: JDCASH
    }
  ]
})