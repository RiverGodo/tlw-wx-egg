const Service = require('egg').Service;

class chatRoom extends Service {
  async getUserInfo (token) {
    let userInfo = await this.ctx.service.api.curlPost('exam_signup/api/user/pcWebWxUserInfo',{
      token: token
    }) 
    if (userInfo.res_code == 1) {      
      return {
        userInfo: userInfo
      }
    }
  }
}

module.exports = chatRoom;