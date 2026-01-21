const Service = require('egg').Service;
class checkScore extends Service{
    async getScore(id,token){
        let score_info = await this.ctx.service.api.curlPost("exam_signup/api/v2/nceeQuery/ranking",{
            id:id,
            token:token
        })
       return score_info
    }
    //获取试卷类型id
    async getExamCid(exam){
        let score_info = await this.ctx.service.api.curlPost("exam_signup/api/v2/nceeQuery/getExamCid",{
            exam_group:exam.exa,
            exam_type:exam.exa_type,
            subject_type:exam.sub,
            token:exam.token,
        })
        return score_info
    }
    //是否存在排名信息
    async checkLkpmData(_exam_cid,_lk_num,_token){
        let score_info = await this.ctx.service.api.curlPost("exam_signup/api/v2/nceeQuery/checkLkpmData",{
            exam_cid:_exam_cid,
            lk_num:_lk_num,
            token:_token,
        })
        if(score_info.res_code==1){
            let data = score_info.data
            let cur_data = new Date()
            let answer_time =  new Date(data.answer.open_time)
            let lkpm_time =  new Date(data.lkpm.open_time)
            data.answer_time =data.answer.open_time
            data.lkpm_time =data.lkpm.open_time
            data.show_answer = cur_data.getTime()>=answer_time.getTime()?true:false; //查看答案是否开放
            data.show_lkpm = cur_data.getTime()>=lkpm_time.getTime()?true:false;//查看排名是否开放
        }
        return score_info
    }
    async getAnswer(_query,_token){
        let answer_info = await this.ctx.service.api.curlPost("exam_signup/api/v2/nceeQuery/getLkAnswer",{
            exam_cid:Number(_query.exam_cid),
            lk_num:_query.lk_num,
            subject:_query.subject,
            token:_token
        })
        return answer_info
    }
}
module.exports = checkScore;