
const Controller = require('egg').Controller;

class Oauth2Controller extends Controller {
    async authorize_wx() {
        const { app, ctx } = this;
        let login_type = 'gzh'
        if (!ctx.query.code) {
            if (!ctx.query.client_id || !ctx.query.redirect_uri || ctx.query.response_type != "code" || !ctx.query.state) {
                ctx.status = 500;
                return app.config.errorPage.message.res_code = -10003
            }
            let info = ctx.query;
            //判断client_id是否合法
            let check_rs = await ctx.service.api.curlPost("user/api/oauth2/checkClient", {
                client_id: info.client_id,
                redirect_uri: info.redirect_uri
            })
            if (check_rs.res_code == 1) {
                //重定向url         
                let url = `${app.config.wxLogin.oauth.host}?client_id=${info.client_id}&redirect_uri=${info.redirect_uri}`;
                return ctx.redirect(ctx.helper.getWxLoginUrl(
                    app.config.wxLogin.oauth.appid,
                    app.config.wxLogin.oauth.base,
                    info.state,
                    url,
                    login_type
                ));
            } else {
                ctx.status = 500;
                return app.config.errorPage.message = check_rs;
            }
        } else {
            if (!ctx.query.client_id || !ctx.query.redirect_uri || !ctx.query.state) {
                ctx.status = 500;
                return app.config.errorPage.message.res_code = -10003
            }
            let login_data = await ctx.service.api.curlPost("user/api/oauth2/mWebWXLogin", {
                wx_code: ctx.query.code,
                ip: ctx.ip
            })
            if (login_data.res_code != 1) {
                ctx.status = 500;
                return app.config.errorPage.message = login_data;
            }
            let code_rs = await ctx.service.api.curlPost("user/api/oauth2/getCode", {
                client_id: ctx.query.client_id,
                token: login_data.msg.token
            })
            if (code_rs.res_code != 1) {
                ctx.status = 500;
                return app.config.errorPage.message = code_rs;
            }
            let redirect_url = `${ctx.query.redirect_uri}&code=${code_rs.msg.code}&state=${ctx.query.state}`;
            return ctx.redirect(redirect_url);
        }
    }
    //新版微信登录
    async authorize_wx1() {
        const { app, ctx } = this;
        if (!ctx.query.client_id || !ctx.query.redirect_uri || !ctx.query.state) {
            ctx.status = 500;
            return app.config.errorPage.message.res_code = -10003
        }
        let code_rs = await ctx.service.api.curlPost("user/api/oauth2/getCode", {
            client_id: ctx.query.client_id,
            token: ctx._token
        })
        if (code_rs.res_code != 1) {
            ctx.status = 500;
            return app.config.errorPage.message = code_rs;
        }
        let redirect_url = `${ctx.query.redirect_uri}&code=${code_rs.msg.code}&state=${ctx.query.state}`;
        return ctx.redirect(redirect_url);
    }
    //oauth手机号登录1
    async authorize_phone() {
        const { app, ctx } = this;
        let page_info = ctx.query;
        page_info.ip = ctx.ip;
        //判断client_id是否合法
        let check_rs = await ctx.service.api.curlPost("user/api/oauth2/checkClient", {
            client_id: page_info.client_id,
            redirect_uri: page_info.redirect_uri
        })
        //client无效
        if (check_rs.res_code != 1) {
            ctx.status = 500;
            app.config.errorPage.message = check_rs;
            return;
        }
        return this.ctx.render('oauth-login',page_info);
    }
}

module.exports = Oauth2Controller;
