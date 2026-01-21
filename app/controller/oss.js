const Controller = require('egg').Controller;
class Oss extends Controller {
  async getOssSign() {
    const {
      ctx
    } = this;
    let file = this.ctx.request.body.file;
    let sign = await ctx.service.oss.getOssSign(file);
    ctx.body = sign.data;
  }
}
module.exports = Oss;