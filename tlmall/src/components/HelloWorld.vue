<template>
  <div class="hello">
    <p>新品预售</p>
    <div class="box">
      <div class="box-left">
        <img
          src="https://sfile.tledu100.com/tl-xg-exam/prod_img/ce27a750bbda11e89c19ede9f5100b67.jpg"
          alt
        >
      </div>
      <div class="box-right">
        <p @click="luyou">购买</p>
        <p @click="buy">买买买</p>
        <p @click="list">我的订单</p>
        <p @click="login">登录</p>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "HelloWorld",
  data() {
    return {
      exam_id: 56,
      sale_id: 0
    };
  },
  methods: {
    luyou(id) {
      //   直接调用$router.push 实现携带参数的跳转
      this.$router.push({
        path:
          "/shop/detail?exam_id=" +
          this.exam_id +
          "&o=list&sale_id=" +
          this.sale_id
      });
    },
    buy() {
      this.$router.push({
        path:
          "/buy/signup?exam_id=" +
          this.exam_id +
          "&o=list&sale_id=" +
          this.sale_id
      });
    },
    list() {
      this.$router.push({
        path: "/order_list"
      });
    },
    login() {
      this.$router.push({
        path: "/login"
      });
    }
  },
  componed() {}
};
</script>

<style scoped>
.box {
  width: 100%;
}
.box-left {
  float: left;
  width: 60%;
}
.box-left img {
  width: 100%;
}
.box-right {
  float: right;
  width: 40%;
  text-align: center;
}
</style>
