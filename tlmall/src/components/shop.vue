<template>
  <div class="hello">
    <div id="app" style="height:100%">
      <div v-if="false" style="font-size:0.3rem;" id="show">您的浏览器版本太低请升级浏览器或者使用Chrome浏览器</div>
      <div v-cloak class="cloak">
        <div class="pay">
          <div class="top">
            <img :src="exam_detail.title_img" alt>
            <p class="yd">{{exam_detail.title}}</p>
            <p class="desc">{{exam_detail.exam_detail}}</p>
            <p class="price">
              <span>¥{{exam_detail.price}}</span>
              <span class="price" v-if="show_price">价格：</span>
              <span class="old_price" v-if="show_price">¥{{exam_detail.single_original_price}}</span>
            </p>
          </div>
          <div v-if="show_project">
            <div class="infomation">
              <p @click="handleChooseArt()" style="border-top: 0.02rem solid #EBEBEB;">
                科目
                <span class="project_item">{{basic_info.exam_option.subject}}</span>
                <img src="../assets/right.png" alt>
              </p>
            </div>
          </div>
          <div>
            <div class="goods_detail">
              <span class="detail_icon"></span>
              <span class="detail_title">商品详情</span>
            </div>

            <div class="detail_content">
              <span class="detail_contentTitle" v-if="show_detail">该商品暂时没有详情</span>
              <div v-html="exam_detail.detail" v-if="exam_detail.detail !=''" class="ql_editor"></div>
            </div>
          </div>
          <div class="empty"></div>
          <!-- <% if(jd_show){%> -->
          <div class="jd_cash" @click="jd_cash">
            <img src="../assets/jd.png">
            <span>京东兑换码</span>
          </div>
          <footer class="pcStyle" v-if="show_bottom" style="display: flex;">
            <button @click="contactCus" class="customer">联系客服</button>
            <!-- todo:done 有token才显示查看订单，注意有和没有时候的样式-->
            <button
              style="border-left: 0.02rem solid #ccc;"
              @click="goOrderList"
              class="customer"
            >查看订单</button>
            <button @click="handleSubmit">立即购买</button>
          </footer>
          <div>
            <div
              class="select_project"
              v-show="show_shadow"
              :style="{left:select_project_left,right:select_project_right}"
            >
              <div class="project_title">选择科目</div>
              <div class="project_list" id="project_list" ref="project_list">
                <span
                  class="pro_span"
                  v-for="(item,index) in subject_detail"
                  :key="index"
                  :style="{marginLeft:pc_marginLeft}"
                  @click="selectSubject(index,item.subject_name,item.subject_id)"
                >{{item.subject_name}}</span>
              </div>
              <div class="project_buy" @click="handleSubSubmit">立即购买</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="pop_window" v-if="show_shadow" @click="handleCancel()"></div>
  </div>
</template>

<script>
import api from "../api/config";
export default {
  name: "HelloWorld",
  data() {
    return {
      exam_detail: {
        price: "",
        title: "",
        subject_id_arr: [],
        title_img: "",
        exam_detail: "",
        single_original_price: "",
        detail: ""
      },
      basic_info: {
        exam_id: this.$route.query.exam_id,
        sale_id: this.$route.query.sale_id,
        exam_option: {
          name: "",
          subject: "选择科目"
        }
      },
      but_clicked: "",
      subject_name: "",
      subject_id: "",
      have_subject: 0,
      subject_detail: [],
      detail_arr: {},
      show_price: true,
      show_detail: true,
      show_project: false,
      show_bottom: true,
      show_shadow: false,
      show_order: false,
      token: localStorage.getItem("tlmall_token"),
      cached: true, //控制第一次的数据缓存
      select_project_left: "0",
      select_project_right: "0",
      pc_marginLeft: "0.3rem"
    };
  },
  methods: {
    //京东兑换
    jd_cash: function() {
      this.$router.push(
        "/jd_cash/msg?exam_id=" +
          this.basic_info.exam_id +
          "&o=list&sale_id=" +
          this.basic_info.sale_id
      );
    },
    //立即购买
    handleSubmit: function() {
      this.$router.push({
        path:
          "/buy/signup?exam_id=" +
          this.basic_info.exam_id +
          "&o=list&sale_id=" +
          this.basic_info.sale_id
      });
    },
    //有科目的立即购买
    handleSubSubmit: function() {
      if (this.subject_name == "") {
        alert("请选择科目");
      } else {
        // var url = "/tlmall/signup";
        this.$router.push({
          path:
            "/buy/signup?exam_id=" +
            this.basic_info.exam_id +
            "&o=list&sale_id=" +
            this.basic_info.sale_id +
            "&subject_id=" +
            this.subject_id
        });
      }
    },
    //选择具体科目
    selectSubject: function(_index, _name, _subId) {
      this.subject_name = _name;
      this.basic_info.exam_option.subject = _name;
      this.subject_id = _subId;
      this.but_clicked = _index;
      this.getExamDetail(_name);
      var projectLen = this.$refs.project_list.children.length;
      for (var i = 0; i < projectLen; i++) {
        this.$refs.project_list.children[i].className = "pro_span";
      }
      this.$refs.project_list.children[_index].className = "pro_span2";
    },
    //弹出选择科目
    handleChooseArt() {
      if (this.but_clicked) {
        //显示已经被点击过学科样式
        this.$refs.project_list.children[this.but_clicked].className =
          "pro_span2";
      }
      this.show_shadow = true;
    },
    //取消弹出选择科目
    handleCancel() {
      this.show_shadow = false;
      // this.show_bottom = true;
    },
    //获取商品详情
    getExamDetail(_name) {
      var vm = this;
      vm.show_detail = true;
      //防止重复访问getExamDetailBeforeBuy方法
      if (vm.detail_arr[_name] != undefined && vm.detail_arr[_name]) {
        vm.show_detail = false;
        vm.exam_detail.detail = vm.detail_arr[_name];
        return false;
      }
      api
        .post("/api/v2/exam/getExamDetailBeforeBuy", {
          exam_id: vm.basic_info.exam_id, //
          sale_id: vm.basic_info.sale_id, //
          exam_count: "1",
          subject_id: vm.subject_id
        })
        .then(res => {
          if (res.data.res_code == 1) {
            var res_data = res.data.data;
            if (vm.cached) {
              //静态数据，只加载一次
              vm.subject_detail = res_data.subject_id_arr;
              vm.exam_detail.title = res_data.exam_name;
              vm.exam_detail.exam_detail = res_data.description;
              vm.exam_detail.title_img =
                res_data.img_url == "" ? "../assets/tl.jpg" : res_data.img_url;
              if (res_data.subject_id_arr.length > 0) {
                vm.show_project = true;
                vm.have_subject = 1;
              }
              vm.show_price =
                res_data.price == res_data.single_original_price ? false : true;
              vm.exam_detail.price = res_data.price;
              vm.exam_detail.single_original_price =
                res_data.single_original_price;
            }
            if (res_data.detail) {
              vm.show_detail = false;
              vm.detail_arr[_name] = res_data.detail;
              vm.exam_detail.detail = res_data.detail;
            }
          }
        })
        .catch(err => {
          console.log(err)
        });
    },
    //联系客服
    contactCus: function() {
      location.href = "https://jq.qq.com/?_wv=1027&k=5zhGAtb";
    },
    //查看订单
    goOrderList: function() {
      this.$router.push("/order_list");
    }
  },
  mounted() {
    this.getExamDetail();
  }
};
</script>
<style>
</style>
<style scoped>
@import "../../../app/public/css/total/goods_detail.css";
@import "../../../app/public/css/ql_editor.css";
</style>
