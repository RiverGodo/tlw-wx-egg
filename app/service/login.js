const Service = require('egg').Service;
class LoginService extends Service {
  // 公众号和PC端 微信登录
  async wxLogin(type, origin,cookieTag) {
    const { ctx } = this;
    // 验证用户是否在微信登录了
    let url = '';
    switch (type) {
      case 'gzh':
        url = 'exam_signup/api/user/mWebWXLogin';
        break;
      case 'pc':
        url = 'exam_signup/api/user/pcWebWxLogin';
        break;
      case 'auth':
        url = 'exam_signup/api/v2/dealerAuth/wxLogin';
    }
    const login_data = await ctx.service.api.curlPost(url, {
      wx_code: ctx.query.code,
      origin,
      ip: ctx.ip || '0.0.0.0',
    });

    if (login_data.res_code == 1) {
      // 登录成功，设置cookie
      let ct = cookieTag?cookieTag:ctx.app.config.tokenName;
      ctx.cookies.set(ct, login_data.msg,
        {
          httpOnly: false,
          expires: new Date(Date.now() + 1000 * 3600 * 24 * 14),
        }
      );
    }
    return login_data;
  }
}
module.exports = LoginService;
