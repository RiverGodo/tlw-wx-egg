const Controller = require('egg').Controller;

class LessonEvaluation extends Controller {
  //一对一评价
  async evaluation () {
    const { ctx,app } = this;
      let schedule_id = Number(ctx.query.schedule_id);
     if(!schedule_id){
       ctx.body = 'error';
       return;
     }
    let evaluation_info=await this.service.evaluation.getEvaluation(schedule_id); 
    if(evaluation_info.res_code == -1){
      ctx.status = 500;
      return app.config.errorPage.message.res_code = -10004;
    }
    evaluation_info.data.day=/^(\d+.-)(\d*.-)(\d+)/g.exec(evaluation_info.data.day)[0]

     //添加页面标志
     evaluation_info.data.pageName = "evaluation"

    if (evaluation_info.res_code==1){
      evaluation_info.data.homework_check=evaluation_info.data.homework_check==''? "无": evaluation_info.data.homework_check;
      evaluation_info.data.lesson_content=evaluation_info.data.lesson_content==''? "无": evaluation_info.data.lesson_content;
      evaluation_info.data.homework=evaluation_info.data.homework==''? "无": evaluation_info.data.homework;
      evaluation_info.data.homework_conditions=evaluation_info.data.homework_conditions==''? "无": evaluation_info.data.homework_conditions;
      evaluation_info.data.parent_help=evaluation_info.data.parent_help==''? "无": evaluation_info.data.parent_help;
      evaluation_info.data.after_lesson_more=evaluation_info.data.after_lesson_more==''? "无": evaluation_info.data.after_lesson_more;
      evaluation_info.data.on_lesson_phd=evaluation_info.data.on_lesson_phd==''? "无": evaluation_info.data.on_lesson_phd;
      evaluation_info.data.on_lesson_correct_rate=evaluation_info.data.on_lesson_correct_rate==''? "无": evaluation_info.data.on_lesson_correct_rate;
    }
     return ctx.render('eval/evaluation',evaluation_info.data);
  }
  //班课评价
  async class_evaluation () {
    const { ctx } = this;
      let schedule_id = Number(ctx.query.schedule_id);
     if(!schedule_id){
       ctx.body = 'error';
       return;
     }
    let evaluation_info=await this.service.evaluation.getEvaluation(schedule_id);
    if(evaluation_info.res_code == -1){
      ctx.status = 500;
      return app.config.errorPage.message.res_code = -10004;
    }
    evaluation_info.data.day=/^(\d+.-)(\d*.-)(\d+)/g.exec(evaluation_info.data.day)[0]

    //添加页面标志
     evaluation_info.data.pageName = "classEvalution"

    if (evaluation_info.res_code==1){
      evaluation_info.data.homework_check=evaluation_info.data.homework_check==''? "无": evaluation_info.data.homework_check;
      evaluation_info.data.lesson_content=evaluation_info.data.lesson_content==''? "无": evaluation_info.data.lesson_content;
      evaluation_info.data.homework=evaluation_info.data.homework==''? "无": evaluation_info.data.homework;
      evaluation_info.data.homework_conditions=evaluation_info.data.homework_conditions==''? "无": evaluation_info.data.homework_conditions;
      evaluation_info.data.parent_help=evaluation_info.data.parent_help==''? "无": evaluation_info.data.parent_help;
      evaluation_info.data.after_lesson_more=evaluation_info.data.after_lesson_more==''? "无": evaluation_info.data.after_lesson_more;
      evaluation_info.data.on_lesson_phd=evaluation_info.data.on_lesson_phd==''? "无": evaluation_info.data.on_lesson_phd;
    }
     return ctx.render('eval/evaluation',evaluation_info.data);
  }
}

module.exports = LessonEvaluation