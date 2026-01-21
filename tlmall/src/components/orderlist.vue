<template>
  <div class="pcStyle">
    <div class="content">
      <div class="person">
        <div class="per_left">
          <img src="../assets/9_02.png">
          <p>{{user.nickname}}</p>
          <span>{{user.phone}}</span>
        </div>
        <span @click="orderAddress()">
          <div class="address">收货地址</div>
        </span>
      </div>
      <div class="per_right">
        <p class="money">
          助学金
          <span @click="handleGetShareMoney()">{{money.total_money}}</span>
        </p>
        <p class="invitation" style="margin-top:0.6rem">
          成功邀请
          <span>{{money.total_count}}</span> 位好友
        </p>
      </div>
      <div class="my_order">我的订单</div>
      <div
        v-for="(item,index) in list"
        :key="index"
        class="order_detail"
        @click="orderinto(item.order_id)"
      >
        <div class="order_list" style="padding-bottom: 0.2rem;">
          <p class="title" style="font-size:0.3rem">{{item.exam_name}}</p>
          <p class="order_info">
            <span>数量:{{item.exam_count}}</span>&nbsp;&nbsp;
            <span style="color:#000">价格:￥{{item.order_price}}</span>
            <!-- <span> {{item.name}}</span>&nbsp;&nbsp;<span>{{item.subject}}</span></p> -->
          </p>
          <img src="../assets/right.png" alt>
          <span v-if="item==0" class="fail_pay">未支付</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import api from "../api/config";
export default {
  data() {
    return {
      list: [],
      user: [],
      money: []
    };
  },
  created() {
    this.getUserInfo();
  },
  methods: {
    orderAddress() {
      this.$router.push({
        path: "/address"
      });
    },
    handleGetShareMoney() {
      api
        .post("/api/v2/user/getAllInComeLog", {
          token: localStorage.getItem("tlmall_token")
        })
        .then(res => {
          if (res.data.res_code == 1) {
            if (res.data.data.length == 0) {
              return;
            }
          } else if (res.data.res_code <= -900) {
            localStorage.removeItem("tlmall_token");
            this.$router.push("/login");
          }
        })
        .catch(err => {
          console.log(err);
        });
    },
    orderinto(id) {
      this.$router.push("/order_list/order_detail?id=" + id);
    },
    getUserInfo() {
      api
        .post("api/v2/user/getUserInfo", {
          token: localStorage.getItem("tlmall_token")
        })
        .then(res => {
          let vm = this;
          vm.list = res.data.data.order_info;
          vm.money = res.data.data.share_money_info;
          vm.user = res.data.data.user_info;
        });
    }
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/order_list.css");
.per_right {
  height: 1.5rem;
}
.money {
  margin-top: 0.3rem;
}
</style>

