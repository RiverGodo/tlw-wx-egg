module.exports = options => {
  return async function loginTk(ctx, next) {
    let token = ctx.cookies.get(ctx.app.config.tlmallToken);
  if(!token || token ==undefined){
    ctx.redirect('/tlmall/login?' +ctx.app.config.HOST+ctx.url)
    return false
  }
  //保存token
  ctx._token = token;
  await next();
  };
};