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
  return async function loginWx2(ctx, next) {
    //只在wx环境下进行wx登录
    if (options && options.onlyWx && ctx.helper.loginWay(ctx.headers['user-agent']) != 'wechat') {
      await next();
      return;
    }
    let appid = ctx.app.config.wxLogin.lk.appid;
    //设置appid
    if (options && options.appid) {
      appid = options.appid;
    }
    let scope = ctx.app.config.wxLogin.lk.scope;
    //设置scope
    if (options && options.scope) {
      scope = options.scope;
    }
    let login_type = 'auth';
    //设置登录类型
    if (options && options.loginType == 'pc') {
      login_type = options.loginType
    }
    let state = ctx.path;
    let token = ctx.cookies.get(ctx.app.config.tokenName);
    
    
    ctx.logger.warn('loginWx1', token);
    //不存在token，则触发wx登录
    if (!token) {
      //获取code
      let url = ctx.app.config.HOST + '/login_wx?return_url=' + encodeURIComponent(ctx.originalUrl) + '&login_type=' + login_type;
      let redirect_uri = ctx.helper.getWxLoginUrl(
        appid,
        scope,
        state,
        url,
        login_type
      );
      ctx.redirect(redirect_uri);
      return;
    }else{
      var tokens = ctx.cookies.get(ctx.app.config.tokenName)
      let userInfo = await ctx.service.increment.getUserInfo(tokens,'',1)
      // console.log(userInfo,"++++++++");
      if (userInfo.userInfo.res_code == 1) {
        
      }else{
        let url = ctx.app.config.HOST + '/login_wx?return_url=' + encodeURIComponent(ctx.originalUrl) + '&login_type=' + login_type;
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
      
    }
    //保存token
    ctx._token = token;
    await next();
  };
};