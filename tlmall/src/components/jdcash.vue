<template>
     <!-- 京东兑换码 -->
    <div v-cloak class="cloak">
      <div class="jd_input">
          <input  type="text" placeholder="请输入京东兑换码" v-model="jd_code" @input="jdIn">
          <div class="jd_submit" :class="{jd_submit_l:js_sure}" @click="jdSubmit">确定</div>
      </div>
    </div>
</template>

<script>
import api from "../api/config";
export default {
    data(){
        return {
          jd_code:"",
          js_sure:false,
          vf_jd:false,
        }
    },
    mounted(){

    },
    methods: {
          //京东码输入
          jdIn:function(){
            if(this.jd_code.length>0){
              this.js_sure=true;
            }else{
              this.js_sure=false;
            }
          },
          //京东验证码确定
          jdSubmit:function(){
            var vm = this;
            //防止重复访问getExamDetailBeforeBuy方法
            if(vm.vf_jd ||this.jd_code.length<1){
              return false;
            }
            vm.vf_jd=true;
            var code_jd = vm.jd_code.split(" ").join("");
            code_jd=code_jd.toLocaleUpperCase()
            api.post('/api/v2/exam/checkCode', {
              exam_id: this.$route.query.exam_id, 
              xg_code:code_jd,
              token:localStorage.getItem("tlmall_token")
            }).then(res => {
              if (res.data.res_code == 1) {
                this.$router.push('/signup' + location.search+'&jd_code='+code_jd)
             }else{
               alert(res.data.msg)
             }
             vm.vf_jd=false;
            }).catch(err => {
              vm.vf_jd=false;
             console.log(err)
            })
          }
        }
}
</script>

<style scoped>
@import "../../../app/public/css/total/goods_detail.css";
@import "../../../app/public/css/ql_editor.css";
</style>