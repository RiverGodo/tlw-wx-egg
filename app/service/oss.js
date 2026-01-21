'use strict';
const Service = require('egg').Service;
class OssService extends Service {
  async getOssSign(file) {
    const { ctx } = this;
    const tokens = ctx.cookies.get(ctx.app.config.tokenName);
    const config = {
      content_type: file.type,
      date: new Date().toGMTString(),
      bucket: 'tlw-web-static-file',
      dir: 'tlw-wx-egg/postcard',
      filename: file.name,
      type: 'POST',
      token: tokens,
    };
    const sign_data = await ctx.service.api.curlPost('exam_signup/api/v2/ali_oss/get_sign', config);
    return sign_data;
  }
}
module.exports = OssService;
