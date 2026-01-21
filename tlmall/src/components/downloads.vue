<template>
  <div v-cloak>
    <div class="exam_top" v-if="show_subject">
      <span :class="{span_bottom:span_style}" @click="topStyle(index,download_url)">{{subject_name}}</span>
    </div>
    <div class="exam_title"></div>
    <div class="exam_link" id="exam_link">
      <div class="exam_link_content">{{download_url}}</div>
    </div>
    <div class="exam_copy" v-if="show_button">
      <span
        class="copy order_btn"
        v-clipboard:copy="download_url"
        v-clipboard:success="onCopy"
        v-clipboard:error="onError"
      >电脑端复制链接</span>
      <span @click="computerCopy">手机端直接下载</span>
    </div>
    <div class="exam_intro">
      <hr>
      <span>使用说明</span>
      <p>手机不允许直接打开网页，请您点击复制链接按钮复制下载试卷地址，打开浏览器在地址栏中粘贴访问，或在电脑浏览器打开网页直接下载。</p>
    </div>
  </div>
</template>

<script>
import api from "../api/config";
export default {
  data() {
    return {
      download_url: "",
      subject_name: "",
      span_style: [true, false, false, false],
      show_subject: true,
      show_button: true
    };
  },
  mounted() {},
  created() {
    this.getExamDownloadUrl();
  },
  methods: {
    onCopy: function(e) {
      alert("复制成功！");
    },
    onError: function(e) {
      alert("复制失败！");
    },
    getExamDownloadUrl() {
      api
        .post("/api/v2/order/getExamDownloadUrl", {
          order_id: this.$route.query.id,
          token: localStorage.getItem("tlmall_token")
        })
        .then(res => {
          var vm = this;
          vm.download_url = res.data.data[0].download_url;
          vm.subject_name = res.data.data[0].subject_name;
        });
    },
    checkTime: function(stime, etime) {
      //开始时间
      var arrs = stime.split("-");
      var startTime = new Date(arrs[0], arrs[1], arrs[2]);
      var startTimes = startTime.getTime();
      //结束时间
      var arre = etime.split("-");
      var endTime = new Date(arre[0], arre[1], arre[2]);
      var endTimes = endTime.getTime();
      //当前时间
      var thisDate = new Date();
      var thisDates =
        thisDate.getFullYear() +
        "-0" +
        (thisDate.getMonth() + 1) +
        "-" +
        thisDate.getDate();
      var arrn = thisDates.split("-");
      var nowTime = new Date(arrn[0], arrn[1], arrn[2]);
      var nowTimes = nowTime.getTime();
      if (nowTimes < startTimes || nowTimes > endTimes) {
        return false;
      }
      return true;
    },
    topStyle: function(index, _download_url) {
      this.span_style = [false, false, false, false];
      this.span_style[index] = true;
      this.link_url = _download_url;
    },
    computerCopy: function() {
      this.$router.push(this.download_url)
    }
  }
};
</script>
<style scoped>
@import url("../../../app/public/css/total/download.css");
</style>


