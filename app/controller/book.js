const Controller = require('egg').Controller;
class BookController extends Controller {
    //图书扫码验证
    async scanAuth() {  
        //解构对象
        const { ctx } = this;
        //判断必备参数
        if (!ctx.query.bid && !ctx.query.eid && !ctx.query.t) {
            return ctx.redirect('/?nb');
        }
        //区分是图书验证还是课程兑换
        let pageType = "scanAuth";
        let viewPath = "book/book-auth";
        //一年真题扫码页，特殊判断跳转，跳转2018年真题培优+直播扫码验证
        if (ctx.query.eid == "ynzt") {
            ctx.query.bid = 2160;
            pageType = "curriculumAuth";
            viewPath = "book/book-auth-cur";
        } else {
            //押题卷验证
            if (ctx.query.t === 'w1') {
                ctx.query.bid = 1881;
                pageType = "scanAuth";
                viewPath = "book/book-auth-spc";
            }
            if (ctx.query.t === 'w2') {
                ctx.query.bid = 1883;
                pageType = "scanAuth";
                viewPath = "book/book-auth-spc";
            }
            if (ctx.query.t === 'l1') {
                ctx.query.bid = 1882;
                pageType = "scanAuth";
                viewPath = "book/book-auth-spc";
            }
            if (ctx.query.t === 'l2') {
                ctx.query.bid = 1884;
                pageType = "scanAuth";
                viewPath = "book/book-auth-spc";
            }
        }
        //获取图书详情返回渲染页面参数
        let res_data = await ctx.service.book.GetBookDetail(pageType);
        if (res_data.res_code != 1) {
            return;
        }
        if(['5198','5199','5200','5201','5202'].indexOf(res_data.data.book.bid) != -1 ){
            res_data.data.book.detail = '输入防伪码领取图书38套联合新东方附赠超值大礼包'; 
            res_data.data.book.xdf_tag = true;
        }
        await this.ctx.render(viewPath, res_data.data);
    }
    //扫码测评 
    async testing() { 
        const { ctx } = this;
        if (ctx.query.s && ctx.query.s == 'err') {
            return await ctx.render('exam/exam_err')
        }
        return await ctx.render('exam/exam_test_login')
    }
    //扫码测评
    async testSuccess() {
        const { ctx } = this;
        return await ctx.render('exam/exam_success')
    }
    //课程帮用户兑换课程
    async exchange() { 
        
        const { ctx, app } = this;
        let page_info = { img_url: '' }
        //判断必备参数
        if (!ctx.query.subject) {
            ctx.body = `<h1>缺少参数！</h1>`;
            return;
        }
        //设置token
        let origin = ctx.query.o ? ctx.query.o : 'kcbExchange';
        //获取图书详情返回渲染页面参数
        let res_data = await ctx.service.book.GetCourseBySubject(origin);
        console.log(res_data);
        if (res_data.res_code != 1) {
            //渲染error页面，根据返回msg页面提示具体内容
            ctx.status = 500;
            app.config.errorPage.message = res_data;
            return;
        }
        page_info.img_url = res_data.msg;
        await this.ctx.render('book/book-exchange', page_info);
        return;
    }
    // 课程兑换
    async classVerify() {
        const { ctx } = this;
        // let pageType = 'scanAuth';
        // let params = await ctx.service.book.GetBookDetail(pageType);
        // if (params.res_code != 1) {
        //     return;
        // }
        
        let params = {
            token: ctx._token,
            book_id: ctx.query.book_id
        }
        return await ctx.render('book/class-verify',params)
    }
}

module.exports = BookController;
