var crypto = require("crypto");
module.exports = {
  formatBook(data, book, bid) {
    data.book = {};
    data.book.title = book.title;
    data.is_verify = book.is_verify;
    data.has_verify_code = book.has_verify_code;
    data.btn_txt = "验证";
    data.book_type_txt = "图书";
    data.has_ex = book.has_ex;
    if (data.has_verify_code == 2) {
      data.btn_txt = "兑换"
    }
    if (book.book_type == 3) {
      data.book_type_txt = "课程"
    }
    // data.is_subscribe = book.is_subscribe;
    data.book.years = "";
    if (book.version_years != 0) {
      data.book.years = book.version_years + "版";
    }
    data.book.subject_name = book.subject_name;
    data.book.grade_name = book.grade_name;
    data.book.img_url = book.img_url;
    data.book.happy_buy_info = book.happy_buy_info;
    // data.book.wx_code = code;
    data.book.bid = bid;
    data.book.detail = "增值资料：";
    var arr = [];
    if (book.has_online_test == 1) {
      arr.push("在线测评");
    }
    if (book.has_online_test == 2) {
      arr.push("智能辅导");
    }
    if (book.online_tp != "") {
      arr.push("在线统评");
    }
    data.questionnaire_id = book.questionnaire_id;
    if (book.questionnaire_id > 0) {
      arr.push("有奖反馈");
    }
    if (book.book_resource_base && book.book_resource_base.length > 0) {
      book.book_resource_base.forEach((e, i) => {
        arr.push(e.type_name);
      });
    }
    if (arr.length == 0) {
      if (book.has_ex == 1) {
        if (book.ex_tooltip == "") {
          data.book.detail = "增值资料正在准备中！";
        } else {
          data.book.detail = book.ex_tooltip;
        }
      } else {
        data.book.detail = "该图书无增值资料！";
      }
    } else {
      data.book.detail += arr.join("、");
    }
    return data;
  },
  getWxLoginUrl(app_id, scope, state, redirect_uri,login_type) {
    var curl = '';
    if (login_type == 'gzh') {
      curl = 'https://open.weixin.qq.com/connect/oauth2/authorize?'
    } else if(login_type == 'pc') {
      curl = 'https://open.weixin.qq.com/connect/qrconnect?'
    } else if(login_type == 'auth'){
      curl = 'https://open.weixin.qq.com/connect/oauth2/authorize?'
    }
    let url = curl +
      'appid=' + app_id +
      '&redirect_uri=' + encodeURIComponent(redirect_uri) +
      '&response_type=code&scope=' + scope +
      '&state=' + state +
      '&connect_redirect=1#wechat_redirect';
    return url;
  },
  loginWay(userAgent) {       //验证登录方式
    let ua = userAgent.toLowerCase();
    //验证是否在微信内浏览器
    let pt = "wap"
    if (ua.match(/MicroMessenger/i) == "micromessenger") {
      //如果不存在code，则跳转微信登陆    
      pt = "wechat";
    }
    //验证是否在qq内浏览器
    if (ua.match(/QQ\//i) == "qq/") {
      pt = "qq"
    }
    return pt
  },
  timeBar(timeBar) {       //验证时间是否到期
    var time = {
      now: new Date().getTime(),
      endDate: new Date(timeBar).getTime(),
      times: 1
    }
    if ((time.endDate - time.now) > 0) {
      time.times = 2;
    }
    return time
  },
  //加密方法
  aesEncode(data, key) {
    const cipher = crypto.createCipher('aes192', key);
    var crypted = cipher.update(data, 'utf8', 'hex');
    crypted += cipher.final('hex');
    return crypted;
  },
  //解密方法
  aesDecode(encrypted, key) {
    const decipher = crypto.createDecipher('aes192', key);
    try {
      var decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      return decrypted;
    } catch (error) { 
      return { res_code: -8 }
    }
  }  
};
