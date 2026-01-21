'use strict';

/** 
 * @param {Egg.Application} app - egg application
 */
module.exports = app => {
    const { router, controller, middleware } = app;//解构对象
    router.get('/', controller.home.index); //主页信息     
    router.get('/login_wx',controller.login.wx) //wx login
    //TODO:增加参数校验中间件，在登录之前
    //图书扫码兑换
    router.get('/q', middleware.loginWx(), controller.book.scanAuth); //图书扫码验证
    router.get('/q1', middleware.loginWx1(), controller.book.scanAuth); //图书扫码验证
    router.get('/yg/q', middleware.loginWx(), controller.book.scanAuth);//图书预购
    router.get('/exchange', middleware.loginWx(), controller.book.exchange) //课程帮用户兑换课程
    // 押题卷兑换
    router.get('/class_verify', middleware.loginWx(), controller.book.classVerify); 
    // router.get('/class_verify', controller.book.classVerify); 
    //扫码测评
    router.get('/t', controller.book.testing) //扫码测评     
    router.get('/s', controller.book.testSuccess) //扫码测评
    //联考排名查分
    router.get('/check_score', middleware.loginWx(), controller.checkScore.checkScore);//查分
    router.get('/score_rank', middleware.loginWx(), controller.checkScore.scoreRank);//查分
    router.get('/clear_token', controller.checkScore.clear_token);//清token
    //联考查询答案排名
    router.get('/lk/lk_check',  middleware.loginWx(), controller.checkScore.lkCheck);//查分 TODO微信登录
    //联考录入答案和查看分析包报告，跳转kcb
    // router.get('/lk/a_r',  middleware.loginWx(), controller.checkScore.answerReport);
    router.get('/lk/a_r', controller.checkScore.answerReport);
    router.get('/lk/a_r_info', middleware.loginWx(), controller.checkScore.answerInfo);
    router.get('/lk/lk_answer',  middleware.loginWx(), controller.checkScore.lkAnswer); //查询联考答案
    // 图书商城
    router.post('/tlmall/storeToken', controller.tlmall.storeToken);
    router.get('/tlmall/login', controller.tlmall.loginInfo);
    router.get('/tlmall/list', controller.tlmall.coursesList);
    router.get('/tlmall', controller.tlmall.newCoursesList);
    router.get('/tlmall/intro', controller.tlmall.intro);

    router.get('/tlmall/detail', controller.tlmall.goodsdetail);
    // 密卷相关
    router.get('/tlmall/private_paper/detail',middleware.loginWx(), controller.tlmall.getPrivatePaperdetail);
    router.post('/tlmall/private_paper/exchange_by_code',controller.tlmall.exchangeSecretPaperBuyCode)


    router.get('/tlmall/signup',  middleware.loginTk(), controller.tlmall.signupInfo);
    router.get('/tlmall/jd_cash', middleware.loginTk(), controller.tlmall.jdCash);  //京东兑换吗
    router.get('/tlmall/address', middleware.loginTk(), controller.tlmall.address);//登录拦截  middleware.loginTk(),
    router.get('/tlmall/order_list', middleware.loginTk(), controller.tlmall.orderList);//登录拦截
    router.get('/tlmall/order_detail', middleware.loginTk(), controller.tlmall.orderDetail);//登录拦截
    router.get('/tlmall/another_pay', controller.tlmall.anotherPay);
    router.get('/tlmall/check_detail', middleware.loginTk(), controller.tlmall.checkDetail);//登录拦截
    router.get('/tlmall/downloads', middleware.loginTk(), controller.tlmall.downloads);//登录拦截
    //  pc端聊天
    router.get('/chat_room', middleware.loginWx({ ...app.config.wxLogin.chat, loginType: 'pc' }), controller.chatRooms.chatRoomsIndex);
    //记录客户端异常日志
    router.post('/sce', controller.errorLog.setCatchError);
    //oauth登陆
    router.get('/oauth2/authorize_wx',middleware.loginTk(), controller.oauth2.authorize_wx1);//oauth微信登录版本
    //  王羽物理课
    router.get('/tlmall/wy_subject', controller.wy.news);
    router.get('/tlmall/wy_course', controller.wy.wy_course);
    router.get('/tlmall/wy_course_pc', controller.wy.wy_course_pc);
    //一对一课后评价
    router.get('/lesson_evaluation', controller.lessonEvaluation.evaluation);
    //班课课后评价
    router.get('/lesson_class_evaluation', controller.lessonEvaluation.class_evaluation);

    //经销商授权系统
    router.get('/ds',middleware.loginWx2(), controller.increment.increment) // 经销商授权
    router.get('/ts',middleware.loginWx2(), controller.increment.topic) // 用户首页
    router.get('/ns',middleware.loginWx2(), controller.increment.distributor) // 经销商提现
    router.get('/upgrade_sheet', controller.increment.upgrade)
    router.get('/exchange_card', controller.increment.exchanges)
    router.get('/resexchange_card', controller.increment.rechanges)
    router.get('/reactive', middleware.loginWx2(), controller.increment.reactive)
    router.get('/reservation', middleware.loginWx2(), controller.increment.reservation)
    router.get('/up', controller.increment.up)
    router.get('/yz', middleware.loginWx2(), controller.increment.newyz) // 公众号进入 有赞
    router.get('/cw', middleware.loginWx2(), controller.increment.cash)
    router.post('/setDealerInfo', controller.increment.setdealer)
    router.post('/getVersion', controller.increment.getversion)
    router.post('/dealActivation', controller.increment.activation)
    router.post('/checkChangeCode', controller.increment.checkcode)
    router.post('/changeVoucher', controller.increment.voucher)
    router.post('/callbackWxBase', controller.increment.wxbase)
    router.post('/exchangeCoupon', controller.increment.coupon)
    router.post('/bindcard', controller.increment.bindcard)
    router.post('/getDealerOrder', controller.increment.dealerorder)
    router.post('/addUserVolunteer', controller.increment.adduser)
    router.post('/getUserVolunteer', controller.increment.getvuser)
    router.post('/getUserOrderList', controller.increment.getorder)
    router.post('/getDealerReserveCardList', controller.increment.getDRList)
    router.post('/withdraw', controller.increment.withdraw)
    router.post('/getMaterials',controller.increment.getMaterials)
    //vue
    // router.get('/tlmalls',controller.tlmall.index)
    // 海报生成
    router.get('/makePostcard',middleware.loginWx2(),controller.postcard.index)
    router.post("/getOssSign",controller.oss.getOssSign)
    router.get('/flagbill',controller.postcard.flagbill)


    //2021押题卷新增
    router.get('/newts',middleware.loginWx2(), controller.increment.newtopic) // 用户首页
    router.get('/newexchange_card', controller.increment.newexchanges)
    router.get('/myorder',middleware.loginWx2(), controller.increment.myorderlist) // 用户首页

};
