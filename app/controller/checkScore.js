const Controller = require('egg').Controller;
class checkScore extends Controller {
    //查分
    async checkScore() {
        //解构对象
        const { ctx } = this;
        //判断必备参数
        if (!ctx.query.type && !ctx.query.subject) {
            return ctx.redirect('/?nb');
        }
        let score_info = {
            type: "",
            subject: "",
            token: ctx._token,
            pro_type: 0 // 默认全国是0  陕西1
        }
        if (ctx.query.type == 1) {
            score_info.type = "甲卷"
        } else if (ctx.query.type == 2) {
            score_info.type = "乙卷"
        }
        if (ctx.query.pro_type == 1) {
            score_info.pro_type = 1
        }
        if (ctx.query.subject == 1) {
            score_info.subject = "文科"
        } else if (ctx.query.subject == 2) {
            score_info.subject = "理科"
        }
        await this.ctx.render('total/checkScore', score_info)
    }
    //查分
    async scoreRank() {
        const { ctx } = this;
        let scoreInfo = {
            token: ctx._token
            // token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxODE4OSwiZXhwIjoxNTUyODkwMDI2NjYzLCJyb2xlX2lkIjowfQ.8Bz68Co5Wm3Qy7Kg_qESekRJZR2HA8mt0AdaeSUKRpE'
        }
        return await this.ctx.render('total/score_rank', scoreInfo);

    }
    //清token
    async clear_token() {
        const { ctx, app } = this;
        ctx.cookies.set(app.config.tokenName, null);
        ctx.body = { res_code: 1 }
    }
    //联考查询答案排名
    async lkCheck() {
        const { ctx, app } = this;
        let is_keys = true;   //试卷类型是否通过检测
        let kays = []    //lk_num数组
        let exam_cid = "" //考试类型id
        let exam_types = "" //试卷类型
        let subject = ""; //学科
        if (ctx.query.lk_num) {
            let exam = {
                sub: "",
                exa: "",
                exa_type: "",
                token: ctx._token
            }
            kays = ctx.query.lk_num.split("_")
            if (kays.length >= 3) {
                if (kays[1].length != 2) {
                    is_keys = false;
                }else{
                     //根据get获取到的lk_num拼接数据
                        switch (kays[1][0]) {
                            case 'j': exam.exa_type = "甲卷"; break;
                            case 'y': exam.exa_type = "乙卷"; break;
                            case 'b': exam.exa_type = "丙卷"; break;
                            case 'z': exam.exa_type = "浙江卷"; break;
                            default: is_keys = false;
                        }
                        switch (kays[1][1]) {
                            case 'w': exam.sub = "文科"; break;
                            case 'l': exam.sub = "理科"; break;
                            case 'j': exam.sub = ""; break;
                            default: is_keys = false;
                        }
                        switch (kays[2]) {
                            case 'sx': subject = "数学"; break;
                            case 'yw': subject = "语文"; break;
                            case 'yy': subject = "英语"; break;
                            case 'wl': subject = "物理"; break;
                            case 'hx': subject = "化学"; break;
                            case 'sw': subject = "生物"; break;
                            case 'ls': subject = "历史"; break;
                            case 'dl': subject = "地理"; break;
                            case 'zz': subject = "政治"; break;
                            case 'js': subject = "技术"; break;
                            case 'wz': subject = "文综"; break;
                            case 'lz': subject = "理综"; break;
                            default: is_keys = false;
                        }
                        exam.exa = kays[3] == "b" ? "B卷" : "A卷";
                        //获取考试排名id
                        let cid_data = await ctx.service.checkScore.getExamCid(exam)
                        if (cid_data.res_code == 1) {
                            exam_types = exam.exa_type + exam.sub
                            exam_cid = cid_data.data.exam_cid
                        } else {
                            is_keys = false;
                        }
                }
            } else {
                is_keys = false;
            }
        } else {
            is_keys = false;
        }
        if (!is_keys) {
            ctx.status = 500;
            return app.config.errorPage.message.res_code = -10005
        }
        //获取个人信息
        let res_data = await ctx.service.tlmall.getUserLkInfo(ctx._token)
        if (res_data.res_code == 1 || res_data.res_code == -1) {
            
            let pm = {}
            // let title_img=""   //页面顶部图片
            //用户信息存在获取是否存在排名数据
            let lkpm_data = await ctx.service.checkScore.checkLkpmData(exam_cid, kays[0], ctx._token)
            if (lkpm_data.res_code == 1) {
                pm = lkpm_data.data
            } else {
                ctx.status = 500;
                return app.config.errorPage.message = lkpm_data;
            }
            res_data.data.pm = pm
            res_data.data.token = ctx._token
            res_data.data.exam_types = exam_types
            //专门针对陕西联考
            if (kays[0] == "12" && kays[3] == "b") {
                res_data.data.lk_num = "sx"
            } else {
                res_data.data.lk_num = kays[0]
            }
            res_data.data.exam_type = kays[1]
            res_data.data.subject = subject
            res_data.data.exam_cid = exam_cid
            res_data.data.lk_num_url = ctx.query.lk_num
            return await this.ctx.render('lk/lk_check', res_data.data);
        } else {
            if (res_data.res_code == -10005) {
                return this.ctx.redirect('/tlmall/login?' + this.app.config.HOST + this.ctx.url)
            } else {
                ctx.status = 500;
                return app.config.errorPage.message = res_data;
            }
        }
    }
    //联考排名答案
    async lkAnswer() {
        const { ctx } = this;
        let data = {}
        data.token = ctx._token
        data.pt = "wechat"
        data.exam_types = ctx.query.exam_types
        data.logurl = "lk_num=" + ctx.query.lk_num + "&subject=" + ctx.query.subject + "&exam_types=" + ctx.query.exam_types
        //获取答案
        let res_data = await ctx.service.checkScore.getAnswer(ctx.query, ctx._token)
        if (res_data.res_code == 1) {
            data.url_arr = JSON.parse(res_data.data)
        } else if (res_data.res_code == -10005) {
            return this.ctx.redirect('/tlmall/login?' + this.app.config.HOST + this.ctx.url)
        } else {
            ctx.status = 500;
            return ctx.app.config.errorPage.message.res_code = -10004;
        }
        return await this.ctx.render('lk/lk_answer', data);
    }
    /**
     * @author wsq
     * @date 2019-03-08 17:27:32
     * 作用：联考录入答案和获取分析报告
     */
    async answerReport() {
        const { ctx, config, service } = this;
        let { lk_key } = ctx.query;
        if (!lk_key) {
            ctx.status = 500;
            config.errorPage.message.res_code = -10004;
            return;
        }
        //获取考试信息
        let lkInfo = await service.api.curlPost("exam_signup/api/v2/nceeQuery/getLkInfoByKey", {
            lk_key: lk_key
        })
        //不存在数据则返回
        if (lkInfo.res_code != 1) {
            // ctx.body = lkInfo.msg;
            return;
        }
        lkInfo.data.exam_types = lkInfo.data.exam_type + lkInfo.data.subject_type;
        //联考试卷类型
        lkInfo.data.lk_key = lk_key;

        //合并数据
        let pageInfo = {
            lkInfo:lkInfo.data,
            pt:'wechat'
        };
        await this.ctx.render('lk/lk_answer_info', pageInfo);
        return;
    }
    async answerInfo () {
        const { ctx, config, service } = this;
        let { lk_key } = ctx.query;
        if (!lk_key) {
            ctx.status = 500;
            config.errorPage.message.res_code = -10004;
            return;
        }
        //获取考试信息
        let lkInfo = await service.api.curlPost("exam_signup/api/v2/nceeQuery/getLkInfoByKey", {
            lk_key: lk_key
        })
        //不存在数据则返回
        if (lkInfo.res_code != 1) {
            // ctx.body = lkInfo.msg;
            return;
        }
        //联考试卷类型
        lkInfo.data.lk_key = lk_key;
        lkInfo.data.exam_types = lkInfo.data.exam_type + lkInfo.data.subject_type;
        //获取个人信息
        let userInfo = await service.api.curlPost("exam_signup/api/v2/nceeQuery/getUserInfo", {
            token: ctx._token
            // token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJ4Z2tqIiwidXNlcl9pZCI6IjE4MTg5IiwiZXhwIjoxNTU2MzMxMDQxMzM4LCJyb2xlX2lkIjowLCJkYXRhIjp7InVzZXJfaWQiOiIxODE4OSIsInJvbGVfaWQiOjB9fQ.rCPj5osb-FmClXfjFWPtG61d-zkJZnuLTySBYeQWAq0'
        })
        //不存在数据则返回
        if (userInfo.res_code != 1) {
            userInfo.data = {};
        }
        userInfo.data.token = ctx._token;
        //合并数据
        let pageInfo = {
            userInfo:userInfo.data,
            lkInfo:lkInfo.data,
            pt:'wechat'
        };
        await this.ctx.render('lk/lk_answer_report_1', pageInfo);
        return;
    } 
}
module.exports = checkScore;