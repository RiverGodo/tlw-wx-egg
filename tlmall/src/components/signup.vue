<template>
  <div class="PCstyle">
    <div id="app" style="height:100%">
      <div v-if="false" style="font-size:0.3rem;" id="show">您的浏览器版本太低请升级浏览器或者使用Chrome浏览器</div>
      <div v-cloak class="cloak">
        <div class="pay">
          <div class="top">
            <img :src="res_data.img_url" alt>
            <p class="yd">{{res_data.exam_name}}</p>
            <p class="price">
              价格：
              <span>￥{{res_data.single_price}}</span>
            </p>
            <p
              v-if="exam_json.showprice"
              class="price original_price"
            >原价：¥{{res_data.single_original_price}}</p>
          </div>
          <p class="desc">{{res_data.exam_detail}}</p>
          <div class="number" v-if="(!jd_cash && res_data.exam_id)">
            <span>购买数量</span>
            <div class="num">
              <span
                class="num_reduce"
                ref="numReduce"
                style="top:0.04rem;font-size:0.5rem"
                @click="handleNumReduce"
              >-</span>
              <span class="num_change">{{signUpInfo.exam_count}}</span>
              <span class="num_add" @click="handleNumAdd">+</span>
            </div>
          </div>
          <!--个人信息 -->
          <div v-if="exam_json.showUserInfo" class="no_book">
            <p class="line">填写个人信息：</p>
            <div class="infor">
              <div>
                <label for="name">姓名：</label>
                <input
                  type="text"
                  v-model="signUpInfo.user_info.real_name"
                  name="real_name"
                  placeholder="请输入姓名"
                >
              </div>
              <div>
                <label for="qq">Q&nbsp;Q：</label>
                <input type="tel" v-model="signUpInfo.user_info.qq" name="qq" placeholder="请输入QQ号">
              </div>
              <div>
                <label for="email">邮箱：</label>
                <input
                  type="text"
                  v-model="signUpInfo.user_info.email"
                  name="email"
                  placeholder="请输入邮箱"
                >
              </div>
              <div>
                <label for="phone">手机：</label>
                <input
                  type="tel"
                  v-model="signUpInfo.user_info.phone"
                  name="phone"
                  placeholder="请输入手机号"
                >
              </div>
              <div>
                <label for="wx_nickname">微信昵称：</label>
                <input
                  type="tel"
                  v-model="signUpInfo.user_info.wx_nickname"
                  name="wx_nickname"
                  placeholder="请输入微信昵称"
                >
              </div>
            </div>
          </div>
          <div v-if="exam_json.showaddress" class="infomation">
            <div class="line line_address">添加收货地址</div>
            <div @click="handleAddAddress">
              <p>
                添加收货地址
                <img src="../assets/right.png" alt>
              </p>
              <div class="address">
                <p>{{signUpInfo.user_addrInfo.real_name}}&nbsp;{{signUpInfo.user_addrInfo.phone}}</p>
                <span>{{signUpInfo.user_info.address}}</span>
                <img src="../assets/right.png" alt>
              </div>
            </div>
          </div>
          <!-- 选择学科 -->
          <div v-if="exam_json.showSubject" class="infomation">
            <div class="line">学科</div>
            <p style="border-top: 0.02rem solid #EBEBEB;">学科：{{}}</p>
          </div>
          <!-- 试卷类型 -->
          <div v-if="exam_json.show_exam_type" class="infomation">
            <div class="line line_address">选择试卷类型</div>
            <div>
              <p @click="selectVersion('version')">
                版本：
                <span>{{signUpInfo.user_info.select_version}}</span>
                <img src="../assets/right.png" alt>
              </p>
            </div>
            <div @click="selectVersion(show_qs_save)">
              <p>
                学科：
                <span
                  v-for="(item,index) in select_project"
                  :key="index"
                  style="margin-right:0.2rem"
                >{{item}}</span>
                <img src="../assets/right.png" alt>
              </p>
            </div>
          </div>
          <!-- 选择地区 -->
          <div v-if="exam_json.show_area" class="infomation">
            <div class="line line_address">请选择你的所在地区</div>
            <div>
              <p @click="handleChooseRegion()">
                选择:
                <span
                  v-for="(item,index) in signUpInfo.user_info.select_region"
                  :key="index"
                  style="margin-left:0.2rem"
                >{{item}}</span>
                <img src="../assets/right.png" alt>
              </p>
            </div>
          </div>
          <!-- 选择省份 -->
          <div class="mode_region" v-if="show_region" @click.self.prevent="handleModeFalse">
            <div class="choose_area">
              <h3>
                选择省份/地区
                <button @click="handleModeFalse">×</button>
              </h3>
              <h5 v-if="!show_selected">热门城市</h5>
              <div v-if="!show_selected" class="line_hot_city">
                <div class="selected_hot_city">
                  <div
                    v-for="(item,index) in hot_ciry"
                    :key="index"
                    @click="handleChooseHot(item.code,item.name,item.pro_code,item.pro_name)"
                  >{{item.name}}</div>
                </div>
              </div>
              <h5 v-if="show_selected">已选择</h5>
              <div v-if="show_selected" class="line">
                <div class="selected_region">
                  <div
                    v-for="(item,index) in region_arr"
                    :key="index"
                    :class="{unselected:regionStyle[index]}"
                    @click="selectedRegion(index)"
                  >{{item}}</div>
                </div>
              </div>
              <h5>选择城市</h5>
              <div style="height: 100%;overflow: auto;">
                <ul v-if="show_province">
                  <li
                    v-for="(item,index) in province_list"
                    :key="index"
                    @click="handleChooseXZCity(item.code,item.name)"
                  >
                    {{item.name}}
                    <img src="../assets/right.png" alt>
                  </li>
                </ul>
                <ul v-if="show_city">
                  <li
                    v-for="(item,index) in city_list"
                    :key="index"
                    @click="handleChooseXZArea(item.code,item.province_code,item.name)"
                  >
                    {{item.name}}
                    <img src="../assets/right.png" alt>
                  </li>
                </ul>
                <ul v-if="show_area">
                  <li
                    v-for="(item,index) in area_list"
                    :key="index"
                    @click="handleGetAreaName(item.name,item.code)"
                  >
                    {{item.name}}
                    <img src="../assets/right.png" alt>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <!-- 联考类型 -->
          <div class="infomation" v-if="show_area_special">
            <div class="line line_address">请选择联考类型</div>
            <div>
              <p class="input_radio">
                选择:
                <label class="radio_label" @click="signUpInfo.user_info.user_select='1'">
                  <input
                    class="radio_radio"
                    type="radio"
                    @click="signUpInfo.user_info.GCT_type='线上联考';"
                    name="demo-radio"
                  >
                  <span class="radio_radioInput"></span>线上联考
                </label>
                <label class="radio_label" @click="signUpInfo.user_info.user_select='2'">
                  <input
                    class="radio_radio"
                    type="radio"
                    @click="signUpInfo.user_info.GCT_type='线下联考'"
                    name="demo-radio"
                  >
                  <span class="radio_radioInput"></span>线下联考
                </label>
              </p>
            </div>
          </div>
          <div class="payMode">
            <div class="line">选择支付方式：</div>
            <div>
              <p>
                <span class="left">{{pay_mode.pay}}</span>
                <span class="right">{{pay_mode.yh_money}}</span>
              </p>
            </div>
            <span v-if="(pt == 'wechat')" class="span wx">
              <span>支付方式：</span>
              <img src="../assets/6_02.png" alt> 微信支付
            </span>
            <span v-if="(pt == 'wap')" class="span">
              <span>支付方式：</span>
              <img src="../assets/6_03.png" alt> 支付宝支付
            </span>
            <span v-if="(pt == 'qq')" class="span">
              <span>支付方式：</span>
              <img src="../assets/6_04.png" alt> QQ支付
            </span>
          </div>
          <div v-if="!jd_cash">
            <div class="line">支付信息</div>
            <div class="pay_info">
              <p>
                <span class="goods_title">商品价格</span>
                <span
                  class="goods_price"
                >￥{{res_data.single_original_price}} x {{signUpInfo.exam_count}}=￥{{(res_data.single_original_price*signUpInfo.exam_count).toFixed(2)}}</span>
              </p>
              <p>
                <span class="goods_title">折扣优惠</span>
                <span
                  class="goods_price"
                >-￥{{((res_data.single_original_price-res_data.single_price)*signUpInfo.exam_count).toFixed(2)}}</span>
              </p>
              <p>
                <span class="goods_title">运费</span>
                <span class="goods_price">+￥0</span>
              </p>
              <p>
                <span class="goods_title">优惠</span>
                <span class="goods_price">-￥{{pay_mode.yh_money}}</span>
              </p>
              <p class="payInfo_line"></p>
              <p class="goods_price">
                需支付：
                <span>￥{{(res_data.single_price*signUpInfo.exam_count-pay_mode.yh_money).toFixed(2)}}</span>
              </p>
              <p class="lxkf">支付中如果遇到任何问题请添加秦老师微信：tianli-xiaoqiao</p>
            </div>
          </div>
          <div class="empty"></div>
          <footer v-if="pay" class="pcStyle">
            <div class="footerBorder">
              <div v-if="!jd_cash">
                <button
                  class="replace df_url_btn"
                  @click="handleReplace"
                  id="id_copy"
                  data-clipboard-action="copy"
                  v-if="show_payment"
                  data-clipboard-target="#df_url"
                >代付款</button>
                <button @click="handleSubmit" :style="{float:pay_style,marginRight:pay_right}">立即支付</button>
              </div>
              <button
                v-else
                @click="handleCash"
                :style="{float:this.pay_style,marginRight:this.pay_right}"
              >立即兑换</button>
            </div>
          </footer>
          <div class="pop_window" v-if="show_shadow" @click="handleCancel"></div>
          <div>
            <div
              class="select_project"
              v-show="show_shadow"
              :style="{left:select_project_left,right:select_project_right}"
            >
              <div class="project_title">{{project_title}}</div>
              <div
                class="project_list"
                id="project_list"
                style="text-overflow:ellipsis;z-index:290"
                v-show="show_version"
              >
                <span
                  class="pro_span"
                  v-for="(item,index) in subject_vesion"
                  :key="index"
                  :style="{marginLeft:pc_marginLeft}"
                  @click="selectProject(index,item,$event,subject_vesion,'version')"
                >{{item}}</span>
              </div>
              <div
                class="project_list"
                style="text-overflow:ellipsis;z-index:200"
                id="project_list"
                v-show=" show_qs =='qxs'"
              >
                <span class="pro_span" :style="{marginLeft:pc_marginLeft}">
                  英语
                  <img src="../assets/choose.png">
                </span>
                <span
                  class="pro_span"
                  v-for="(item,index) in subject_detail"
                  :key="index"
                  :style="{marginLeft:pc_marginLeft}"
                  @click="selectSubject(index,item,$event)"
                >{{item}}</span>
                <div class="project_buy" @click="handleSave('qxs')">保存</div>
              </div>
              <div class="project_list" id="project_list" v-show="show_qs =='wl'">
                <span
                  class="pro_span"
                  v-for="(item,index) in project_detail"
                  :key="index"
                  :style="{marginLeft:pc_marginLeft}"
                  @click="selectProject(index,item,$event,project_detail)"
                >{{item}}</span>
                <span></span>
                <span class="typeCity" v-show="show_paper_one">适用地区：河北、河南、山西、山东、江西、福建、广东、湖南、湖北、安徽</span>
                <span
                  class="typeCity"
                  v-show="show_paper_two"
                >适用地区：黑龙江、吉林、辽宁、内蒙古、宁夏、青海、陕西、甘肃、重庆、新疆、四川、广西、贵州、云南、西藏</span>
                <div class="project_buy" @click="handleSave('wl')">保存</div>
              </div>
            </div>
          </div>
        </div>
        <div class="mode" v-if="mode">
          <div class="pay_success" v-if="pay_success">
            <img src="../assets/ygsuccess02.jpg" alt>
            <div v-if="!jd_cash">
              <p>支付成功</p>
              <span>￥{{res_data.price}}</span>
            </div>
            <p v-else>兑换成功</p>
          </div>
          <div class="pay_fail" v-if="pay_fail">
            <img src="../assets/fails.png" alt>
            <div v-if="!jd_cash">
              <p>支付失败，请重试</p>
              <button style="border-right: 0.02rem solid #EEE;" @click="handleFail">取消</button>
              <button @click="handleSubmit">重试</button>
            </div>
            <div v-else>
              <p>兑换失败，请重试</p>
              <button style="border-right: 0.02rem solid #EEE;" @click="handleFail">取消</button>
              <button @click="handleCash">重试</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import api from "../api/config";
import submit from "../api/pay";
export default {
  data() {
    return {
      jd_cash: false,
      exam_id: this.$route.query.exam_id,
      pt: "",
      sale_od: 1,
      token: localStorage.getItem("tlmall_token"),
      title_img: "../assets/tl.jpg",
      res_data: "",
      pay_mode: {
        pay: "购买优惠:",
        yh_money: ""
      },
      add: [],
      show_region: "",
      signUpInfo: {
        user_info: {
          real_name: "",
          qq: "",
          email: "",
          phone: "",
          address: "",
          select_version: "请选择版本",
          select_region: ["省份/地区"],
          subject_arr: ["英语"],
          project: ["请选择学科"],
          user_select: "1",
          wx_nickname: "",
          GCT_type: ""
        },
        user_addrInfo: {
          real_name: "",
          phone: ""
        },
        exam_option: {
          subject_name: ""
        },
        xg_code: "",
        token: localStorage.getItem("tlmall_token"),
        exam_id: this.$route.query.exam_id,
        sale_id: 1,
        receiving_info_id: "", //接受人默认地址等信息
        exam_count: "1",
        origin: this.$route.query.o,
        invitation_code: "",
        pay_type: "2",
        subject_id: "",
        return_url:
          "https://m.tledu100.com/vue#/signup?exam_id=" +
          this.exam_id +
          "&sale_id=" +
          this.sale_id +
          ">"
      },
      pay_style: "right",
      pay_right: "0.2rem",
      show_qs: "",
      pay: true,
      mode: false,
      pay_fail: true,
      pay_success: false,
      show_payment: false,
      show_selected: false,
      show_area_special: false,
      show_version: true,
      show_shadow: false,
      show_paper_one: false,
      show_paper_two: false,
      select_project: ["请选择学科"],
      show_qs_save: "",
      province_list: [], //省
      city_list: [], //市
      area_list: [], //县
      region_arr: ["请选择", "", ""], //显示地区
      hot_ciry: [
        { code: "33", name: "浙江" },
        { code: "34", name: "安徽" },
        { code: "51", name: "四川" },
        { code: "13", name: "河北" },
        { code: "37", name: "山东" },
        { code: "36", name: "江西" },
        { code: "44", name: "广东" },
        { code: "6101", name: "西安", pro_code: "61", pro_name: "陕西" }
      ],
      select_project_left: "0",
      select_project_right: "0",
      pc_marginLeft: "0.3rem",
      project_title: "请选择版本",
      subject_vesion:
        this.exam_id == "102"
          ? ["全国I卷", "全国II卷"]
          : ["浙江省", "全国I卷", "全国II卷"],
      project_detail: ["文科", "理科"],
      subject_detail: ["物理", "化学", "生物", "政治", "历史", "地理", "技术"],
      exam_json: {
        showaddress: false,
        showprice: true,
        showUserInfo: false,
        showname: false,
        showqq: false,
        showemail: false,
        showphone: false,
        showSubject: false,
        show_exam_type: false,
        show_area: false,
        show_wx_nickname: false,
        examDetail: {},
        payMode: { pay: "购买优惠：" }
      },
      submiting: false
    };
  },
  created() {
    this.buydetail();
    this.examdetail();
    this.loginWay();
  },
  methods: {
    //兑换码支付
    handleCash: function() {
      if (this.submiting) {
        return;
      }
      if (this.pay_condition()) {
        return;
      }
      var that = this;
      this.submiting = true;
      submit(this, "/api/v2/exam/buyByCode", "cash"); // 传入支付接口和查询订单接口
    },
    // 取消支付
    handleFail() {
      this.mode = false;
      this.pay_fail = false;
    },
    wxObj(obj) {
      //微信签名
      WxApi.post("api/weixin/getXGKJJssdkSign", {
        url: location.href
      }).then(function(res) {
        wx.config({
          debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
          appId: res.data.app_id, // 必填，公众号的唯一标识
          timestamp: res.data.timestamp, // 必填，生成签名的时间戳
          nonceStr: res.data.nonceStr, // 必填，生成签名的随机串
          signature: res.data.sign, // 必填，签名
          jsApiList: [
            "onMenuShareTimeline",
            "onMenuShareAppMessage",
            "onMenuShareQQ"
          ] // 必填，需要使用的JS接口列表
        });
        wx.ready(function() {
          var shareUrl = obj.shareUrl;
          wx.onMenuShareAppMessage({
            title: obj.title, // 分享标题
            desc: obj.desc, // 分享描述
            link: shareUrl + obj.link + "st=qun", // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
            imgUrl: obj.imgUrl, // 分享图标
            type: "link", // 分享类型,music、video或link，不填默认为link
            dataUrl: ""
          });
          wx.onMenuShareTimeline({
            title: obj.title, // 分享标题
            link: shareUrl + obj.link + "st=wx_timeline", // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
            imgUrl: obj.imgUrl
          });
          wx.onMenuShareQQ({
            title: obj.title, // 分享标题
            desc: obj.desc, // 分享描述
            link: shareUrl + obj.link + "st=qq", // 分享链接
            imgUrl: obj.imgUrl
          });
        });
      });
    },
    loginWay() {
      //验证登录方式
      var ua = window.navigator.userAgent.toLowerCase();
      //验证是否在微信内浏览器
      this.pt = "wap";
      if (ua.match(/MicroMessenger/i) == "micromessenger") {
        this.pt = "wechat";
        this.show_payment = true;
      }
      //验证是否在qq内浏览器
      if (ua.match(/QQ\//i) == "qq/") {
        this.pt = "qq";
      }
    },
    buydetail() {
      api
        .post("/api/v2/exam/getExamDetailBeforeBuy", {
          exam_id: this.exam_id,
          sale_id: this.sale_id,
          exam_count: "1",
          subject_id: this.subject_id
        })
        .then(res => {
          if (res.data.res_code == 1) {
            this.res_data = res.data.data;
            this.pay_mode.yh_money = res.data.data.save_money;
          }
        });
    },
    examdetail() {
      api
        .post("api/v2/exam/getExamDetail", {
          token: localStorage.getItem("tlmall_token"),
          exam_id: this.exam_id,
          sale_id: this.sale_id,
          exam_count: this.exam_count,
          subject_id: this.subject_id
        })
        .then(res => {
          if (res.data.res_code == 1) {
            let tmp_data = res.data;
            this.exam_json["state"] = tmp_data.data;
            this.exam_json.showprice =
              tmp_data.data.single_original_price == tmp_data.data.single_price
                ? false
                : true;
            this.exam_json.showaddress =
              tmp_data.has_address == 1 ? true : false;
            let user_input = 0;
            let vm = this;
            tmp_data.data.user_info.forEach(function(item) {
              if (item == "realname") {
                vm.exam_json.showname = true;
                user_input++;
              }
              if (item == "qq") {
                vm.exam_json.showqq = true;
                user_input++;
              }
              if (item == "phone") {
                vm.exam_json.showphone = true;
                user_input++;
              }
              if (item == "email") {
                vm.exam_json.showemail = true;
                user_input++;
              }
              if (item == "exam_subjects") {
                vm.exam_json.show_exam_type = true;
              }
              if (item == "area") {
                vm.exam_json.show_area = true;
              }
              if (item == "wx_nickname") {
                vm.exam_json.show_wx_nickname = true;
                user_input++;
              }
            });
            if (user_input > 0) {
              this.exam_json.showUserInfo = true;
            }
            //展示当前选中的学科
            tmp_data.data.subject_id_arr.forEach(function(item) {
              if (item.subject_id == vm.subject_id) {
                exam_json["subject_name"] = item.subject_name;
                exam_json.show.showSubject = true;
              }
            });
          }
        });
    },
    handleNumReduce() {
      if (this.exam_count == 1) {
        this.signUpInfo.exam_count = 1;
        this.$refs.numReduce.style.color = "#BDBFC2";
        return;
      }
      this.signUpInfo.exam_count--;
    },
    // 数量加
    handleNumAdd() {
      this.signUpInfo.exam_count++;
      this.$refs.numReduce.style.color = "#6C7075";
    },
    //代付款
    handleReplace() {
      if (this.replace) {
        return;
      }
      if (this.pay_condition()) {
        return;
      }
      this.replace = true;
      var vm = this;
      api.post("/api/v2/exam/getPayForAnotherId", this.signUpInfo).then(res => {
        // var url =
        //   "/tlmall/another_pay?exam_id=" +
        //   this.exam_id +
        //   "&pay_for_another_id=" +
        //   res.data.data;
        // this.$router.push({
        //   path: url
        // });
        window.location.href =
          "/tlmall/another_pay?exam_id=" +
          this.exam_id +
          "&pay_for_another_id=" +
          res.data.data;
        this.replace = false;
      });
    },
    //立即支付
    handleSubmit: function() {
      if (this.submiting) {
        return;
      }
      if (this.pay_condition()) {
        return;
      }

      var getOrder = "/api/v2/exam/getOrder"; // 根据支付类型判断查询接口。
      var get_order = '/api/v2/exam/getAnotherOrder';
      var that = this;
      this.submiting = true;
      submit(this, "/api/v2/exam/buy", getOrder, "ownPay"); // 传入支付接口和查询订单接口
       //submit(this, '/api/v2/exam/payForAnother', get_order,"otherPay"); 
    },
    //点击收货地址跳转页面
    handleAddAddress() {
      window.localStorage.setItem("cache_qq", this.signUpInfo.user_info.qq);
      window.localStorage.setItem(
        "cache_wx_nickname",
        this.signUpInfo.user_info.wx_nickname
      );
      window.localStorage.setItem(
        "cache_email",
        this.signUpInfo.user_info.email
      );
      window.localStorage.setItem(
        "cache_realname",
        this.signUpInfo.user_info.real_name
      );
      window.localStorage.setItem(
        "cache_phone",
        this.signUpInfo.user_info.phone
      );
      var query = window.location.search.substr(1);
      var arr = query.split("&");
      var url = "";
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].indexOf("receiving_info_id") > -1) {
        } else {
          url += "&" + arr[i];
        }
      }
      this.$router.push({
        path: "/address/add"
      });
    },
    //选择具体科目(七选三)
    selectSubject: function(_index, _name, _event) {
      // if(this.user_info.subject_arr.length==0){
      //   this.user_info.subject_arr.push("英语")
      // }
      var qs_node = _event.target;
      if (qs_node.className == "pro_span") {
        //添加数组七选三
        qs_node.className = "pro_span2";
        qs_node.innerHTML = _name + "<img src = '../assets/6_05.png'  />";
        this.signUpInfo.user_info.subject_arr.push(_name);
      } else {
        //抛弃数组七选三
        if (qs_node.tagName == "IMG") {
          qs_node.parentNode.className = "pro_span";
          qs_node.parentNode.innerHTML = _name;
        } else {
          qs_node.className = "pro_span";
          qs_node.innerHTML = _name;
        }
        this.signUpInfo.user_info.subject_arr.splice(
          this.signUpInfo.user_info.subject_arr.indexOf(_name),
          1
        );
      }
      this.select_project = this.signUpInfo.user_info.subject_arr;
    },
    //选择具体科目（文科理科）和选择版本
    selectProject: function(_index, _name, _event, _arr, _param) {
      if (this.signUpInfo.user_info.select_version == _name) {
      } else {
        var node = "";
        if (_event.target.tagName == "IMG") {
          node = _event.target.parentNode;
        } else {
          node = _event.target;
        }
        for (var i = 0; i < _arr.length; i++) {
          node.parentNode.children[i].innerHTML = _arr[i];
          node.parentNode.children[i].className = "pro_span";
        }
        if (_param == "version") {
          this.signUpInfo.user_info.select_version = _name;
          this.show_version = false;
          if (this.exam_id == "102") {
            //12联考
            if (_index == 0) {
              this.show_paper_one = true;
              this.show_paper_two = false;
            } else {
              this.show_paper_two = true;
              this.show_paper_one = false;
            }
            this.project_title = "请选择学科";
            this.select_project = this.signUpInfo.user_info.project;
            this.show_qs = "wl";
            this.show_qs_save = this.show_qs;
          } else {
            if (_index == 0) {
              this.project_title = "请选择学科（七选三）";
              this.select_project = this.signUpInfo.user_info.subject_arr;
            } else {
              if (_index == 1) {
                this.show_paper_one = true;
                this.show_paper_two = false;
              } else {
                this.show_paper_two = true;
                this.show_paper_one = false;
              }
              this.project_title = "请选择学科";
              this.select_project = this.signUpInfo.user_info.project;
            }
            this.show_qs = _index == 0 ? "qxs" : "wl"; //选择好版本之后出现七选三还是文理科
            this.show_qs_save = this.show_qs;
          }
        } else {
          this.select_project = _name;
          this.signUpInfo.user_info.project[0] = _name;
        }
        node.className = "pro_span2";
        node.innerHTML = _name + "<img src = '../assets/6_05.png'  />";
      }
    },
    //取消七选三
    handleCancel: function() {
      this.show_shadow = false;
    },
    //七选三保存
    handleSave: function(_param) {
      if (
        _param == "qxs" &&
        this.signUpInfo.user_info.subject_arr.length != 4
      ) {
        alert("请选择三门学科");
        return false;
      } else if (
        _param == "wl" &&
        this.signUpInfo.user_info.project[0] == "请选择学科"
      ) {
        alert("请选择学科");
        return false;
      }
      this.show_shadow = false;
    },
    //点击版版本或者学科
    selectVersion(_param) {
      this.show_shadow = true;
      if (_param == "version") {
        this.project_title = "请选择版本";
        this.show_version = true;
        this.show_qs = "";
      } else {
        if (this.signUpInfo.user_info.select_version == "请选择版本") {
          this.show_version = true;
          return false;
        }
        this.show_version = false;
        this.show_qs = _param;
      }
    },
    // 选择地址信息
    handleChooseRegion() {
      //控制移动端页面滑动穿透
      document.body.style.overflow = "hidden";
      document.body.style.width = "100%";
      if (this.choose_area) {
        return;
      }
      this.show_region = true;
      var vm = this;
      this.choose_area = true;
      this.show_province = true;
      this.show_city = false;
      this.show_area = false;
      if (this.region_arr[0] == "请选择") {
        this.region_arr = ["请选择", "", ""];
        this.region_code = ["", "", ""];
      } else {
        this.show_selected = true;
      }
      this.regionStyle = [true, false, false];
      if (vm.province_list.length < 1) {
        api
          .post("/api/base_info/getXZProvinceList")
          .then(res => {
            vm.province_list = res.data.msg;
            this.choose_area = false;
          })
          .catch(err => {
            this.choose_area = false;
            console.log(err);
          });
      } else {
        this.choose_area = false;
      }
    },
    //热门城市
    handleChooseHot(_code, _name, _province_code, _province_name) {
      if (_code == "6101") {
        this.handleChooseXZCity(_province_code, _province_name);
        this.handleChooseXZArea(_code, _province_code, _name);
      } else {
        this.handleChooseXZCity(_code, _name);
      }
    },
    // 取消选择地区弹框
    handleModeFalse() {
      document.body.style.overflow = "auto";
      document.body.style.width = "auto";
      this.show_region = false;
      this.show_selected = false;
    },
    //修改已选择省市区
    selectedRegion: function(_index) {
      if (_index == 0) {
        this.handleChooseRegion();
      } else if (_index == 1) {
        this.handleChooseXZCity(this.region_code[0], this.region_arr[0]);
      } else {
        this.handleChooseXZArea(
          this.region_code[1],
          this.region_code[0],
          this.region_arr[1]
        );
      }
    },
    //   选择市
    handleChooseXZCity(_province_code, _province_name) {
      var vm = this;
      this.show_province = false;
      this.show_area = false;
      this.show_city = true;
      this.show_selected = true;
      this.show_area_special = false;
      this.regionStyle = [false, true, false];

      if (this.region_arr[0] != _province_name) {
        this.region_arr[1] = "请选择";
        this.region_arr[2] = "";
      }
      this.region_arr[0] = _province_name;
      this.region_code[0] = _province_code;
      if (this.signUpInfo.user_info.select_region[0] != _province_name) {
        vm.city_list = [""];
        this.signUpInfo.user_info.select_region = [""];
        this.signUpInfo.user_info.select_region[0] = _province_name;
        api
          .post("/api/base_info/getXZCityList", {
            province_code: _province_code
          })
          .then(res => {
            vm.city_list = res.data.msg;
          })
          .catch(err => {
            console.log(err);
          });
      }
    },
    // 选择区
    handleChooseXZArea(_city_code, _province_code, _city_name) {
      this.show_area_special = _city_name == "西安市" ? true : false; //  TODO 改
      this.show_city = false;
      this.show_province = false;
      this.show_area = true;
      this.regionStyle = [false, false, true];
      if (this.region_arr[1] != _city_name) {
        this.region_arr[2] = "请选择";
      }
      this.region_arr[1] = _city_name;
      this.region_code[1] = _city_code;
      if (this.signUpInfo.user_info.select_region[1] != _city_name) {
        this.signUpInfo.user_info.select_region.splice(2);
        this.signUpInfo.user_info.select_region[1] = _city_name;
        var vm = this;
        vm.area_lis = [""];
        api
          .post("/api/base_info/getXZAreaList", {
            province_code: _province_code,
            city_code: _city_code
          })
          .then(res => {
            vm.area_list = res.data.msg;
          })
          .catch(err => {
            console.log(err);
          });
      }
    },
    handleGetAreaName(_area_name, _code) {
      this.region_arr[2] = _area_name;
      this.region_code[2] = _code;
      this.signUpInfo.user_info.select_region[2] = _area_name;
      document.body.style.overflow = "auto";
      document.body.style.width = "auto";
      this.show_region = false;
      this.show_selected = false;
    },
    //立即支付和代付条件
    pay_condition: function() {
      String.prototype.trim = function() {
        return this.replace(/^\s\s*/, "").replace(/\s\s*$/, "");
      };
      //选择区域条件
      if (this.exam_json.show_area) {
        if (
          this.signUpInfo.user_info.select_region[0] == "省份/地区" ||
          this.signUpInfo.user_info.select_region.length < 3
        ) {
          alert("请补全您的地区信息");
          return true;
        }
      }
      if (this.exam_json.show_exam_type) {
        if (
          this.show_area_special &&
          this.signUpInfo.user_info.GCT_type == ""
        ) {
          alert("请选择联考类型");
          return true;
        }
        //学科条件
        if (this.signUpInfo.user_info.select_version == "请选择版本") {
          this.selectVersion("version");
          alert("请选择版本");
          return true;
        }
        if (this.signUpInfo.user_info.select_project == "请选择学科") {
          this.selectVersion(this.show_qs_save);
          alert("请选择学科");
          return true;
        }
        if (
          this.project_title == "请选择学科（七选三）" &&
          this.signUpInfo.user_info.subject_arr.length != 4
        ) {
          this.selectVersion(this.show_qs_save);
          alert("请选择三门学科");
          return true;
        }
      }
      if (this.exam_json.showname) {
        //姓名条件
        if (this.signUpInfo.user_info.real_name.trim() == "") {
          alert("姓名不能为空");
          return true;
        }
        if (
          this.signUpInfo.user_info.real_name.trim().indexOf("'") > -1 ||
          this.signUpInfo.user_info.real_name.trim().indexOf('"') > -1
        ) {
          alert("姓名格式错误");
          return true;
        }
        if (this.signUpInfo.user_info.real_name.trim().length > 6) {
          alert("最多输入6个汉字或英文字母！");
          return true;
        }
      }
      if (this.exam_json.showqq) {
        //qq号条件
        if (this.signUpInfo.user_info.qq.trim() == "") {
          alert("QQ号不能为空");
          return true;
        }
        var QQReg = /^\d{5,10}$/;
        if (!QQReg.test(this.signUpInfo.user_info.qq.trim())) {
          alert("QQ号格式不正确");
          return true;
        }
      }
      if (this.exam_json.show_wx_nickname) {
        //微信昵称条件
        if (this.signUpInfo.user_info.wx_nickname.trim() == "") {
          alert("微信昵称不能为空");
          return true;
        }
      }
      if (this.exam_json.showemail) {
        // eamil条件
        if (this.signUpInfo.user_info.email.trim() == "") {
          alert("邮箱不能为空");
          return true;
        }
        var emailReg = /^[a-zA-Z0-9_-]+@([a-zA-Z0-9]+\.)+(com|cn|net|org)$/;
        if (!emailReg.test(this.signUpInfo.user_info.email.trim())) {
          alert("请输入正确的邮箱格式");
          return true;
        }
      }
      if (this.exam_json.showphone) {
        //手机号条件
        if (this.signUpInfo.user_info.phone.trim() == "") {
          alert("手机号不能为空");
          return true;
        }
        var phoneReg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
        if (!phoneReg.test(this.signUpInfo.user_info.phone.trim())) {
          alert("请输入正确的手机格式");
          return true;
        }
      }
      if (this.exam_json.showaddress) {
        //地址条件
        if (this.signUpInfo.user_info.address.trim() == "") {
          alert("地址不能为空");
          return true;
        }
      }
    }
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/signup.css");
ul {
  list-style: none;
}
</style>


