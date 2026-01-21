function payAli(rs_data) { 
      location.href = "https://openapi.alipay.com/gateway.do?" + rs_data;
}
function payQQ(vm, rs_data, order_id, sign_up_id, token, getOrder,payWay) {
  mqq.tenpay.pay({
    tokenId: rs_data.tokenId,
  }, function (result, resultCode) {
    var params = {};
    params.order_id = order_id;
    params.token = token;
    params.user_id = vm.signUpInfo.user_id;
    api.post(getOrder, params)
     .then(function (response) {
        if (response.data.res_code == 1) {
          // vm.getUserInfo();
          vm.pay_success = true;
          vm.mode = true;
          if(payWay=="ownPay"){
            setTimeout(function () {
              vm.mode = true;
              vm.pay_success = false;
              location.replace("/tlmall/order_list");
            }, 2500);
          }
        } else {
          vm.mode = true;
          vm.pay_fail = true;
          // alert('支付失败,请刷新页面重试！');
          setLog(getOrder + ':fail',JSON.stringify(params), JSON.stringify(response));
        }
        vm.submiting = false;
      })
      .catch(function (error) {
        alert('支付超时,请刷新页面重试！');
        setLog(getOrder + ':catch',JSON.stringify(params), JSON.stringify(error));
        vm.submiting = false;
      });
  });
}
function payWX(vm, rs_data, order_id, user_id, token, getOrder,payWay) {
  var appId = "";
  var timeStamp = "";
  var nonceStr = "";
  var packages = "";
  var signType = "";
  var paySign = "";
  function onBridgeReady() {
    WeixinJSBridge.invoke(
      'getBrandWCPayRequest', {
        "appId": appId,     //公众号名称，由商户传入     
        "timeStamp": timeStamp,         //时间戳，自1970年以来的秒数     
        "nonceStr": nonceStr, //随机串     
        "package": packages,
        "signType": signType,         //微信签名方式：     
        "paySign": paySign //微信签名 
      },
      function (res) {
        var params = {};
        params.order_id = order_id;
        params.token = token;
        params.user_id = user_id;
        api.post(getOrder, params).then(function (response) {
          if (response.data.res_code == 1) {
            vm.pay_success = true;
            vm.mode = true;
            if(payWay=="ownPay"){
              setTimeout(function () {
                vm.mode = true;
                vm.pay_success = false;
                location.replace("/tlmall/order_list");
              }, 2500);
            }
           
          } else {
            vm.pay_fail = true;
            vm.mode = true;
            // alert('支付失败,请刷新页面重试！');
            setLog(getOrder + ':fail',JSON.stringify(params), JSON.stringify(response));
          }
          vm.submiting = false;
        }).catch(function (error) {
          alert('支付超时,请刷新页面重试！');
          setLog(getOrder + ':catch',JSON.stringify(params), JSON.stringify(error));
          vm.submiting = false;
        });
      }
    );
  }
  appId = rs_data.appId;
  timeStamp = rs_data.timeStamp;
  nonceStr = rs_data.nonceStr;
  packages = rs_data.package;
  signType = rs_data.signType;
  paySign = rs_data.paySign;

  if (typeof WeixinJSBridge == "undefined") {
    if (document.addEventListener) {
      document.addEventListener('WeixinJSBridgeReady', onBridgeReady, false);
    } else if (document.attachEvent) {
      document.attachEvent('WeixinJSBridgeReady', onBridgeReady);
      document.attachEvent('onWeixinJSBridgeReady', onBridgeReady);
    }
  } else {
    onBridgeReady();
  }
}

function submit(vm, url, getOrder,payWay) {
  api.post(url, vm.signUpInfo)
    .then(function (res) {
      if (res.data.res_code == 1) {
        if(getOrder=="cash"){    //兑换成功显示
          vm.pay_success = true;
          vm.mode = true;
          setTimeout(function () {
            location.replace("/tlmall/order_list");
          }, 2500);
          return false;
        }
        var rs_data = res.data.data;
        var token = "";
        if(vm.signUpInfo.token){
          token = vm.signUpInfo.token;
        }
        switch (vm.signUpInfo.pay_type) {
          case "1":
            payWX(vm, rs_data.pay_params, rs_data.order_id, vm.signUpInfo.user_id, token, getOrder,payWay);
            break;
          case "2":
             payAli(rs_data.pay_params);
            break;
          case "3":
            payQQ(vm, rs_data.pay_params, rs_data.order_id, vm.signUpInfo.user_id, token, getOrder,payWay);
            break;
        }
      } else {
        vm.submiting = false;
        alert(res.data.msg);
        setLog(url + ':fail', JSON.stringify(vm.signUpInfo),JSON.stringify(res.data));
      }
    }).catch(function (error) {
      alert('操作超时，请刷新页面重试！');
      setLog(url + ':catch', JSON.stringify(vm.signUpInfo),JSON.stringify(error));
      vm.submiting = false;
    });
}