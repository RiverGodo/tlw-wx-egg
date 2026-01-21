const Service = require('egg').Service;

class Increments extends Service {
  //获取用户信息-激活
  async getUserInfo (token,code,type) {
    let userInfo = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerAuth/getUserInfo',{
      token: token,
      no:code,
      sys_type:type
    }) 
    if (userInfo.res_code == 1) {      
      return {
        userInfo: userInfo
      }
    }else{
      console.log('====userInfo====');
      console.log(userInfo);
      console.log('====userInfo====');
      return {
        userInfo: userInfo
      }
    }
  }
  //获取激活记录
  async getDealerOrder (token,code,btime,etime,type,did) {
    let dealOrder = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerAuth/getDealerOrder',{
      token: token,
      no:code,
      begin_time:btime,
      end_time:etime,
      type:type,
      dealer_id:did
    }) 
    if (dealOrder.res_code == 1) {
      console.log('====dealOrder====');
      console.log(dealOrder);
      console.log('====dealOrder====');      
      return {
        dealOrder: dealOrder.data
      }
    }else{
        console.log('====dealOrder====');
        console.log(dealOrder);
        console.log('====dealOrder====');
        return {
          dealOrder: dealOrder.data
        }
    }
  }
  //设置经销商信息
  async setDealerInfo (token,shopname,area,phone,code,content) {
    let setdealOrder = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerAuth/setDealerInfo',{
      token: token,
      shop_name:shopname,
      area:area,
      phone:phone,
      auth_code:code,
      content:content
    }) 
    if (setdealOrder.res_code == 1) {   
      return {
        setdealOrder: setdealOrder
      }
    }else{
        console.log('====setdealOrder====');
        console.log(setdealOrder);
        console.log('====setdealOrder====');
        return {
          setdealOrder: setdealOrder
        }
    }
  }

  //获取版本信息
  async getVersion (token,no) {
    let versionOrder = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getVersion',{
      token: token,
      no:no
    }) 
    if (versionOrder.res_code == 1) {   
      return {
        versionOrder: versionOrder
      }
    }else{
        console.log('====versionOrder====');
        console.log(versionOrder);
        console.log('====versionOrder====');
        return {
          versionOrder: versionOrder
        }
    }
  }

  //检测兑换码可用性
  async checkChangeCode (token,code,no) {
    let checkCode = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/checkChangeCode',{
      token: token,
      code:code,
      no:no
    }) 
    if (checkCode.res_code == 1) {
        console.log('====  checkCode res_code = 1  ====');
        console.log(checkCode);
        console.log('====  checkCode res_code = 1 end  ====');
      return {
        checkCode: checkCode
      }
    }else{
        console.log('====checkCode====');
        console.log(checkCode);
        console.log('====checkCode====');
        return {
          checkCode: checkCode
        }
    }
  }
    //兑换优惠券
    async exchangeCoupon (token,no,code) {
      let couponData = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/exchangeCoupon',{
        token:token,
        no:no,
        code:code
      }) 
      if (couponData.res_code == 1) {   
        return {
          couponData: couponData
        }
      }else{
          console.log('====couponData====');
          console.log(couponData);
          console.log('====couponData====');
          return {
            couponData: couponData
          }
      }
    }
  //兑换押题卷
  async changeVoucher (token,user_info,code,no,version) {
    let voucherData = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/changeVoucher',{
      token: token,
      user_info:user_info,
      code:code,
      no:no,
      version_id:version
    })
    if (voucherData.res_code == 1) {  
      return {
        voucherData: voucherData
      }
    }else{
        console.log('====voucherData====');
        console.log( JSON.stringify(voucherData));
        console.log('====voucherData====');
        return {
          voucherData: voucherData
        }
    }
  }
  //押题卷激活 升级
  async dealActivation (token,no,vid,uid,uprice,type,coupon,oprice,nprice,user) {
    let dealVation = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/dealActivation',{
      token: token,
      no:no,
      version_id:vid,
      upgrade_id:uid,
      upgrade_price:uprice,
      buy_type:type,
      coupon_type:coupon,
      origin_price:oprice,
      price:nprice,
      user_info:user
    }) 
    if (dealVation.res_code == 1) {   
      return {
        dealVation: dealVation
      }
    }else{
        console.log('====dealVation====');
        console.log(dealVation);
        console.log('====dealVation====');
        return {
          dealVation : dealVation
        }
    }
  }
    //支付成功后的回调
    async callbackWxBase (success,object) {
      let wxCallback = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/callbackWxBase',{
        is_success:success,
        success_object:object
      }) 
      if (wxCallback.res_code == 1) {   
        return {
          wxCallback: wxCallback
        }
      }else{
          console.log('====wxCallback====');
          console.log(wxCallback);
          console.log('====wxCallback====');
          return {
            wxCallback : wxCallback
          }
      }
    }

    //获取经销商绑定卡列表
    async getDealerBindCardList (token,id,no) {
      let bindCardList = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerAuth/getDealerBindCardList',{
        token:token,
        dealer_id:id,
        no:no
      }) 
      if (bindCardList.res_code == 1) {   
        return {
          bindCardList: bindCardList
        }
      }else{
          console.log('====bindCardList====');
          console.log(bindCardList);
          console.log('====bindCardList====');
          return {
            bindCardList : bindCardList
          }
      }
    }

    //经销商绑定预订卡
    async bindCard (token,id,no) {
      let bindCardData = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerAuth/bindCard',{
        token:token,
        dealer_id:id,
        no:no
      }) 
      if (bindCardData.res_code == 1) {   
        return {
          bindCardData: bindCardData
        }
      }else{
          console.log('====bindCardData====');
          console.log(bindCardData);
          console.log('====bindCardData====');
          return {
            bindCardData : bindCardData
          }
      }
    }
    //添加用户志愿帮vip
    async adduser (token) {
      let addUserData = await this.ctx.service.api.curlPost('exam_signup/api/v2/volunteer/addUserVolunteer',{
        token:token
      }) 
      if (addUserData.res_code == 1) {   
        return {
          addUserData: addUserData
        }
      }else{
          console.log('====addUserData====');
          console.log(addUserData);
          console.log('====addUserData====');
          return {
            addUserData : addUserData
          }
      }
    }
    //获取用户志愿帮卡信息
    async getvuser (token) {
      let getUserData = await this.ctx.service.api.curlPost('exam_signup/api/v2/volunteer/getUserVolunteer',{
        token:token
      }) 
      if (getUserData.res_code == 1) {   
        return {
          getUserData: getUserData
        }
      }else{
          console.log('====getUserData====');
          console.log(getUserData);
          console.log('====getUserData====');
          return {
            getUserData : getUserData
          }
      }
    }
    //用户购买记录
    async getOrder (token,no) {
      let orderData = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getUserOrderList',{
        token:token,
        no:no
      }) 
      if (orderData.res_code == 1) {   
        return {
          orderData: orderData
        }
      }else{
          console.log('====orderData====');
          console.log(orderData);
          console.log('====orderData====');
          return {
            orderData : orderData
          }
      }
    }
    //用户购买记录
    async getExamCode (token,no) {
        let examData = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getUserExamCode',{
            token:token,
            no:no
        })
        if (examData.res_code == 1) {
            return {
                examData: examData
            }
        }else{
            console.log('====examData====');
            console.log(examData);
            console.log('==== examData End ====');
            return {
                orderData : orderData
            }
        }
    }

    //获取经销商预订卡列表
    async getDealerReserveCardList (token,vid,no,btime,etime,state) {
      let ReserveCardList = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getDealerReserveCardList',{
        token:token,
        no:no,
        version_id:vid,
        begin_time:btime,
        end_time:etime,
        state:state
      }) 
      if (ReserveCardList.res_code == 1) {   
        return {
          ReserveCardList: ReserveCardList
        }
      }else{
          console.log('====ReserveCardList====');
          console.log(ReserveCardList);
          console.log('====ReserveCardList====');
          return {
            ReserveCardList : ReserveCardList
          }
      }
    }
    //用户提现
    async withdraw (token,realname,card,phone,money,bankname) {
      let withdrawList = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/withdraw',{
        token:token,
        realname:realname,
        card_no:card,
        phone:phone,
        money:money,
        bank_name:bankname
      })
      if (withdrawList.res_code == 1) {   
        return {
          withdrawList: withdrawList
        }
      }else{
          console.log('====withdrawList====');
          console.log(withdrawList);
          console.log('====withdrawList====');
          return {
            withdrawList : withdrawList
          }
      }
    }

    //获取用户押题券所有订单列表
    async userAllList (token) {
      let alllist = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getUserOrderAllList',{
        token:token,
        is_exchange:1
      })
      if (alllist.res_code == 1) {   
        return {
          alllist: alllist
        }
      }else{
          console.log('====alllist====');
          console.log(alllist);
          console.log('====alllist====');
          return {
            alllist : alllist
          }
      }
    }

    //下载与发送邮箱
    async getMaterials (token,mode,id,email) {
      let getMaterials = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getMaterials',{
        token:token,
        mode:mode,
        version_id:id,
        email:email
      })
      if (getMaterials.res_code == 1) {   
        return {
          getMaterials: getMaterials
        }
      }else{
          console.log('====getMaterials====');
          console.log(getMaterials);
          console.log('====getMaterials====');
          return {
            getMaterials : getMaterials
          }
      }
    }

    //日志
    async getCodeLog (token,no) {
        let codeLog = await this.ctx.service.api.curlPost('exam_signup/api/v2/dealerActivation/getCodeLog',{
            token:token,
            no:no,
        })
        console.log('====getCodeLog====');
        console.log(codeLog);
        console.log('====getCodeLog====');
        if (codeLog.res_code == 1) {
            return {
                codeLog: codeLog
            }
        }else{

            return {
                codeLog : codeLog
            }
        }
    }


    async setLog(token,_event_name, _event_value, _event_args){
        let codeLog = await this.ctx.service.api.curlPost('exam_signup/api/v2/log/setLog',{
            token: token,
            event_name: _event_name,
            event_value: _event_value,
            event_args: _event_args == 0 ? "id=" + id : _event_args,
        })
        console.log('====getCodeLog====');
        console.log(codeLog);
        console.log('====getCodeLog====');
        if (codeLog.res_code == 1) {
            return {
                codeLog: codeLog
            }
        }else{

            return {
                codeLog : codeLog
            }
        }
    }
}

module.exports = Increments;