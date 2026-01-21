
const Service = require('egg').Service;
class ApiService extends Service {
    async curlPost(curl, param) {
        //默认配置
        let res_param = {
            res_code: -10010
        };
        //解构对象
        const { ctx, logger } = this;
        let result = null;
        try {
            // result = await ctx.curl('http://192.168.6.134:4043/' + curl, {
            result = await ctx.curl('http://api.tledu100.com/' + curl, {
                method: 'POST',
                contentType: 'json',
                data: param,
                dataType: 'json',
                timeout: 5000,
            });
            res_param = result.data;
            /*
            * anthor jiayin
            * time 19.2.1
            * 暂时删掉
            */
            //数据异常记录日志
            if (!res_param.res_code || res_param.res_code < 0) {
                //记录错误日志
                logger.warn(curl, result.status, param, res_param);
                //统一登录错误代码，强制弹出登录异常
                if (res_param.res_code < -900) {
                    ctx.status = 500;
                    //重置错误代码
                    res_param.res_code = -10005;
                    //清除登录标记
                    ctx.cookies.set(ctx.app.config.tokenName,"");
                    ctx.cookies.set(ctx.app.config.tlmallToken,"");
                    ctx.app.config.errorPage.message = res_param;
                }
            } else {
                //数据正常，去掉token，记录日志
                if (param.token) {
                    param.token = '';
                }
                logger.info(result.status, curl, param);
            }
        } catch (err) {
            ctx.status = 500;
            //连接超时
            if (err.name == 'ResponseTimeoutError') {
                res_param.res_code = -10006;
            }
            logger.error('Service api error', param, err);
        }
        return res_param
    }

}
module.exports = ApiService;