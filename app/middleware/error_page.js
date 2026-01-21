module.exports = options => {
  return async function errorPage(ctx, next) {
    //配置ip转发
    if(ctx.headers["x-real-ip"]){
      ctx.ip = ctx.headers["x-real-ip"];
    }
    //记录日志
    ctx.logger.info("open page!");
    await next();
    let message = {
      res_code: -10404,
      msg: '页面地址错误！'
    }
    if (ctx.status === 404 && !ctx.body) {
      ctx.logger.warn("404 errorPage");
      await ctx.render('error', message);
    }
    if (ctx.status === 500) {
      
      message = options.message;
      switch (message.res_code) {
        case -10001: message.msg = "empty"; break;
        case -10002: message.msg = "报错啦!该课程尚未开放，请稍后重试！"; break;
        case -10003: message.msg = "缺少参数！"; break;
        case -10004: message.msg = "参数错误！"; break;
        case -10005: message.msg = "登录异常，请重新扫码或重新打开链接"; break;
        case -10006: message.msg = "服务器接口超时，请稍后重试！"; break;
        case -10007: message.msg = "服务器接口500，请稍后重试"; break;
        case -10008: message.msg = "sceretkey解析错误！"; break;
        case -10009: message.msg = "服务器接口404，请稍后重试！"; break;
        case -10010: message.msg = "服务器接口异常，请稍后重试！"; break;
        case -10011: message.msg = "登录错误，请重新进入页面！"; break;
        case -10012: 
            ctx.cookies.set(ctx.app.config.tokenName,"");
            ctx.cookies.set(ctx.app.config.tlmallToken,"");
            message.msg = "未找到用户信息，请刷新页面尝试重新登录！"; break;
        default:
            message.res_code = -10000;
            if(!message.msg || message.msg == ''){
              message.msg = '服务器内部错误！';
            }
          break;
      }
      await ctx.render('error', message);
    }
  };
};