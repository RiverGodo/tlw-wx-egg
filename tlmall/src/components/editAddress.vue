<template>
  <div id="app">
    <div v-if="false" style="font-size:0.3rem;" id="show">您的浏览器版本太低请升级浏览器或者使用Chrome浏览器</div>
    <div class="content" v-cloak>
      <div>
        <div class="name">
          <label for="name">收货人：</label>
          <input
            type="text"
            id="name"
            :style="{width:list_border_style}"
            v-model="address_info.name"
          >
        </div>
        <div class="lx_way">
          <label for="lx_way">联系方式：</label>
          <input
            type="text"
            id="lx_way"
            :style="{width:list_border_style}"
            v-model="address_info.phone"
          >
        </div>
        <div class="area" @click="handleChooseArea">
          <p>
            所在地区：{{address_info.code_address}}
            <img src="../assets/right.png" alt>
          </p>
          <span :style="{width:list_border_style}"></span>
        </div>
        <div
          class="mode"
          v-if="area_mode"
          @click.self="handleModeFalse"
          :style="{left:mode_left,right:mode_right}"
        >
          <div class="choose_area">
            <h3>
              选择地区
              <button @click="handleModeFalse" style="font-size:0.3rem">取消</button>
            </h3>
            <div class="line"></div>
            <div style="height: 100%;overflow: auto;">
              <ul v-if="is_province">
                <li
                  v-for="(item,index) in XZPList"
                  :key="index"
                  @click="handleChooseXZCity(item.code,item.name)"
                >
                  {{item.name}}
                  <img src="../assets/right.png" alt>
                </li>
              </ul>
              <ul v-if="is_city">
                <li
                  v-for="(item,index) in XZPList"
                  :key="index"
                  @click="handleChooseXZArea(item.code,item.province_code,item.name)"
                >
                  {{item.name}}
                  <img src="../assets/right.png" alt>
                </li>
              </ul>
              <ul v-if="is_area">
                <li
                  v-for="(item,index) in XZPList"
                  :key="index"
                  @click="handleGetAreaName(item.name)"
                >
                  {{item.name}}
                  <img src="../assets/right.png" alt>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="x_addreaa">
          <label for="x_addreaa">详细地址：</label>
          <input
            type="text"
            id="x_addreaa"
            :style="{width:list_border_style}"
            placeholder="街道、楼牌号等"
            v-model="address_info.user_address"
          >
        </div>
        <div class="default">
          <p>设为默认地址</p>
          <span v-if="!address_info.is_default" @click="handleDefault">
            <img src="../assets/down.png" alt>
          </span>
          <span v-if="address_info.is_default" @click="handleDefault">
            <img src="../assets/up.png" alt>
          </span>
        </div>
        <div class="keepcontent" style>
          <div class="keep" @click="handleKeepAddress">保存并使用</div>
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
      address_info: {
        name: "",
        phone: "",
        token: localStorage.getItem("tlmall_token"),
        receiving_info_id: this.$route.query.id,
        province_code: "", //省份代码
        city_code: "", //市代码
        code_address: "", //通过代码地址拼接出来的地址
        user_address: "", //用户添加的详细地址
        address: "",
        is_default: false
      },
      XZPList: [], //省份
      is_province: true, // 是否显示省列表
      is_city: false, // 是否显示市列表
      is_area: false, // 是否显示区列表
      area_mode: false,
      address_add_alert: false,
      list_border_style: "6.8rem",
      mode_left: "0",
      mode_right: "0"
    };
  },
  created() {},
  methods: {
    // 取消选择地区弹框
    handleModeFalse() {
      this.area_mode = false;
      this.address_info.code_address = "";
      this.address_info.province_code = "";
      this.address_info.city_code = "";
      this.address_info.user_address = "";
    },
    handleChooseXZCity(_province_code, _province_name) {
      var vm = this;
      this.is_province = false;
      this.is_city = true;
      this.address_info.province_code = _province_code;
      this.address_info.code_address = _province_name;
      api
        .post("/api/base_info/getXZCityList", {
          province_code: _province_code
        })
        .then(res => {
          vm.XZPList = res.data.msg;
        })
        .catch(err => {
          console.log(err);
        });
    },
    // 省市列表隐藏显示区
    handleChooseXZArea(_city_code, _province_code, _city_name) {
      this.address_info.city_code = _city_code;
      this.is_city = false;
      this.is_province = false;
      this.is_area = true;
      this.address_info.code_address += _city_name;
      var vm = this;
      api
        .post("/api/base_info/getXZAreaList", {
          province_code: _province_code,
          city_code: _city_code
        })
        .then(res => {
          vm.XZPList = res.data.msg;
        })
        .catch(err => {
          console.log(err);
        });
    },
    handleGetAreaName(_area_name) {
      this.address_info.code_address += _area_name;
      this.area_mode = false;
      this.is_city = false;
      this.is_province = false;
      this.is_area = false;
    },
    // 设置默认地址
    handleDefault() {
      this.address_info.is_default = !this.address_info.is_default;
    },
    // 显示选择地区, 选择省级
    handleChooseArea() {
      if (this.choose_area) {
        return;
      }
      this.area_mode = true;
      var vm = this;
      this.choose_area = true;
      this.is_province = this.is_province ? this.is_province : true;
      api
        .post("/api/base_info/getXZProvinceList")
        .then(res => {
          vm.XZPList = res.data.msg;
          this.choose_area = false;
        })
        .catch(err => {
          this.choose_area = false;
          console.log(err);
        });
    },
    //保存并使用
    handleKeepAddress() {
      String.prototype.trim = function() {
        return this.replace(/^\s\s*/, "").replace(/\s\s*$/, "");
      };
      // 添加收货地址
      if (this.is_add) {
        return;
      }
      if (this.address_info.name.trim() == "") {
        alert("收货人不能为空");
        return;
      }
      if (this.address_info.phone.trim() == "") {
        alert("手机号不能为空");
        return;
      }
      var phoneReg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
      if (!phoneReg.test(this.address_info.phone.trim())) {
        alert("请输入正确的手机格式");
        return;
      }
      if (this.address_info.name.trim().length > 6) {
        alert("最多输入6个汉字或英文字母！");
        return;
      }
      if (
        this.address_info.code_address.trim() == "" &&
        this.address_info.user_address.trim() == ""
      ) {
        alert("收货地址不能为空");
        return;
      }
      if (this.address_info.receiving_info_id) {
        api
          .post("/api/v2/receiving_info/updateReceivingInfo", this.address_info)
          .then(res => {
            if (res.data.res_code == 1) {
              alert("编辑成功");
              this.$router.push("/address/add");
            }
          })
          .catch(err => {
            this.is_add = false;
            console.log(err);
          });
      } else {
        api
          .post("/api/v2/receiving_info/addReceivingInfo", this.address_info)
          .then(res => {
            if (res.data.res_code == 1) {
              alert("保存成功");
              this.$router.push("/address/add");
            }
          })
          .then(res => {
            console.log(res);
          })
          .catch(err => {
            this.is_add = false;
            console.log(err);
          });
      }
    }
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/address.css");
.content input:focus {
  outline: none;
}
.content input {
  height: 1.05rem;
}
</style>

