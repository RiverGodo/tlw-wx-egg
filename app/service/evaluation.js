const Service = require('egg').Service;

class evaluate extends Service {
    async getEvaluation (schedule_id) {
      const { ctx } = this;
      let evaluatation_info = await ctx.service.api.curlPost('tl_crm/api/v1/share/getEvaluation',{
        schedule_id:schedule_id
      })
      return evaluatation_info 
    }
  }

  module.exports = evaluate;