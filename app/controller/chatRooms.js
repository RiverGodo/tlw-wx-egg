const Controller = require('egg').Controller;
class chatRoomsController extends Controller {
  constructor(ctx) {
    super(ctx);
    this.pageInfo = {
      resource_id: ctx.query.resource_id ? ctx.query.resource_id : '',
      code: ctx.query.code ? ctx.query.code : '',
      token: ctx.cookies.get(ctx.app.config.tokenName) ? ctx.cookies.get(ctx.app.config.tokenName) : '',
    }
  }

  async chatRoomsIndex() {
    const { ctx, app } = this;
    // 如果没有  resource_id  报参数错误
    if (!ctx.query.resource_id) {
      ctx.status = 500;
      return app.config.errorPage.message.res_code = -10004;
    }
    //不存在token,弹错
    // if(this.pageInfo.token == ''){
    //   ctx.status = 500;
    //   return app.config.errorPage.message.res_code = -10011;
    // }
    let userInfo = await this.ctx.service.chatRoom.getUserInfo(this.pageInfo.token);
    this.pageInfo.nickname = userInfo.userInfo.msg.nickname;
    this.pageInfo.user_id = userInfo.userInfo.msg.user_id;
    return await this.ctx.render('chatRooms', this.pageInfo);
  }
}
module.exports = chatRoomsController;