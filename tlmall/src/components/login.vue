<template>
  <div id="app" style="height:100%">
    <div v-if="false" style="font-size:0.3rem;" id="show">您的浏览器版本太低请升级浏览器或者使用Chrome浏览器</div>
    <div v-cloak class="cloak">
      <div class="content">
        <div class="bgPhone" v-if="!loginInfo.isSend">
          <p>手机号</p>
          <div class="input_phone">
            <span>+86</span>
            <input
              style="font-size: 0.4rem;padding-top: 0.2rem;"
              class="phone"
              id="phone"
              v-model="loginInfo.phone"
              placeholder="请输入手机号码"
              @keyup="handleKeyDown"
              autofocus="autofocus"
            >
          </div>
          <button @click="handleSend" class="sendBtn" ref="btnSend">{{smsText}}</button>
        </div>
        <div class="bgCode" v-if="loginInfo.isSend">
          <!-- <div class="bgCode"> -->
          <p>请输入验证码</p>
          <p class="bgCodeText">
            已发送至手机{{loginInfo.phone}}
            <span @click="handleSend">重新发送（{{smsText}}）</span>
          </p>
          <input
            unselectable="on"
            style="height:1rem;"
            type="tel"
            id="smsCode"
            v-model="loginInfo.sms"
            maxlength="6"
            @keyup="handleGetSms"
            autofocus="autofocus"
          >
          <div class="virify_code">
            <ul class="dvCode">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
            </ul>
          </div>

          <button @click="handleEnter" class="loginEnterBtn" ref="loginBtn">登录</button>
        </div>
        <div class="codeMode" v-if="loginInfo.mode">
          <p>验证码已发送 请注意查收</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from "axios";
import api from "../api/config";
export default {
  data() {
    return {
      smsText: "发送",
      loginInfo: {
        phone: "",
        sms: "",
        smsNum: "",
        isSend: false,
        mode: false
      },
      smsSending: false
    };
  },
  methods: {
    handleKeyDown() {
      if (this.loginInfo.phone.length == 0) {
        this.$refs.btnSend.style.opacity = 0.5;
      } else {
        this.$refs.btnSend.style.opacity = 1;
      }
    },
    handleSend: function() {
      // 发送验证码接口
      this.send(this);
      this.$refs.btnSend.disabled = false;
      this.$refs.btnSend.style.opacity = 0.5;
    },
    handleEnter: function() {
      var vm = this;
      if (vm.enter) {
        return;
      }
      if (vm.loginInfo.phone == "") {
        alert("请填写手机号！");
        return;
      }
      if (!/^[1][3,4,5,6,7,8,9][0-9]{9}$/.test(vm.loginInfo.phone)) {
        alert("请输入正确的手机号码！");
        return false;
      }
      if (vm.loginInfo.sms == "") {
        alert("请填写验证码！");
        return;
      }
      this.$refs.loginBtn.disabled = true;
      this.$refs.loginBtn.style.opacity = 0.5;
      vm.enter = true;
      api
        .post("/api/v2/user/login", {
          phone: vm.loginInfo.phone,
          sms_code: vm.loginInfo.sms,
          code: "",
          origin: localStorage.getItem("is_pc")
        })
        .then(function(res) {
          if (res.data.res_code == 1) {
            api
              .post(window.location.origin+"tlmall/storeToken", {
                token: res.data.data.token
              })
              .then(function(_res_login) {
                if (_res_login.data.res_code == 1) {
                  localStorage.setItem("tlmall_token", res.data.data.token);
                  window.history.go(-1);
                } else {
                  console.log("error");
                }
              });
          } else {
            alert("短信验证码错误");
            vm.loginInfo.sms = "";
            var liObj = document.querySelectorAll(".dvCode>li");
            for (var i = 0; i < liObj.length; i++) {
              liObj[i].innerHTML = "";
            }
            this.$refs.loginBtn.disabled = false;
            this.$refs.loginBtn.style.opacity = 0.5;
            vm.enter = false;
            console.log(err);
          }
        })
        .catch(function(err) {
          alert("登录超时，请刷新页面重试！");
          console.log(err);
          vm.enter = false;
        });
    },
    getNum() {
      // 输入
      for (var i = 0; i < this.loginInfo.sms.length; i++) {
        this.loginInfo.smsArr[i].value = this.loginInfo.sms.charAt(i);
      }
    },
    handleGetSms() {
      var liObj = document.querySelectorAll(".dvCode>li");
      for (var i = 0; i < liObj.length; i++) {
        liObj[i].innerHTML = this.loginInfo.sms.charAt(i);
      }
      if (this.loginInfo.sms.length < 6) {
        this.$refs.loginBtn.style.opacity = 0.5;
        this.$refs.loginBtn.disabled = true;
      } else {
        this.$refs.loginBtn.style.opacity = 1;
        this.$refs.loginBtn.disabled = false;
      }
    },
    send(vm) {
      if (!/^[1][3,4,5,6,7,8,9][0-9]{9}$/.test(vm.loginInfo.phone)) {
        alert("请输入正确的手机号码！");
        return false;
      }
      if (vm.smsSending) {
        return;
      }
      var i = 60;
      vm.smsSending = true;
      var smsText = "60s";
      var timeId = setInterval(function() {
        i--;
        vm.smsText = i + "s";
        if (i == 0) {
          clearInterval(timeId);
          vm.smsText = "发送验证码";
          vm.smsSending = false;
        }
      }, 1000);
      api
        .post("/api/v2/user/sendSmsCode", {
          phone: vm.loginInfo.phone
        })
        .then(function(res) {
          if (res.data.res_code == 1) {
            vm.loginInfo.mode = true;
            setTimeout(function() {
              vm.loginInfo.isSend = true;
              vm.loginInfo.mode = false;
            }, 1000);
          }
          if (res.data.res_code != 1) {
            alert("发送失败，请稍后重试！");
            this.$refs.btnSend.disabled = false;
            console.log(err);
            clearInterval(timeId);
            vm.smsText = "发送验证码";
            vm.smsSending = false;
          }
        })
        .catch(function(error) {
          console.log(err);
          vm.smsSending = false;
        });
    }
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/signup.css");
.bgPhone span {
  top: 0.75rem;
}
</style>

