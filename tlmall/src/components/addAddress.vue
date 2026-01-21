<template>
    <div class="content" v-cloak>
      <div v-for="(item,index) in add" :key="index" class="address">
        <p>
          {{item.name}}&nbsp;&nbsp; {{item.phone}}
          <i
            @click="handleEditAddress(item.id)"
            class="edit"
          >修改</i>
          <i @click="handleDelectAddress(item.id)" class="delete">删除</i>
          <span v-if="item.is_default == 1">默认</span>
        </p>
        <span class="address_span">{{item.code_address}}{{item.user_address}}</span>
      </div>
      <p v-if="address_add_alert" class="p-alert" style="margin-top:2rem">您还没有地址，请新建地址</p>
      <button @click="handleAddAddress" class="btn">新建收货地址</button>
    </div>
</template>
<script>
import api from "../api/config";
export default {
  data() {
    return {
      add: [],
      address_add_alert: false,
    };
  },
  created() {
    this.getUserAddr();
  },
  methods: {
      //获取收货地址
    getUserAddr() {
      api
        .post("/api/v2/receiving_info/getReceivingInfoList", {
          token: localStorage.getItem("tlmall_token")
        })
        .then(res => {
          this.add = res.data.data;
        });
    },
    // 编辑地址
    handleEditAddress(_receiving_info_id) {
      this.$router.push(
        "/address/edit?id=" + _receiving_info_id
      );
    //   window.location.reload();
    },
    // 删除地址
    handleDelectAddress(_receiving_info_id) {
      if (window.confirm("确定要删除吗？")) {
        api
          .post("/api/v2/receiving_info/deleteReceivingInfo", {
            token: localStorage.getItem("tlmall_token"),
            receiving_info_id: _receiving_info_id
          })
          .then(res => {
            if (res.data.res_code == 1) {
              alert("删除成功");
              window.location.reload();
            } else {
              alert("删除失败！请重新尝试！");
            }
          })
          .catch(err => {
           console.log(err)
          });
      }
    },
    // 新建收货地址
    handleAddAddress() {
      this.$router.push(
        "/address/edit"
      )
    },
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/address.css");
</style>
