/**
 * @author wsq
 * @date 2019-01-29 18:59:13
 * 作用：微信登录中间件，支持gzh和pc登录
 * @param {Number} [appid] appid,默认tl38套公众号
 * @param {String} [scope] scope,默认tl38套公众号
 * @param {Boolean} [onlyWx] 是否只在微信环境下才触发
 * @param {String} [loginType] 登录类型，默认为gzh
 */
module.exports = options => {
  return async function loginWxTlmall(ctx, next) {
    //只在wx环境下进行wx登录
    if (options && options.onlyWx && ctx.helper.loginWay(ctx.headers['user-agent']) != 'wechat') {
      await next();
      return;
    }
    let appid = ctx.app.config.wxLogin.tl38.appid;
    //设置appid
    if (options && options.appid) {
      appid = options.appid;
    }
    let scope = ctx.app.config.wxLogin.tl38.scope;
    //设置scope
    if (options && options.scope) {
      scope = options.scope;
    }
    let login_type = 'gzh';
    //设置登录类型
    if (options && options.loginType == 'pc') {
      login_type = options.loginType
    }
    let state = ctx.path;
    let token = ctx.cookies.get(ctx.app.config.tlmallToken);
    //不存在token，则触发wx登录
    if (!token) {
      if (!ctx.query.code || ctx.query.code == '') {
        let url = ctx.app.config.HOST + ctx.originalUrl;
        if (options && options.loginType == 'pc') {
          url = 'http://chat.xuege100.com' + ctx.originalUrl;
        }
        let redirect_uri = ctx.helper.getWxLoginUrl(
          appid,
          scope,
          state,
          url,
          login_type
        );
        ctx.redirect(redirect_uri);
        return;
      }
      //wx登录
      let tokenInfo = await ctx.service.login.wxLogin(login_type, ctx.path,ctx.app.config.tlmallToken);
      //code失效，提示重新登录
      if (tokenInfo.res_code != 1) {
        //code重复，去掉code刷新页面
        if (tokenInfo.res_code == -4) {
          let queryStr = "";
          for (const k of Object.keys(ctx.query)) {
            if (k == 'code' || k == 'state') {
              continue;
            }
            if (queryStr == '') {
              queryStr = '?' + k + '=' + ctx.query[k];
            } else {
              queryStr += '&' + k + '=' + ctx.query[k];
            }
          }
          ctx.redirect(ctx.app.config.HOST + ctx.path + queryStr);
          return;
        }
        ctx.status = 500;
        ctx.app.config.errorPage.message.res_code = -10005;
        return;
      }
      token = tokenInfo.msg;
    }
    //保存token
    ctx._token = token;
    await next();
  };
};