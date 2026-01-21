'use strict';

var path = require("path")
//静态数据
module.exports = {
    keys: 'tlw-wx-egg',
    HOST: "https://m.tledu100.com",
    tokenName: 'tl_m_id',
    tlmallToken:'tl_mall_token',
    security: {
        csrf: {
            enable: false,
        },
    },
    logger: {
        dir: path.join(__dirname, "../logs"),       //设置默认日志目录
    },
    //定时任务默认日志
    customLogger: {
        scheduleLogger: {
            // consoleLevel: 'NONE',
            file: path.join(__dirname, "../logs", "", 'egg-schedule.log'),
        },
    },
    view: {
        defaultViewEngine: 'ejs',
        ejs: {
            cache: true,
        }
    },
    //微信登录配置
    wxLogin: {
        //图书38套公众号
        tl38: {
            appid: "wxd39df45bb10eaba1",
            scope: "snsapi_userinfo",
        },
        tlbase: {
            appid: "wxd39df45bb10eaba1",
            scope: "snsapi_base",
        },
        lk: {
            // appid: "wx8e00a187a937157e",
            appid: "wx0701678664f955f7", //图书培优
            base: "snsapi_userinfo",
            scope: "snsapi_userinfo"
        },
        oauth: {
            host: "https://m.tledu100.com/oauth2/authorize_wx",
            base: "snsapi_userinfo",
            appid: "wxd39df45bb10eaba1",
            aeskey: "xgkjOAuthState"
        },
        chat: {
            appid: "wxa049489c3895cbe0",
            scope: "snsapi_login",
            host: "http://chat.xuege100.com",
        }
    },
    middleware: ['errorPage'],
    errorPage: {
        message: { res_code: "0", msg: "Internal Server Error", data: {} },
    },
    logrotator: {
        maxDays: 0                    // keep max days log files, default is `31`. Set `0` to keep all logs
    }
};
//中间键设置 error_page：控制404和500页面的跳转

//安全防范设置
