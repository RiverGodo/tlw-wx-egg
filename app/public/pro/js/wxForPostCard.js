var appid = 'F6B67D78E1314060BA1ACC74908368DC';
var vn = '英语研究中心新年海报';
var vc = '1.0.0';
var TDBaseUrl = 'https://jic.talkingdata.com/app/h5/v1/websdk';
var TDRequestUrl = 'https://h5.udrig.com/app/v1';

function createScriptTd(url) {
  var _head = document.getElementsByTagName('head')[0];
  var _script = document.createElement('script');
  _script.type = 'text/javascript';
  _script.src = url;
  _head.appendChild(_script)
};
createScriptTd(TDBaseUrl + '/js/sdk_release.js');
if (!window['JSON'] || typeof JSON !== 'object') {
  createScriptTd(TDBaseUrl + '/js/json2.js')
};
window["TDAPP"] = {};
window["TDAPP"].onEvent = function (id, label, params) {
  if (arguments.length > 0) {
    try {
      var opts = {
        count: 1,
        start: new Date().getTime()
      };
      if (id != undefined) {
        opts["id"] = typeof id != "string" ? JSON.stringify(id) : id
      }
      if (label != undefined) {
        opts["label"] = typeof label != "string" ? JSON.stringify(label) : label
      } else {
        opts["label"] = ""
      }
      if (params != undefined) {
        var isJson = function (obj) {
          var isjson = typeof (obj) == "object" && Object.prototype.toString.call(obj).toLowerCase() == "[object object]" && !obj.length;
          return isjson
        };
        if (isJson(params)) {
          opts["params"] = params
        } else {
          opts["params"] = {
            params: ""
          }
        }
      }
      var eventName = "__TD_td-init-event";
      var ev = localStorage[eventName];
      if (ev) {
        var ca = JSON.parse(ev);
        ca.push(opts);
        localStorage.setItem(eventName, JSON.stringify(ca));
        return
      };
      localStorage.setItem(eventName, "[" + JSON.stringify(opts) + "]")
    } catch (e) {}
  }
};


var WxApi = axios.create({
  baseURL: 'https://api.tledu100.com/user',
  withCredentials: true,
  timeout: 5000
});
function wxObj (obj) {  
  //微信签名
  WxApi.post('/api/weixin/getXGKJJssdkSign', {
    url: location.href
  }).then(function (res) {
    wx.config({
      debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来，若要查看传入的参数，可以在pc端打开，参数信息会通过log打出，仅在pc端时才会打印。
      appId: res.data.app_id, // 必填，公众号的唯一标识
      timestamp: res.data.timestamp, // 必填，生成签名的时间戳
      nonceStr: res.data.nonceStr, // 必填，生成签名的随机串
      signature: res.data.sign, // 必填，签名
      jsApiList: ['onMenuShareTimeline', 'onMenuShareAppMessage', 'onMenuShareQQ','chooseImage',
      'uploadImage',
      'getLocalImgData',
      'downloadImage' ] // 必填，需要使用的JS接口列表
    });
    wx.ready(function () {
      var shareUrl = obj.shareUrl;
      wx.onMenuShareAppMessage({
        title: obj.title, // 分享标题
        desc: obj.desc, // 分享描述
        link: shareUrl + obj.link+"st=qun", // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
        imgUrl: obj.imgUrl, // 分享图标
        type: 'link', // 分享类型,music、video或link，不填默认为link
        dataUrl: '',
        success: function () {
          TDAPP.onEvent("分享","分享给朋友");
        }
      });
      wx.onMenuShareTimeline({
        title: obj.title, // 分享标题
        link: shareUrl + obj.link+"st=wx_timeline", // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
        imgUrl: obj.imgUrl,
        success: function () {
          TDAPP.onEvent("分享","分享到朋友圈");
        }
      });
      wx.onMenuShareQQ({
        title: obj.title, // 分享标题
        desc: obj.desc, // 分享描述
        link: shareUrl + obj.link+"st=qq", // 分享链接
        imgUrl: obj.imgUrl
      });
    });
  });
}