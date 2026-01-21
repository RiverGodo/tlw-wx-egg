
const Controller = require('egg').Controller;
class ErrorLogController extends Controller {
    async setCatchError() {
      const {ctx,logger} = this;
      logger.error("Client exception->",ctx.request.body);
      ctx.response.body = {
        res_code:1,
        msg:"ok"
      };
    }
}

module.exports = ErrorLogController;
