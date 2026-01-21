const Controller = require('egg').Controller;
class LoginController extends Controller {
    //wx login
    async wx() {
        //解构对象
        const { ctx, app ,logger} = this;
        if (!ctx.query.code || ctx.query.code == '' || !ctx.query.state) {
            ctx.status = 500;
            app.config.errorPage.message = -10004;
            return;
        }
        const { login_type, state, return_url } = ctx.query;
        //wx登录
        let tokenInfo = await ctx.service.login.wxLogin(login_type, decodeURIComponent(state));
        logger.warn('LoginController', tokenInfo);

        if (tokenInfo.res_code != 1) {
            return;
        }
        ctx._token = tokenInfo.msg;
        ctx.redirect(decodeURIComponent(return_url));
    }
}

module.exports = LoginController;
