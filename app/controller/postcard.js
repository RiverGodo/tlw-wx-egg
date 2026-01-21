'use strict';
const Controller = require('egg').Controller;
class PostcardController extends Controller {
  async index() {
    const { ctx, app } = this;
    if (!ctx.cookies.get(ctx.app.config.tokenName)) {
      const tokenInfo = await ctx.service.login.wxLogin('auth', 'festival_activitie');
      var tokens = tokenInfo.msg;
    } else {
      var tokens = ctx.cookies.get(ctx.app.config.tokenName);
    }
    const userInfo = await ctx.service.increment.getUserInfo(tokens, '', 1);
    if (userInfo.userInfo.res_code !== 1) {
      await ctx.render('error', userInfo.userInfo.msg);
      return;
    }
    const userInfoData = userInfo.userInfo.data.user_info;
    userInfoData.pt = ctx.helper.loginWay(ctx.headers['user-agent']);
    console.dir(userInfoData.avatar_url);
    await ctx.render('postcard/postcard', { userInfoData });
  }
  async flagbill() {
      const {
        ctx
    } = this;
    return await ctx.render('postcard/flagbill', {})
  }
}

module.exports = PostcardController;
