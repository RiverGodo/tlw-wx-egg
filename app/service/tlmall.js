const Service = require('egg').Service;

class TlmallService extends Service {
    //获取商品列表
    async getExamList(_token) {
        let exam_list = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getExamList', {
            token: _token
        })
        return exam_list
    }
    //新获取商品列表
    async getExamListByType(_token, _type) {
        let exam_list = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getExamListByType', {
            token: _token,
            type: _type
        })
        return exam_list
    }
    //获取banner图
    async getBannerList(_token, _type) {
        let exam_list = await this.ctx.service.api.curlPost('exam_signup/api/v2/banner/getBannerList', {
            token: _token
        })
        return exam_list
    }
    //获取微信分享信息
    async getExamShareInfo(_exam_id) {
        let exam_share_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getExamShareInfo', {
            exam_id: _exam_id
        })
        return exam_share_info;
    }
    // 获取课程详细信息
    async getExamDetail(_exam_id, _sale_id, _exam_count, _subject_id, _token) {
        let exam_detail = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getExamDetail', {
            token: _token,
            exam_id: _exam_id,
            sale_id: _sale_id,
            exam_count: _exam_count,
            subject_id: _subject_id
        })
        if (exam_detail.res_code == 1) {
            let tmp_data = exam_detail.data;
            let exam_json = {
                show: {
                    showaddress: false, //收货地址
                    showprice: true,
                    showUserInfo: false,
                    showname: false,
                    showqq: false,
                    showemail: false,
                    showphone: false,
                    showSubject: false,  //学科
                    show_exam_type: false,  //选择试卷类型
                    show_area: false,  //你的所在地区
                    show_wx_nickname: false,
                },
                examDetail: {},
                payMode: {
                    pay: '购买优惠：',
                }
            }

            console.log("============== tmp_data ===========");
            console.log(tmp_data);
            console.log("=============== tmp_data  END ===========");

            exam_json['state'] = tmp_data.state
            exam_json.show.showprice = (tmp_data.single_original_price == tmp_data.single_price) ? false : true;
            exam_json.show.showaddress = tmp_data.has_address == 1 ? true : false;
            let user_input = 0
            tmp_data.user_info.forEach(function (item) {
                if (item == "realname") {
                    exam_json.show.showname = true;
                    user_input++
                }
                if (item == "qq") {
                    exam_json.show.showqq = true;
                    user_input++
                }
                if (item == "phone") {
                    exam_json.show.showphone = true;
                    user_input++
                }
                if (item == "email") {
                    exam_json.show.showemail = true;
                    user_input++
                }
                if (item == "exam_subjects") {
                    exam_json.show.show_exam_type = true;
                }
                if (item == "area") {
                    exam_json.show.show_area = true;
                }
                if (item == "wx_nickname") {
                    exam_json.show.show_wx_nickname = true;
                    user_input++
                }
            })

            console.log("============== exam_json ===========");
            console.log(exam_json);
            console.log("=============== exam_json  END ===========");

            if (user_input > 0) {
                exam_json.show.showUserInfo = true;
            }
            tmp_data.subject_id_arr.forEach(function (item) { //展示当前选中的学科
                if (item.subject_id == _subject_id) {
                    exam_json['subject_name'] = item.subject_name
                    exam_json.show.showSubject = true;
                }
            })
            exam_json.examDetail['title'] = tmp_data.exam_name;
            exam_json.examDetail['titleImg'] = tmp_data.img_url == '' ? '' : tmp_data.img_url;
            exam_json.examDetail['price'] = tmp_data.price;
            exam_json.examDetail['single_price'] = tmp_data.single_price;
            exam_json.examDetail['single_original_price'] = tmp_data.single_original_price;
            exam_json.examDetail['original_price'] = tmp_data.original_price;
            exam_json.examDetail['exam_detail'] = tmp_data.description.trim();
            exam_json.examDetail['type'] = tmp_data.type;
            exam_json.payMode['yhmoney'] = tmp_data.save_money;
            exam_json.payMode['sale_desc'] = tmp_data.sale_desc;
            return { res_code: 1, data: { exam_json: exam_json } };
        } else {
            return exam_detail
        }
    }
    //获取用户订单详情信息
    async getOrderDetail(_order_id, _token) {
        let order_order_detail = await this.ctx.service.api.curlPost('exam_signup/api/v2/order/getOrderDetail', {
            order_id: _order_id,
            token: _token
        })

        if (order_order_detail.res_code == 1) {
            let order_detail = order_order_detail.data
            let order_json = {

            }
            order_json['order_title'] = order_detail.exam_name;
            order_json['shareMoney'] = order_detail.share_income;
            order_json['my_invitation_code'] = order_detail.invitation_code;
            order_json['order_title_img'] = (order_detail.img_url == '') ? '' : order_detail.img_url;
            order_json['exam_count'] = order_detail.exam_count;
            order_json['original_price'] = order_detail.order_price + order_detail.save_money;
            order_json['price'] = order_detail.order_price;
            order_json['phone'] = order_detail.phone;
            order_json['ex_code'] = order_detail.ex_code;
            order_json['realname'] = order_detail.realname;
            order_json['order_id'] = order_detail.order_id;
            order_json['money'] = order_detail.save_money;
            order_json['type'] = order_detail.type;
            order_json['exam_type'] = order_detail.exam_type;
            order_json['sale_id'] = order_detail.sale_id;
            order_json['exam_id'] = order_detail.exam_id;
            order_json['share_title'] = order_detail.share_title;
            order_json['share_desc'] = order_detail.share_desc;
            order_json['share_img_url'] = order_detail.share_img_url;
            order_json['state'] = order_detail.state;
            order_json['create_time'] = order_detail.create_time;
            if (order_detail.user_info) {
                order_json['GCT_type'] = order_detail.user_info.GCT_type;
                if(Array.isArray(order_detail.user_info.subject_arr) ){
                    order_detail.user_info.subjects = order_detail.user_info.subject_arr.join();
                }else{
                    order_detail.user_info.subjects = order_detail.user_info.subject_arr;
                }
                // order_detail.user_info.subjects = order_detail.user_info.subject_arr.join();
                order_json['user_info'] = order_detail.user_info;
            }

            if (order_detail.pay_type == 1) {
                order_json['pay_type'] = '微信'
            } else if (order_detail.pay_type == 2) {
                order_json['pay_type'] = '支付宝'
            } else if (order_detail.pay_type == 3) {
                order_json['pay_type'] = 'qq'
            }
            order_json['address'] = order_detail.receiving_info ? order_detail.receiving_info.address : '';
            order_json['express_no'] = order_detail.receiving_info ? order_detail.receiving_info.express_no : '';

            return { res_code: 1, data: { order_json: order_json } };
        } else {
            return order_order_detail;
        }
    }
    //获取用户所有地址
    async getUserAddr(_token) {
        let addr_list = await this.ctx.service.api.curlPost('exam_signup/api/v2/receiving_info/getReceivingInfoList', {
            token: _token
        })
        return addr_list;
    }
    // 获取链接信息
    async getExamLink(_order_id, _token) {
        let exam_link = await this.ctx.service.api.curlPost('exam_signup/api/v2/order/getExamLink', {
            order_id: _order_id,
            token: _token
        })
        return exam_link;
    }
    // 获取用户地址列表
    async getAddrList(_token) {
        let addr_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/receiving_info/getReceivingInfoList', {
            token: _token
        })
        return addr_info;
    }
    // 代付页详情
    async getPayForAnotherInfo(_pay_for_another_id) {
        let pay_for_another_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getPayForAnotherInfo', {
            pay_for_another_id: _pay_for_another_id
        })
        if (pay_for_another_info.res_code == 1) {
            let pay_another = pay_for_another_info.data
            let pay_json = {
                examDetail: {}
            }
            pay_json.examDetail['title'] = pay_another.exam_name
            pay_json.examDetail['realname'] = pay_another.realname
            pay_json.examDetail['original_price'] = pay_another.order_price
            pay_json.examDetail['titleImg'] = pay_another.img_url == '' ? '' : pay_another.img_url;
            pay_json['exam_count'] = pay_another.exam_count;
            pay_json['user_id'] = pay_another.user_id;
            pay_json['my_invitation_code'] = pay_another.invitation_code;
            pay_json['state'] = pay_another.state;
            return { res_code: 1, data: { pay_json: pay_json } };
        } else {
            return pay_for_another_info
        }

    }
    //获取用户联考信息
    async getUserLkInfo(_token) {
        let user_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/nceeQuery/getUserInfo', {
            token: _token
        })
        if (user_info.res_code == 1) {
            user_info.data.is_user = true;   //是否存在用户全部信息
            user_info.data.show_phone = !user_info.data.has_phone;  //是否展示验证手机号模块
        } else {
            user_info.res_code = 1
            user_info.data = {}
            user_info.data.show_phone = false;
            user_info.data.is_user = false;
        }
        user_info.data.pt = 'wechat';
        return user_info;
    }
    //获取用户订单信息或者基本信息
    async getUserInfo(_token, _scheme) { //_scheme参数，根据controller传来的参数不同计划不同的条件
        let exam_detail = await this.ctx.service.api.curlPost('exam_signup/api/v2/user/getUserInfo', {
            token: _token
        })

        if (exam_detail.res_code == 1) {
            var tmp_data = exam_detail.data;
            let user_json = {
                userInfo: {
                    order_info: [],
                },
                user_addrInfo: {}
            }
            user_json.userInfo['realname'] = tmp_data.user_info.realname;
            user_json.userInfo['phone'] = tmp_data.user_info.phone;
            if (_scheme == "orderList") {
                user_json.userInfo['total_money'] = tmp_data.share_money_info.total_money;
                user_json.userInfo['count'] = tmp_data.share_money_info.total_count;
                console.log("========= tmp_data.order_info[0] =====================");
                console.log(tmp_data.order_info[0]);
                console.log("========= tmp_data.order_info[0]  END  =====================");
                for (let i = 0; i < tmp_data.order_info.length; i++) {
                    let more ={}
                    let subject = "";
                    try {
                        more = JSON.parse(tmp_data.order_info[i].more);
                    } catch (error) {

                    }

                    if(more.hasOwnProperty('select_version') &&  more.select_version== "全国卷" ){
                        if(more.hasOwnProperty('project') ){
                            if(Array.isArray(more.project) ){
                                subject = more.project.join();
                            }else{
                                subject = more.project;
                            }
                            console.log( '学科：'+ subject);
                        }
                    }else{
                        if(more.hasOwnProperty('subject_arr') ){
                            if(Array.isArray(more.subject_arr) ){
                                subject = more.subject_arr.join();
                            }else{
                                subject = more.subject_arr;
                            }
                            console.log( '科目：'+ subject);
                        }
                    }




                    let order_json = {
                        exam_count: tmp_data.order_info[i].exam_count,
                        exam_name: tmp_data.order_info[i].exam_name,
                        subject: subject,
                        order_price: tmp_data.order_info[i].order_price,
                        state: tmp_data.order_info[i].state,
                        order_id: tmp_data.order_info[i].order_id,
                    }
                    user_json.userInfo.order_info.push(order_json)
                }
            }
            if (_scheme == "signupInfo") {
                let user_info = tmp_data.user_info
                user_json.userInfo['email'] = user_info.email ? user_info.email : '';
                user_json.userInfo['qq'] = user_info.qq ? user_info.qq : '';
                user_json.userInfo['wx_nickname'] = user_info.wx_nickname ? user_info.wx_nickname : '';
                user_json['user_id'] = user_info.user_id ? user_info.user_id : '';
                user_json.userInfo['address'] = user_info.address ? user_info.address : '';
                user_json['my_invitation_code'] = user_info.default_receiving_info.id ? user_info.default_receiving_info.id : '';
                user_json['receiving_info_id'] = user_info.default_receiving_info_id ? user_info.default_receiving_info_id : '';
                user_json.user_addrInfo['realname'] = user_info.default_receiving_info.name ? user_info.default_receiving_info.name : '';
                user_json.user_addrInfo['phone'] = user_info.default_receiving_info.phone ? user_info.default_receiving_info.phone : '';
            }
            return { res_code: 1, data: { user_json: user_json } }
        } else {
            this.logger.warn('getUserInfo', _token, exam_detail);
            return exam_detail;
        }
    }
    // 支付宝支付成功之后返回
    async zfbPaySucess(_order_id, _token) {
        let zfb_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getOrder', {
            order_id: _order_id,
            token: _token
        })
        return zfb_info;
    }
    // 获取下载链接
    async getExamDownloadUrl(_order_id, _token) {
        let zfb_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/order/getExamDownloadUrl', {
            order_id: _order_id,
            token: _token
        })
        return zfb_info;
    }
    // 支付宝支付成功之后返回（代付）
    async zfbPaySucessDf(_order_id, _user_id) {
        let zfb_info = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getAnotherOrder', {
            order_id: _order_id,
            user_id: _user_id
        })
        return zfb_info;
    }

    /**     密卷相关     */
    async getSecretPaperDetail(exam_id,token){
        let result = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getSecretPaperDetail', {
            exam_id,
            token
        })
        return result;
    }

    async exchangeSecretPaperBuyCode(params){
        
        console.log(params)
        // let result = await this.ctx.service.api.curlPost('exam_signup/api/v2/exam/getSecretPaperDetail', {
        //     exam_id,
        //     token
        // })
        return params;
    }

}
module.exports = TlmallService;