const Service = require('egg').Service;
class BookService extends Service {
    //获取图书详情
    async GetBookDetail(pageType) {
        //解构对象
        const { ctx } = this;
        const bid = ctx.query.bid;
        //获取图书详情接口
        let res_data = await ctx.service.api.curlPost("exam_signup/api/book/getBookDetailForWeb", {
            book_id: bid,
            token: ctx._token
        })
        let recommend_data = await ctx.service.api.curlPost("bookex/api/v1.0/book/recommended", {
            bookId: Number(bid),
            token: ctx._token
        })
        //数据异常
        if (res_data.res_code != 1) {
            return res_data;
        }
        let data = {
            ip: ctx.ip,
            token: ctx._token,
            book: {},
            qrcode_url: "",
            recommend_data: recommend_data.data
        }
        switch (pageType) {
            //对图书扫码验证进行组串
            case "scanAuth":
                data = await ctx.helper.formatBook(data, res_data.msg, bid);
                //根据bid获取二维码接口
                let qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', { scene_str: "bid_" + bid });
                // let qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getBookDetailWxaCode', {
                //     book_id: bid,
                //     origin: 'admin',
                //     token: ctx._token
                //   });
                data.qrcode_url = qr_data.msg.url ? qr_data.msg.url : "";
                break;
            //兑换课程
            case "curriculumAuth":
                data.book.bid = bid;
                data.isobtain = res_data.msg.is_verify == 1 ? 1 : 0;
                break;
            default:
                break;
        }

        data['phone'] = res_data.msg.phone
        data['zt'] = ctx.query.zt ? ctx.query.zt : ""
        //获取二维码成功，返回相应的页面数据
        return { res_code: 1, data: data }
    }
    async GetCourseBySubject(origin) {
        const { ctx } = this;
        let book_id = 0;
        const userToken = ctx._token;
        //获取图书详情接口
        if (ctx.query.subject == '英数物化') {
            let bind_result = await ctx.service.api.curlPost("exam_signup/api/book_verify/bindFromLk9", {
                token: userToken,
                realname: ctx.query.realname,
                school: ctx.query.school,
                area: ctx.query.area,
                origin: origin,
                book_id: 2450
            })
            await ctx.service.api.curlPost("exam_signup/api/book_verify/bindFromLk9", {
                token: userToken,
                realname: ctx.query.realname,
                school: ctx.query.school,
                area: ctx.query.area,
                origin: origin,
                book_id: 2451
            })
            await ctx.service.api.curlPost("exam_signup/api/book_verify/bindFromLk9", {
                token: userToken,
                realname: ctx.query.realname,
                school: ctx.query.school,
                area: ctx.query.area,
                origin: origin,
                book_id: 2452
            })
            await ctx.service.api.curlPost("exam_signup/api/book_verify/bindFromLk9", {
                token: userToken,
                realname: ctx.query.realname,
                school: ctx.query.school,
                area: ctx.query.area,
                origin: origin,
                book_id: 2449
            })
            if (bind_result.res_code == 1) {
                return { res_code: 1, msg: "https://sfile.tledu100.com/img/wxa_my_course.jpg" }
            } else {
                return { res_code: -1, msg: '' }
            }
        } else {
            let img_url = '';
            switch (ctx.query.subject) {
                case "英语":
                    book_id = 2449;
                    img_url = 'lk9_yingyu_course.jpg';
                    break;
                case "数学":
                    book_id = 2450;
                    img_url = 'lk9_shuxue_course.jpg';
                    break;
                case "物理":
                    book_id = 2451;
                    img_url = 'lk9_wuli_course.jpg';
                    break;
                case "化学":
                    book_id = 2452;
                    img_url = 'lk9_huaxue_course.jpg';
                    break;
                default:
                    break;
            }
            if (book_id == 0) {
                return { res_code: -1, msg: '' };
            }
            let bind_result = await ctx.service.api.curlPost("exam_signup/api/book_verify/bindFromLk9", {
                token: userToken,
                realname: ctx.query.realname,
                school: ctx.query.school,
                area: ctx.query.area,
                origin: origin,
                book_id: book_id
            })
            if (bind_result.res_code == 1) {
                return { res_code: 1, msg: "https://sfile.tledu100.com/img/" + img_url }
            } else {
                return { res_code: -1, msg: '' }
            }
        }
    }

}
module.exports = BookService;
