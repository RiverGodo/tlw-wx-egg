
'use strict';
const Controller = require('egg').Controller;
class HomeController extends Controller {
    async index() {
        const { ctx, app } = this;
        if (app.config.env == "local") {
            ctx.cookies.set(ctx.app.config.tokenName, "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJ4Z2tqIiwidXNlcl9pZCI6IjEyMjU3MjQiLCJleHAiOjE2MTI5NDkzNzcxMjIsInJvbGVfaWQiOjAsImRhdGEiOnsidXNlcl9pZCI6IjEyMjU3MjQiLCJyb2xlX2lkIjowfX0.0halFn_siKx0J1sAHEPeCDLcFDIpFE-fB0lhNE9NBGU",{
                httpOnly:false
            });
        }
        if(ctx.query.debug_token){
            //如果需要测试图书扫码，需要使用ctx.app.config.tokenName,如果测试图书商城则用ctx.app.config.tlmallToken
            ctx.cookies.set(ctx.app.config.tokenName, ctx.query.debug_token,{
                httpOnly:false,
                expires: new Date(Date.now() + 1000 * 3600 * 24 * 14),
            });
        }
        await ctx.render('home');
    }
}

module.exports = HomeController;
