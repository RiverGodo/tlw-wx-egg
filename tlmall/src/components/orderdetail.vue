<template>
  <div class="content" v-cloak>
    <div class="top">
      <img :src="this.list.img_url" alt>
      <p class="title">{{this.list.exam_name}}</p>
      <p class="num">数量{{this.list.exam_count}}</p>
      <p class="price">
        价格
        <span>¥{{this.list.order_price}}</span>
      </p>
      <span class="share_money" @click="handleShareMoney()" v-if="orderInfo.state != 0">
        <img src="../assets/money.png" alt> 分享领取助学金
      </span>
    </div>
    <div class="line"></div>
    <div v-if="orderInfo.state != 0">
      <div class="order">
        <ul style="list-style:none">
          <li class="order_number">
            <span>订单编号：</span>
            <span id="order_number">{{this.list.order_id}}</span>
            <button
              class="copy order_btn"
              v-clipboard:copy="list.order_id"
              v-clipboard:success="onCopy"
              v-clipboard:error="onError"
              id="id_copy"
            >复制</button>
          </li>
          <li>
            支付时间：
            <span>{{this.list.create_time}}</span>
          </li>
          <li>
            支付方式：
            <span>{{pay_type}}支付</span>
          </li>
        </ul>
      </div>
      <div v-if="this.list.type!=2 && this.list.type!='69'&&this.list.exam_id!=102">
        <div class="redeem_code" v-if="orderInfo.type != 2">
          兑换码：
          <span id="redeem_code">{{this.list.ex_code}}</span>
          <button
            class="copy redeem_btn"
            v-clipboard:copy="list.ex_code"
            v-clipboard:success="onCopy"
            v-clipboard:error="onError"
            id="id_copy"
          >复制</button>
        </div>
      </div>
      <div v-else-if="(this.list.type==2)" class="address">
        <div class="express_code">
          <div class="express">
            <p class="express_p">
              配送方式：
              <span>顺丰</span>
            </p>
            <div>
              快递单号：
              <span id="express_code">{{this.list.express_no}}</span>
              <button
                class="copy express_btn"
                v-clipboard:copy="list.express_no"
                v-clipboard:success="onCopy"
                v-clipboard:error="onError"
                id="id_copy"
              >复制</button>
            </div>
          </div>
        </div>
        <div class="address_right">
          <p>{{this.list.realname}}&nbsp;{{this.list.phone}}</p>
          <span>{{this.list.address}}</span>
        </div>
      </div>
      <div v-if="this.list.exam_id==69 || this.list.exam_id==102">
        <div v-if="this.list.user_info.GCT_type!='' ">
          <div class="xi_an" @click="handleBelow()">
            西安线下联考安排
            <span>{{orderInfo.below}}</span>
          </div>
        </div>
        <div v-else>
          <div class="xi_an" @click="downloadExam()">
            下载试卷
            <span>
              <img src="../assets/right.png" alt>
            </span>
          </div>
        </div>
        <div class="xi_an_detail" v-if="show.show_below">
          <p>1、选择线下联考考生考试报名后，在订单查询页查看具体线下考试安排</p>
          <p>2、考场地址：陕西省西安市莲湖区土门街道丰镐西路186号隆基大厦14楼图书教育</p>
          <p>3、考试时间为9月15-16日09:00开考</p>
          <p>具体考试安排如下：</p>
          <p>9月15日
            <br>语文考场：上午 09:00-11:30
            <br>数学考场（文/ 理）：下午 15:00-17:00
          </p>
          <p>9月16日
            <br>英语考场：上午 09:00-11:30
            <br>文综/ 理综： 下午 14:00-17:00
          </p>
          <p>4、线下联考由培训学校教师阅卷，将成绩输入平台获得联考成绩排名和成绩报告。并于一周后，出具更详细的个人诊断，为学生分析知识漏洞</p>
        </div>

        <div v-if="this.list.exam_id!=102" class="xi_an">
          增值福利
          <span>
            <img src="../assets/right.png" alt>
          </span>
        </div>
        <div class="xi_an" @click="handleScholar()">
          如何领图书助学金？
          <span>{{orderInfo.scholarship}}</span>
          <div class="xi_an_detail" v-if="show.scholarship">
            <p>1、报名缴费成功后，点击右下角按钮“分享领助学金及图书学分”，给好友分享一张你的超级全能生联考专属海报；</p>
            <p>2、好友通过海报扫码购买，每邀请一名好友成功报名参加超级全能生线上联考，即可获得1000学分与图书助学金元；</p>
            <p>3、邀请好友数量不限，多次邀请好友成功报名缴费，即可累计获得1000学分与图书助学金元；</p>
            <p>4、一定记得加入我们的联考群哟！以便统计发放联考助学金！</p>
          </div>
        </div>
      </div>
    </div>
    <div v-if="orderInfo.state == 0">
      <p class="needpay">
        <span>需支付</span>
        ￥{{this.list.price}}
      </p>
      <div class="explain">
        <p style="padding-bottom: 0.3rem;">好友代付说明：</p>
        <p>1、代付发起后24小时内无人付款，订单将自动取消；</p>
        <p>2、如果订单申请退款，已支付金额将原路退还代付人；</p>
        <p>3、付款前请您务必和好友再次确认，避免遇到诈骗行为。</p>
      </div>
      <div v-if="this.list.type==5" class="address">
        <div class="line"></div>
        <div class="address_right">
          <p>{{this.list.realname}}&nbsp;{{this.list.phone}}</p>
          <span>{{this.list.address}}</span>
        </div>
      </div>
    </div>
    <div class="line"></div>
    <div class="goods_prece">
      <p>
        <span class="payInfo_left">商品价格</span>
        <span class="payInfo_right">￥{{this.list.order_price}}</span>
      </p>
      <p>
        <span class="payInfo_left">运费</span>
        <span class="payInfo_right">+￥0</span>
      </p>
      <p style="border-bottom: 0.02rem solid #EBEBEB;">
        <span class="payInfo_left">优惠</span>
        <span class="payInfo_right">-￥{{this.list.save_money}}</span>
      </p>
      <p class="payInfo_right pay_ment">
        实付款：
        <span>￥{{this.list.order_price-this.list.save_money}}</span>
      </p>
    </div>
    <footer>
      <a
        href="/tlmall/intro?o=detail&exam_id=<%=exam_id%>&sale_id=<%=sale_id%>"
        v-if="show.showhome"
      >
        <button class="home">返回首页</button>
      </a>
      <a v-if="this.showQun" href>
        <button class="footer_btn">加入VIP群</button>
      </a>
      <button
        v-if="this.list.exam_id=102"
        @click="joinGroup()"
        style="margin:0 auto;"
        class="footer_btn"
      >加入VIP群</button>
      <div class="showPic" v-if="show.showPic">
        <img src="../assets/share1.jpg" alt>
      </div>
    </footer>
    <div class="mode" v-if="show.showPosters" @click.self="handleCancel">
      <div class="paySuccess payFinish">
        <img src="../assets/9_02.png" alt>
        <p>该分享无海报，暂时不可领取</p>
      </div>
    </div>
    <div class="share_link" v-if="show.showShareLink" @click="handleFailImg">
      <img :src="orderInfo.share_link" alt>
      <p>
        长按保存图片，发给好友或分享朋友圈，
        <br>每邀请1位好友购买课程，您将立即获得
        <span>{{this.list.share_income}}</span>元的助学金
      </p>
    </div>
  </div>
</template>
<script>
import api from "../api/config";
export default {
  data() {
    return {
      message: "1111",
      showQun: false,
      copyBtn: null,
      list: [],
      newdate: "",
      pay_type: "",
      orderInfo: {
        share_link: "../assets/loading.png",
        create_time: "",
        state: "1",
        below: "查看",
        scholarship: "查看"
      },
      show: {
        scholarship: false,
        show_below: false,
        showShareLink: false,
        showloading: false,
        showhome: false,
        showPosters: false,
        showPic: false
      }
    };
  },
  created() {
    api
      .post("api/v2/order/getOrderDetail", {
        order_id: this.$route.query.id,
        token: localStorage.getItem("tlmall_token")
      })
      .then(res => {
        let vm = this;
        vm.list = res.data.data;
        var date = new Date(new Date(res.data.data.create_time).getTime());
        function add0(m) {
          return m < 10 ? "0" + m : m;
        }
        function format(date) {
          var time = new Date(date);
          var y = time.getFullYear();
          var m = time.getMonth() + 1;
          var d = time.getDate();
          var h = time.getHours();
          var mm = time.getMinutes();
          var s = time.getSeconds();
          vm.list.create_time= y +
              "年" +
              add0(m) +
              "月" +
              add0(d) +
              "日 " +
              add0(h) +
              ":" +
              add0(mm) +
              ":" +
              add0(s)
        }
        format(date);
        vm.orderInfo.state = vm.list.state;
      });
  },
  methods: {
    onCopy: function(e) {
      alert("复制成功！");
    },
    onError: function(e) {
      alert("复制失败！");
    },
    downloadExam() {
      if (this.list.exam_id == "102")
        this.$router.push("/downloads/add?id=" + this.$route.query.id);
    },
    handleFailImg() {
      this.show.showShareLink = false;
    },
    handleCancel() {
      this.show.showPosters = false;
    },
    //复制
    //分享领助学金
    handleShareMoney() {
      this.show.showloading = true;
      var vm = this;
      api
        .post("/api/v2/order/getShareImage", {
          order_id: this.$route.query.id,
          token: localStorage.getItem("tlmall_token")
        })
        .then(res => {
          if (res.data.res_code == 1) {
            vm.show.showShareLink = true;
            vm.orderInfo.share_link = res.data.data.img_url;
          } else {
            vm.show.showShareLink = false;
            vm.show.showPosters = true;
          }
          vm.show.showloading = false;
        })
        .catch(err => {
          console.log(err);
        });
    },
    //点击查看奖学金领取说明
    handleScholar() {
      this.show.scholarship = !this.show.scholarship;
      if (this.show.scholarship) {
        this.orderInfo.scholarship = "收起";
      } else {
        this.orderInfo.scholarship = "查看";
      }
    },
    //点击查看线下领取说明
    handleBelow() {
      this.show.show_below = !this.show.show_below;
      if (this.show.show_below) {
        this.orderInfo.below = "收起";
      } else {
        this.orderInfo.below = "查看";
      }
    },
    joinGroup() {
      this.show.showPic = !this.show.showPic;
    }
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/check.css");
button {
  outline: none;
}
footer {
  flex-direction: column;
}
.share_money img{
  margin-top: 0.02rem;
}
.top{
  height: 2.9rem;
}

</style>


