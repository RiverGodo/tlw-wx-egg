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
        dataUrl: ''
      });
      wx.onMenuShareTimeline({
        title: obj.title, // 分享标题
        link: shareUrl + obj.link+"st=wx_timeline", // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
        imgUrl: obj.imgUrl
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