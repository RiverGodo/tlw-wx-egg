const Controller = require('egg').Controller;
const moment = require('moment')
class TlmallController extends Controller {
    //联考报名，介绍页
    constructor(ctx) {
        super(ctx);
        this.page_info = {
            code: ctx.query.code ? ctx.query.code : "test",
            sale_id: ctx.query.sale_id ? ctx.query.sale_id : 1,
            origin: ctx.query.o ? ctx.query.o : "",
            invitation_code: ctx.query.invitation_code ? ctx.query.invitation_code : "",
            exam_id: ctx.query.exam_id ? ctx.query.exam_id : '',
            out_trade_no: ctx.query.out_trade_no ? ctx.query.out_trade_no : '',
            pay_for_another_id: ctx.query.pay_for_another_id ? ctx.query.pay_for_another_id : '',
            url: ctx.app.config.HOST + ctx.originalUrl,
            address_origin: ctx.query.address_origin ? ctx.query.address_origin : '',
            receiving_info_id: ctx.query.receiving_info_id ? ctx.query.receiving_info_id : '',
            address: ctx.query.address ? decodeURI(ctx.query.address) : '',
            address_name: ctx.query.address_name ? decodeURI(ctx.query.address_name) : '',
            address_phone: ctx.query.address_phone ? decodeURI(ctx.query.address_phone) : '',
            order_id: ctx.query.order_id ? ctx.query.order_id : '',
            payother: ctx.query.payother ? ctx.query.payother : '',
            exam_count: ctx.query.exam_count ? ctx.query.exam_count : '',
            subject_id: ctx.query.subject_id ? ctx.query.subject_id : '',
            pt: 'wap',
            token: ctx.cookies.get(ctx.app.config.tlmallToken) ? ctx.cookies.get(ctx.app.config.tlmallToken) : ''
        }
        this.order_info = {
            token: this.page_info.token,
            exam_id: ctx.query.exam_id ? ctx.query.exam_id : '',
            origin: ctx.query.o ? ctx.query.o : "",
            pt: 'wap'
        }
        this.login_url = ctx.app.config.HOST + ctx.url
        //验证是在微信内浏览器还是qq浏览器内
        this.page_info.pt = ctx.helper.loginWay(ctx.headers['user-agent'])
        this.order_info.pt = ctx.helper.loginWay(ctx.headers['user-agent'])
    }
    // 商品说明页1
    async intro() {
        const { ctx, app } = this;
        let exam_id = parseInt(this.page_info.exam_id)
        if (exam_id == 11) {
            return ctx.render('intro/intro', this.page_info);
        }
        else if (exam_id >= 28 && exam_id <= 30) {
            return ctx.render('intro/sq_intro', this.page_info);
        }
        else if (exam_id >= 31 && exam_id <= 35) {
            return ctx.render('intro/sq_intro_five', this.page_info);
        }
        else if (exam_id == 41) {
            return ctx.render('intro/py_book_intro', this.page_info);
        }
        else {
            ctx.status = 500;
            return app.config.errorPage.message.res_code = -10002
        }
    };
    // 商品列表页1
    async coursesList() {
        const token = this.ctx.query.token ? this.ctx.query.token : ""
        let exam_list = await this.service.tlmall.getExamList(token);
        if (exam_list.res_code == 1) {
            this.page_info['exam_list'] = exam_list.data;
            return this.ctx.render('total/coursesList', this.page_info);
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = exam_list.res_code
        }
    };
    // 新商品列表页1
    async newCoursesList() {
        const token = this.ctx.query.token ? this.ctx.query.token : ""
        const tl_service = this.ctx.service.tlmall
        const [presell_list, group_list, recommend_list, BannerList] = await Promise.all([
            tl_service.getExamListByType(token, 2),
            tl_service.getExamListByType(token, 3),
            tl_service.getExamListByType(token, 1),
            tl_service.getBannerList(token)
        ]);
        if (presell_list.res_code == 1 && group_list.res_code == 1 && recommend_list.res_code == 1 && BannerList.res_code == 1) {
            let exam_list = [];
            if (presell_list.data.length > 0) {
                let exam_json = {
                    type: 2,
                    list: presell_list.data
                }
                exam_list.push(exam_json)
            }
            if (group_list.data.length > 0) {
                let exam_json = {
                    type: 3,
                    list: group_list.data
                }
                exam_list.push(exam_json)
            }
            if (recommend_list.data.length > 0) {
                let exam_json = {
                    type: 1,
                    list: recommend_list.data
                }
                exam_list.push(exam_json)
            }
            this.page_info['BannerList'] = [];
            if (BannerList.data.length > 0) {
                this.page_info['BannerList'] = BannerList.data;
            }
            this.page_info['exam_list'] = exam_list;
            return this.ctx.render('total/newcoursesList', this.page_info);
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10000
        }
    };
    // 商品详情页1
    async goodsdetail() {
        if (!this.ctx.query.exam_id || !this.ctx.query.sale_id) {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10003
        }

        if(this.ctx.query.exam_id == 134 || this.ctx.query.exam_id == 135 || this.ctx.query.exam_id == 136){
            let query = this.ctx.query
            this.ctx.redirect(`/tlmall/private_paper/detail?exam_id=${query.exam_id}&sale_id=${query.sale_id}`)
            return
        }

        let exam_share_info = await this.service.tlmall.getExamShareInfo(this.page_info.exam_id)   //微信分享
        this.page_info['wx_share'] = {
            share_title: "",
            share_desc: "",
            share_img_url: ""
        }
        if (exam_share_info.res_code == 1) {
            this.page_info['wx_share'] = exam_share_info.data
        }
        this.page_info['jd_show'] = ""
        if (this.page_info.exam_id == 102 || this.page_info.exam_id == 69) {
            this.page_info['jd_show'] = "jd"
        }
        if (this.page_info.sale_id == '0') {
            this.page_info.sale_id = 1
        }
        return this.ctx.render('total/goodsDetail', this.page_info);
        
    };
    // 获取密卷详情
    async getPrivatePaperdetail(){
        let query = this.ctx.query
        if (!query.exam_id || !query.sale_id) {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10003
        }

        let token = this.ctx._token
        let result = {}
        let userInfoResult = await this.ctx.service.chatRoom.getUserInfo(token)
        if(userInfoResult.userInfo.res_code === 1){
            result.userInfo = userInfoResult.userInfo.msg
        }
        let privatePaperdetailResult = await this.ctx.service.tlmall.getSecretPaperDetail(+query.exam_id,token)
        if(privatePaperdetailResult.res_code === 1){
            let now = new Date().getTime()
            let exchange_time = new Date(privatePaperdetailResult.data.exchange_time).getTime()
            if(now>=exchange_time){
                privatePaperdetailResult.data.can_exchange = 1
            }else{
                privatePaperdetailResult.data.can_exchange = 0
            }
            privatePaperdetailResult.data.exchange_date =
             moment(privatePaperdetailResult.data.exchange_time).format("M月DD日")
            // privatePaperdetailResult.data.is_exchange = 0
            result.privatePaperdetail = privatePaperdetailResult.data
            console.log(`result.privatePaperdetail`)
            console.log(result.privatePaperdetail)
        }
        return this.ctx.render('total/private_paper', result);
    }
    // 兑换码兑换密卷
    async exchangeSecretPaperBuyCode(){
        let params = this.ctx.params
        console.log(params)
        let userInfoResult = await this.ctx.service.tlmall.exchangeSecretPaperBuyCode()
    }
    // 用户地址列表页1
    async address() {
        const token = this.ctx._token;
        let addr_list = await this.service.tlmall.getAddrList(token);
        if (addr_list.res_code == -10005) {
            return this.ctx.redirect('/tlmall/login?' + this.login_url)
        }
        if (addr_list.res_code == 1) {
            let addr_json = {}
            this.page_info['addr_list'] = ""
            this.page_info['selected_addr'] = ""
            let vm = this
            if (this.page_info.receiving_info_id) {
                addr_list.data.forEach(function (item) {
                    if (item.id == vm.page_info.receiving_info_id) {
                        addr_json['name'] = item.name;
                        addr_json['phone'] = item.phone;
                        addr_json['user_address'] = item.user_address;
                        addr_json['code_address'] = item.code_address;
                    }
                })
                this.page_info['selected_addr'] = addr_json
            } else {
                this.page_info.addr_list = addr_list.data
            }
            return this.ctx.render('total/address', this.page_info)
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = addr_list.res_code
        }
    };
    // 用户登陆页1
    async loginInfo() {
        const { app, ctx } = this;
        let ua = ctx.headers['user-agent'].toLowerCase();
        this.page_info['login_name'] = "登录"
        if (ua.match(/MicroMessenger/i) == "micromessenger") {
            this.page_info['login_name'] = "验证"
        }
        if (ua.match(/MicroMessenger/i) == "micromessenger" && !ctx.query.code) {

            //如果不存在code，则跳转微信登陆  
            return ctx.redirect(ctx.helper.getWxLoginUrl(
                app.config.wxLogin.lk.appid,
                app.config.wxLogin.lk.base,
                'signup',
                app.config.HOST + ctx.originalUrl,
                'gzh'
            ));
        }
        this.page_info['host'] = app.config.HOST
        return this.ctx.render('total/login', this.page_info);
    };
    // 订单详情页1
    async orderDetail() {
        const token = this.ctx._token;
        const tl_service = this.ctx.service.tlmall
        const [order_detail, exam_link] = await Promise.all([
            tl_service.getOrderDetail(this.page_info.order_id, token),
            tl_service.getExamLink(this.page_info.order_id, token),
        ]);

        if (-10005 == order_detail.res_code) {
            return this.ctx.redirect('/tlmall/login?' + this.login_url)
        }
        if (order_detail.res_code == 1) {
            this.page_info['qq_url'] = ''
            this.page_info['showQun'] = ''
            if (exam_link.res_code != 1) {
                this.page_info.showQun = 'hide'
            } else if (exam_link.res_code == 1) {
                this.page_info.qq_url = exam_link.data.url
            }
            this.page_info['orderInfo'] = order_detail.data.order_json
            return this.ctx.render('total/order_detail', this.page_info)
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10012
        }
    };
    // 订单列表页1
    async orderList() {
        const token = this.ctx._token;
        let user_info = await this.service.tlmall.getUserInfo(token, "orderList");

        if (-10005 == user_info.res_code) {
            return this.ctx.redirect('/tlmall/login?' + this.login_url)
        }
        if (user_info.res_code == 1) {
            this.order_info['user_info'] = user_info.data.user_json;
            console.log("========= order_info =====================");
            console.log(this.order_info);
            console.log('');
            console.log( this.order_info.user_info.userInfo.order_info );
            console.log("========= order_info  END  =====================");
            return this.ctx.render('total/orderList', this.order_info)
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10012
        }

    };
    //1
    async checkDetail() {
        return this.ctx.render('total/checkDetail', this.order_info)
    };
    // 代付订单页1
    async anotherPay() {
        if (!this.ctx.query.exam_id || !this.ctx.query.pay_for_another_id) {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10003
        }
        const tl_service = this.ctx.service.tlmall
        const [pay_for_another, exam_share_info] = await Promise.all([
            tl_service.getPayForAnotherInfo(this.page_info.pay_for_another_id),
            tl_service.getExamShareInfo(this.page_info.exam_id),
        ]);
        this.page_info['wx_share'] = {
            share_title: "",
            share_desc: "",
            share_img_url: ""
        }
        if (pay_for_another.res_code == 1) {
            this.page_info['wx_share'] = exam_share_info.data
            this.page_info['payAnother'] = pay_for_another.data.pay_json
            this.page_info['pay_type'] = 2
            if (this.page_info.pt == 'wechat') {
                this.page_info.pay_type = 1;
            } else if (this.page_info.pt == 'qq') {
                this.page_info.pay_type = 3;
            }
            return this.ctx.render('total/anotherPay', this.page_info)
        } else if (pay_for_another.res_code == -1 && this.page_info.out_trade_no) {   //支付宝成功之后的页面伪数据
            this.page_info['payAnother'] = {
                "examDetail":
                {
                    "title": "",
                    "realname": "",
                    "original_price": this.ctx.query.original_price,
                    "titleImg": this.ctx.query.titleImg,
                },
                "exam_count": this.ctx.query.exam_count,
                "user_id": this.ctx.query.user_id,
                "my_invitation_code": "",
                "state": ""
            }
            this.page_info['wx_share'] = exam_share_info.data
            this.page_info['pay_type'] = 0
            return this.ctx.render('total/anotherPay', this.page_info)
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code = -10009
        }
    };
    //登陆后存储token到本地1
    async storeToken() {
        const { ctx } = this;
        ctx.cookies.set(ctx.app.config.tlmallToken, ctx.request.body.token,
            {
                httpOnly:false,
                expires: new Date(Date.now() + 1000 * 3600 * 24 * 14),
            }
        );

        console.log("Token Name：" +ctx.app.config.tlmallToken);
        console.log("body Token：" +ctx.request.body.token);
        console.log( "COOKIE Token：" + ctx.cookies.get( ctx.app.config.tlmallToken ) );

        // if( !ctx.cookies.get(ctx.app.config.tlmallToken) ){
        //     ctx.body = { res_code: 0 }
        // }else{
            ctx.body = { res_code: 1 }
        // }
    };
    //图书下载页面1
    async downloads() {
        const { ctx } = this;
        let token = this.ctx._token;
        const download_url = await ctx.service.tlmall.getExamDownloadUrl(ctx.query.order_id, token)
        if (-10005 == download_url.res_code) {                     //判断token是否过期
            return this.ctx.redirect('/tlmall/login?' + this.login_url)
        }
        if (download_url.res_code == 1) {
            if (download_url.data.length != 0) {
                this.page_info['download_url'] = download_url.data
            } else {
                this.page_info['download_url'] = [
                    {
                        download_url: "",
                        subject_name: "",
                        show: "no"
                    }
                ]
            }
        } else {
            this.page_info['download_url'] = [
                {
                    download_url: "",
                    subject_name: "",
                    show: "no"
                }
            ]
        }
        return this.ctx.render('total/downloads', this.page_info)
    };
    //京东兑换页1
    async jdCash() {
        const { app, ctx } = this;
        let token = this.ctx._token;
        if (!ctx.query.exam_id || !ctx.query.sale_id) {
            ctx.status = 500;
            return app.config.errorPage.message.res_code = -10003
        }
        const tl_service = ctx.service.tlmall
        const [user_info, exam_share_info] = await Promise.all([
            tl_service.getUserInfo(token, "signupInfo"),
            tl_service.getExamShareInfo(ctx.query.exam_id)                //判断token是否过期
        ]);

        console.log("============ user_info ==============");
        console.log(user_info);
        console.log("============ user_info   END  ==============");

        if (-10005 == user_info.res_code) {                     //判断token是否过期
            return this.ctx.redirect('/tlmall/login?' + this.login_url)
        }
        this.page_info['wx_share'] = exam_share_info.data
        return this.ctx.render('total/jd-cash', this.page_info);
    };
    //订单支付页1
    async signupInfo() {
        const { app, ctx } = this;
        let token = this.ctx._token;
        if (!ctx.query.exam_id || !ctx.query.sale_id) {
            ctx.status = 500;
            return app.config.errorPage.message.res_code = -10003
        }

        if (this.page_info.out_trade_no) {
            let pay_ingo = await ctx.service.tlmall.zfbPaySucess(this.page_info.out_trade_no, token)
            if (pay_ingo.res_code == 1) {
                return ctx.redirect("/tlmall/order_list");
            } else {
                this.ctx.status = 500;
                return this.app.config.errorPage.message.res_code = -10009
            }
        }
        const tl_service = ctx.service.tlmall
        const ctx_post = this.page_info
        const receiving_id = this.page_info.receiving_info_id
        const [user_info, exam_share_info, exam_detail] = await Promise.all([
            tl_service.getUserInfo(token, "signupInfo"),
            tl_service.getExamShareInfo(ctx_post.exam_id),
            tl_service.getExamDetail(ctx_post.exam_id, ctx_post.sale_id, ctx_post.exam_count, ctx_post.subject_id, token)
        ]);
        if ((-10005 == user_info.res_code) || (-10005 == exam_detail.res_code)) {
            return this.ctx.redirect('/tlmall/login?' + this.login_url)
        }
        if (user_info.res_code == 1 && exam_detail.res_code == 1) {
            let vm = this
            this.page_info['user_info'] = user_info.data.user_json

            console.log("============== exam_detail ===========");
            console.log(exam_detail.data);
            console.log("");
            console.log(exam_detail.data.exam_json);
            console.log("=============== exam_detail  END ===========");

            if (exam_detail.data.exam_json.show.showaddress && this.page_info.receiving_info_id) {               //地址页面返回默认地址筛选
                let user_addr = await tl_service.getUserAddr(token)
                user_addr.data.forEach(function (item) {
                    if (item.id == receiving_id) {
                        vm.page_info.user_info.userInfo.address = item.address
                        vm.page_info.user_info.user_addrInfo.real_name = item.name
                        vm.page_info.user_info.user_addrInfo.phone = item.phone
                    }
                })
            }
            this.page_info['wx_share'] = {
                share_title: "",
                share_desc: "",
                share_img_url: ""
            }
            this.page_info['exam_detail'] = exam_detail.data.exam_json;
            this.page_info['wx_share'] = exam_share_info.data
            this.page_info['address_name'] = this.ctx.query.address_name ? this.ctx.query.address_name : '';
            this.page_info['address_phone'] = this.ctx.query.address_phone ? this.ctx.query.address_phone : '';
            this.page_info['pay_type'] = 2;
            
            if (this.page_info.pt == 'wechat') {
                this.page_info.pay_type = 1;
            }
            else if (this.page_info.pt == 'qq') {
                this.page_info.pay_type = 3;
            }

            this.page_info['jd_cash'] = ""
            if (this.ctx.query.jd_code && this.ctx.query.jd_code.length == 10) {
                this.page_info['jd_cash'] = this.ctx.query.jd_code
            }
            if (this.page_info.sale_id == '0') {
                this.page_info.sale_id = 1
            }

            console.log("============== console.log(this.page_info); ===========");
            console.log(this.page_info);
            console.log("=============== console.log(this.page_info);  END ===========");
            return this.ctx.render('total/signup', this.page_info);
        } else {
            this.ctx.status = 500;
            return this.app.config.errorPage.message.res_code =  -10012
        }
    };
    //vue单页
    async index() {
        const { ctx } = this;
        await ctx.render('tlmall/index');
    }
}

module.exports = TlmallController;

