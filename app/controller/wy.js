const Controller = require('egg').Controller;

class BookController extends Controller {
  async news () {
    const { ctx } = this;
    return ctx.render('wy/news');
  }
  async wy_course () {
    const { ctx } = this;
    return ctx.render('wy/wy_course');
  }
  async wy_course_pc () {
    const { ctx } = this;
    return ctx.render('wy/wy_course_pc');
  }
  
}

module.exports = BookController