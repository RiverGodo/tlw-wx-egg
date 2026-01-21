
var btn_txt = "验证";
var has_verify_code = 0;
window.onload = function () {
  document.getElementsByTagName('body')[0].style.height = document.documentElement.clientHeight + "px";
  
  has_verify_code = document.getElementsByTagName('input')[5].value;
  var is_verify = document.getElementsByTagName('input')[6].value;
  var book_type_txt = document.getElementsByTagName('input')[7].value;
  if(has_verify_code == 2){
    btn_txt = "兑换";
  }
  if(is_verify == 1) {
    var data = {};
    data.title = "提示信息";    
      data.line1 = "您已经" + btn_txt + "过该" + book_type_txt;
      data.line2 = "请进入公众号查看内容";
      data.titleColorType = "1";
      data.times = 1;      
      showModal(data);
      document.getElementById('happybuy').style.display = "";
      
  }
};
function showQrCode(_binding) {
  if(_binding=="" &&document.getElementById('is_judgement').innerHTML=="知道了"){
    document.getElementsByClassName("phone_mode")[0].style.display="inline";
  }
  showQrCodeFunc();
}
/*
* anthor jiayin
* time 19.1.25
把显示二维码的页面的代码提出来
在暂不验证的时候需要
在验证之后也应该先邮二维码的背景然后点击知道了也是二维码的背景
*/
function showQrCodeFunc () {
  document.getElementById('modal').style.display = "none";
  document.getElementsByClassName('book')[0].style.display = "none";
  document.getElementsByClassName('qrcode')[0].style.display = "";
  var bottom = document.getElementsByClassName('bottom-bar');
  bottom[0].style.display = "none";
  bottom[1].style.display = "";
}
function reVerify() {
  document.getElementById('modal').style.display = "block";
  document.getElementsByClassName('book')[0].style.display = "block";
  document.getElementsByClassName('qrcode')[0].style.display = "none";
  var bottom = document.getElementsByClassName('bottom-bar');
  bottom[0].style.display = "block";
  bottom[1].style.display = "none";
  document.getElementsByTagName('input')[0].value = "";
  document.getElementById('modal').style.display = "none";
}
function setVerifyBtnDisabled(disabled) {
  var btn = document.getElementById('verify-btn');
  if (disabled) {
    btn.innerText = btn_txt + "中...";
    btn.style.background = "#f7cc86";
    btn.style.fontSize = "0.28rem";
    btn.disabled = true;
  } else {
    btn.innerText = btn_txt;
    btn.style.background = "#F5A623";
    btn.style.fontSize = "0.36rem";
    btn.disabled = false;
  }
}
function showModal(data) {  
  var modal = document.getElementById('modal');
  var title = modal.getElementsByClassName("title")[0];
  title.innerText = data.title;
  /*
  * anthor jiayin
  * time 19.1.25
  * 如果验证二维码后有book_coupon并且book_coupon不是null弹出送优惠券的弹框
  * 否则正常弹框
  */
  if (!!data.book_coupon && data.book_coupon.length != 0) {
    document.getElementById('modal').style.display = 'block';
    document.getElementsByClassName('modal2')[0].style.display = 'block';
    document.getElementsByClassName('get-coupon')[0].getElementsByTagName('span')[0].innerHTML = data.book_coupon[0].discount_amount;
    document.getElementById('discount-amount').innerHTML = data.book_coupon[0].discount_amount;
    document.getElementById('limited-amount').innerHTML = data.book_coupon[0].limited_amount;
    document.getElementsByClassName('coupon-title')[0].innerHTML = data.book_coupon[0].coupon_name;
    var start_time = moment(data.book_coupon[0].start_date).format("YYYY-MM-DD");
    var end_time = moment(data.book_coupon[0].end_date).format("YYYY-MM-DD");
    document.getElementsByClassName('coupon-time')[0].innerHTML = start_time + '-' + end_time;
  } else {
    document.getElementsByClassName('modal2')[0].style.display = 'none';
  }
  if (data.titleColorType == 1) {
    title.style.color = "#00A874";
  } else {
    document.getElementsByClassName("qrcode-info")[0].style.display = "none";
    document.getElementsByClassName("qrcode-info")[1].style.display = "";
    title.style.color = "#D0021B";
  }
  modal.getElementsByClassName("detail")[0].innerText = data.line1;
  modal.getElementsByClassName("detail")[1].innerText = data.line2;
  if (data.times == 0) {
    modal.getElementsByClassName("ghost")[0].style.display = "";
    modal.getElementsByClassName("primary")[0].innerText = "立即反馈";
  } else {
    modal.getElementsByClassName("ghost")[0].style.display = "none";  
    modal.getElementsByClassName("primary")[0].innerText = "知道了";
  }
  modal.style.display = "";
}
function textObj(textStr) {
  var text = document.querySelector('.occlusion').querySelector('.text');
  var occlusion = document.querySelector('.occlusion');
  occlusion.style.display = "block";
  text.innerHTML = textStr;
  occlusion.getElementsByTagName('button')[0].onclick = function () {
    document.querySelector('.occlusion').style.display = "none";
  };
}
function verify(_binding) {
  var inputData = document.getElementsByTagName('input');
  var code = inputData[0].value.trim();
  code = code.split(" ").join("");
  if (code.length == 0) {
    if(has_verify_code == 2){
      textObj('请输入兑换码!');
    }else{
      textObj('请输入防伪码!');
    }
    return;
  }
  if (code.length != 10) {
    if(has_verify_code == 2){
      textObj('请输入正确的兑换码!');
    }else{
      textObj('请输入正确的防伪码!');
    }
    return;
  }
  setVerifyBtnDisabled(true);
  var api = axios.create({
    baseURL: 'https://api.tledu100.com/bookex',
    withCredentials: true,
    timeout: 5000
  });
  var params = {};
  params.code = code.toUpperCase();
  params.book_id = inputData[1].value;
  params.token = inputData[2].value;
  params.ip = inputData[3].value;
  //正版验证
  if(has_verify_code == 1) {
    api.post('api/v1.0/book_verify/bookVerifyByScanQR', params)
    .then(function (response) {  
      setVerifyBtnDisabled(false);
      setLogFunc(params.book_id,params.token);
      var rs_data = response.data;
      var data = {};
      if (rs_data.res_code == 1) {        
        data.times = rs_data.msg.hits;
        if (data.times == 1) {
          data.title = "该图书为正版";
          data.titleColorType = "1";
          data.line1 = "防伪码首次验证成功";
          data.line2 = "100点学分已充至您的账号";
        } else if (data.times <= 10) {          
          data.title = "该图书为正版";
          data.titleColorType = "1";
          data.line1 = "已验证" + data.times + "次";
          data.line2 = rs_data.msg.last_use_time==''?'':"上次验证时间：" + moment(rs_data.msg.last_use_time).format("YYYY-MM-DD HH:mm:ss");
          data.book_coupon = rs_data.msg.book_coupon ? rs_data.msg.book_coupon : '';    // 是否有优惠券
        } else {
          data.title = "该图书疑似盗版";
          data.titleColorType = "2";
          data.line1 = "该防伪码已验证" + data.times + "次";
          data.line2 = "请确认是否本人操作";
        }
      document.getElementById('happybuy').style.display = "";
      } else {
        //验证失败
        data.times = 0;
        data.title = "图书验证失败";
        data.titleColorType = "2";
        data.line1 = "很遗憾，您的图书疑似盗版";
        data.line2 = "请检查图书防伪码是否正确";
      }
      showQrCodeFunc();
      showModal(data);
    })
    .catch(function (error) {
      alert("验证超时！");
      setVerifyBtnDisabled(false);
    });
  }
  //图书兑换
  if(has_verify_code == 2){
    api.post('api/v1.0/book_verify/getExByCode', params)
    .then(function (response) {
      setVerifyBtnDisabled(false);
      var rs_data = response.data;
      var data = {};
      data.line1 = rs_data.msg;
      data.line2 = "";
      if (rs_data.res_code == 1) {
          data.title = "该图书为正版";
          data.titleColorType = "1";
          data.times = 1; 
         document.getElementById('happybuy').style.display = "";
         if(_binding==""){
          document.getElementsByClassName("phone_mode")[0].style.display="inline";
        }
      } else {
        //验证失败
        data.title = "图书验证失败";
        data.titleColorType = "2";
        data.times = 0; 
      }
      showModal(data);
    })
    .catch(function (error) {
      textObj('验证超时!');
      setVerifyBtnDisabled(false);
    });
  }
}
function goHappyBuy(eid,sid){
  location.href = "tlmall/detail?exam_id=" + eid + "&sale_id=" + sid+ "&o=qrcode";
}
//关闭绑定手机号
function closePhone(){
  document.getElementsByClassName("phone_mode")[0].style.display="none";
}
//发送验证码
function getVrfity(){
  var seconds=59;
  var user_phone = document.getElementById("phone").value;
  var vrify_button = document.getElementsByClassName("vrify")[0];
  var button_save =document.getElementById("save");
  //验证
  if ( user_phone == '') {
    alert('手机号不能为空');
    return false;
  }
  var phoneReg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
  if ( !phoneReg.test(user_phone)) {
    alert('请输入正确的手机格式');
    return false;
  }
  //倒计时判断
  vrify_button.disabled=true;
  vrify_button.innerHTML="59s";
  var timer = setInterval(function(){
    seconds--;
    vrify_button.innerHTML=seconds+"s";
    if(seconds==0){
      clearInterval( timer );
      seconds=59;
      vrify_button.innerHTML="重新获取";
      vrify_button.disabled=false;
    }
  },1000);
  //发送请求
  var api = axios.create({
    baseURL: 'https://api.tledu100.com/bookex',
    withCredentials: true,
    timeout: 5000
  });
  api.post('/api/v1.0/user/sendSmsCode', {
    phone: user_phone,
  }).then(function (res) {
    if (res.data.res_code == 1) {
      button_save.style.opacity=1;
      button_save.disabled = false;
    }
    if (res.data.res_code != 1) {
      alert('发送失败，请稍后重试！');
      clearInterval( timer );
      seconds=59;
      vrify_button.innerHTML="获取验证码";
      vrify_button.disabled=false;
    }
  }).catch(function (error) {
    setLog('/api/v2/user/sendSmsCode:catch',JSON.stringify({
      phone: user_phone,
    }), JSON.stringify(error));
    vm.smsSending = false;
  });
}
//绑定手机号
function typeIn(_token){
  var user_phone = document.getElementById("phone").value;
  var verify_code = document.getElementById("verify_code").value;
  var button_save =document.getElementById("save"); 
  //验证
  if ( user_phone == '') {
    alert('手机号不能为空');
    return false;
  }
  var phoneReg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
  if ( !phoneReg.test(user_phone)) {
    alert('请输入正确的手机格式');
    return false;
  }
  if (verify_code.length != 6) {
      alert('请填写6位验证码！');
      return false;
  }
  button_save.disabled = true;
  //发送请求
  var api = axios.create({
    baseURL: 'https://api.tledu100.com/bookex',
    withCredentials: true,
    timeout: 5000
  });
  api.post('/api/v1.0/user/bindPhoneByScan', {
      phone: user_phone,
      sms_code: verify_code,
      token: _token
  }).then(function (res) {
      if (res.data.res_code == 1) {
          alert("绑定成功");
          document.getElementsByClassName("phone_mode")[0].style.display="none";
          button_save.disabled = true;
      } else {
          alert("短信验证码错误");
          button_save.disabled = false;
      }
  }).catch(function (err) {
      alert('登录超时，请刷新页面重试！');
      setLog('/api/v2/user/login:catch',JSON.stringify({
        phone: user_phone,
        sms_code: verify_code,
        token: _token
      }), JSON.stringify(err));
      button_save.disabled = false;
  });
}

function setLogFunc(_book_id,_token) {
    axios.post('https://api.tledu100.com/exam_signup/api/v2/log/setLog', {
        token: _token,
        event_name: "function_web",
        event_value: "zbyz_success",
        event_args: 'book_id=' + _book_id
    }).then(function (res) {
       if (res.data.res_code < -900) {
          axios.get("/clear_token").then(function (_res) {
              if (_res.data.res_code == 1) {
                  window.location.reload();
              }
          });
      }
    });
}
