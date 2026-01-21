const Controller = require('egg').Controller;
const moment = require('moment')
class Increment extends Controller {
    async increment() {
        const {
            ctx
        } = this;
        if (!ctx.cookies.get(ctx.app.config.tokenName)) {
            let tokenInfo = await ctx.service.login.wxLogin("auth", "dealer_auto_system");
            var tokens = tokenInfo.msg
        } else {
            var tokens = ctx.cookies.get(ctx.app.config.tokenName)
        }
        let userInfo = await ctx.service.increment.getUserInfo(tokens, '', 1)
        let dealdata = await ctx.service.increment.getDealerOrder(tokens, '', '', '', 1, userInfo.userInfo.data.user_info.dealer_id)
        console.log('==== dealdata ====');
        console.log( dealdata );
        console.log('==== dealdata end ====');

        console.log('==== ctx.query. ====');
        console.log( ctx.query );
        console.log('==== ctx.query. end ====');

        if (userInfo.userInfo.res_code == 1) {
            if (userInfo.userInfo.data.user_info.is_dealer == 1) {
                return await ctx.render('increment/authorization', {
                    name: userInfo.userInfo.data.user_info.nickname,
                    avatar: userInfo.userInfo.data.user_info.avatar_url,
                    userInfo: userInfo,
                    dealdata: dealdata,
                    content: ctx.query.content,
                    did: userInfo.userInfo.data.user_info.dealer_id
                })
            } else {
                return await ctx.render('increment/authorization', {
                    name: userInfo.userInfo.data.user_info.nickname,
                    avatar: userInfo.userInfo.data.user_info.avatar_url,
                    userInfo: userInfo,
                    dealdata: dealdata,
                    content: ctx.query.content,
                    did: userInfo.userInfo.data.user_info.dealer_id
                })
            }
        } else {
            ctx.cookies.set(ctx.app.config.tokenName, "");
            return await ctx.render('increment/upgradesheet', {
                msg: userInfo.userInfo.msg,
                tokens: tokens
            })
        }
    }
    async setdealer() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let dealerInfo = await ctx.service.increment.setDealerInfo(ctx.cookies.get(ctx.app.config.tokenName), msg.shopname, msg.area, msg.phone, msg.code, msg.content)
        ctx.body = {
            res_code: dealerInfo.res_code,
            dealerInfo: dealerInfo,
            questmsg: msg
        }
    }
    async getversion() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let versionInfo = await ctx.service.increment.getVersion(ctx.cookies.get(ctx.app.config.tokenName), msg.no)
        ctx.body = {
            res_code: versionInfo.res_code,
            versionInfo: versionInfo,
            questmsg: msg
        }
    }
    async activation() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let activaInfo = await ctx.service.increment.dealActivation(ctx.cookies.get(ctx.app.config.tokenName), msg.no, msg.vid, msg.uid, msg.price, msg.type, msg.coupon, msg.oprice, msg.nprice, msg.user)
        ctx.body = {
            activaInfo: activaInfo,
            questmsg: msg
        }
    }
    async topic() {
        const {
            ctx
        } = this;
        if (!ctx.cookies.get(ctx.app.config.tokenName)) {
            let tokenInfo = await ctx.service.login.wxLogin("auth", "dealer_auto_system");
            var tokens = tokenInfo.msg
        } else {
            var tokens = ctx.cookies.get(ctx.app.config.tokenName)
        }

        let numbers = parseInt(ctx.query.n)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let typedata = await ctx.service.increment.getVersion(tokens, numbers)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let cardtype = parseInt(ctx.query.type)
        let types = parseInt(ctx.query.type)

        if (dealerdata.dealOrder.dealer_order) {
            switch (dealerdata.dealOrder.dealer_order[0] ? dealerdata.dealOrder.dealer_order[0].version_id : 2) {
                case 2:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4416"
                    });
                    break;
                case 3:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4417"
                    });
                    break;
                case 4:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4418"
                    });
                    break;
                case 5:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4419"
                    });
                    break;
            }
        }

        if (userInfo.userInfo.res_code == 1) {
            if (typedata.versionOrder.res_code == 1) {
                if (userInfo.userInfo.data.user_info.is_dealer == 0) {
                    if (dealerdata.dealOrder.dealer_order.length == 0) {
                        return await ctx.render('increment/topicsheet', {
                            name: userInfo.userInfo.data.user_info.nickname,
                            avatar: userInfo.userInfo.data.user_info.avatar_url,
                            typedata: typedata,
                            realtypedata: realtypedata,
                            active: dealerdata.dealOrder.dealer_order,
                            exchange: userInfo.userInfo.data.user_info.is_exchange,
                            versionid: 0,
                            no: numbers,
                            coupon: userInfo.userInfo.data.user_info.is_coupon,
                            returnprice: typedata.versionOrder.data.version_list[0].price,
                            cardtype: cardtype,
                            token: tokens,
                            uid: userInfo.userInfo.data.user_info.user_id
                        })
                    } else {
                        if (typedata.versionOrder.data.version_list[0].type == 3) {
                                if (dealerdata.dealOrder.dealer_order[0].is_self === false) {
                                    return await ctx.render('increment/upgradesheet', {
                                        msg: '此卡已使用',
                                        tokens: ''
                                    })
                                } else {
                                    if (dealerdata.dealOrder.dealer_order[0].is_exchange == 0) {
                                        return await ctx.render('increment/topicsheet', {
                                            name: userInfo.userInfo.data.user_info.nickname,
                                            avatar: userInfo.userInfo.data.user_info.avatar_url,
                                            typedata: typedata,
                                            realtypedata: realtypedata,
                                            active: dealerdata.dealOrder.dealer_order,
                                            exchange: userInfo.userInfo.data.user_info.is_exchange,
                                            versionid: 0,
                                            no: numbers,
                                            coupon: userInfo.userInfo.data.user_info.is_coupon,
                                            returnprice: typedata.versionOrder.data.version_list[0].price,
                                            cardtype: cardtype,
                                            token: tokens,
                                            uid: userInfo.userInfo.data.user_info.user_id
                                        })
                                    }else{
                                        let orderData = await ctx.service.increment.getOrder(tokens, numbers)
                                        let vouData = await ctx.service.increment.getvuser(tokens)
                                        // return await ctx.render('increment/reserveexchangecard',{
                                        //     token:tokens,
                                        //     name:userInfo.userInfo.data.user_info.nickname,
                                        //     avatar:userInfo.userInfo.data.user_info.avatar_url,
                                        //     uid:userInfo.userInfo.data.user_info.user_id,
                                        //     active:userInfo.userInfo.data.user_info.is_activate,
                                        //     exchange:dealerdata.dealOrder.dealer_order[0].is_exchange,
                                        //     versionid: dealerdata.dealOrder.dealer_order[0].version_id,
                                        //     no:numbers,
                                        //     typedata:typedata,
                                        //     coupon:userInfo.userInfo.data.user_info.is_coupon,
                                        //     realtypedata:realtypedata,
                                        //     types:types,
                                        //     qrcode_url:qr_data.msg.url,
                                        //     orderData:orderData,
                                        //     orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                                        //     ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length-1].create_time).format("YYYY-MM-DD")
                                        // })
                                        return await ctx.render('increment/exchangecard', {
                                            token: tokens,
                                            name: userInfo.userInfo.data.user_info.nickname,
                                            avatar: userInfo.userInfo.data.user_info.avatar_url,
                                            uid: userInfo.userInfo.data.user_info.user_id,
                                            active: userInfo.userInfo.data.user_info.is_activate,
                                            exchange: dealerdata.dealOrder.dealer_order[0].is_exchange,
                                            versionid: dealerdata.dealOrder.dealer_order[0].version_id,
                                            no: numbers,
                                            typedata: typedata,
                                            vouData: vouData,
                                            orderData: orderData,
                                            qrcode_url: qr_data.msg.url,
                                            orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                                            ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].create_time).format("YYYY-MM-DD")
                                        })
                                    }
                                }
                        } else {
                            if (dealerdata.dealOrder.dealer_order[0].is_exchange === 0) {
                                return await ctx.render('increment/topicsheet', {
                                    name: userInfo.userInfo.data.user_info.nickname,
                                    avatar: userInfo.userInfo.data.user_info.avatar_url,
                                    typedata: typedata,
                                    realtypedata: realtypedata,
                                    active: dealerdata.dealOrder.dealer_order,
                                    exchange: userInfo.userInfo.data.user_info.is_exchange,
                                    versionid: dealerdata.dealOrder.dealer_order[0].version_id,
                                    no: numbers,
                                    coupon: userInfo.userInfo.data.user_info.is_coupon,
                                    returnprice: typedata.versionOrder.data.version_list[0].price,
                                    cardtype: cardtype,
                                    token: tokens,
                                    uid: userInfo.userInfo.data.user_info.user_id
                                })
                            } else {
                                if (dealerdata.dealOrder.dealer_order[0].is_self === false) {
                                    return await ctx.render('increment/upgradesheet', {
                                        msg: '此卡已使用',
                                        tokens: ''
                                    })
                                } else {
                                    let vouData = await ctx.service.increment.getvuser(tokens)
                                    let orderData = await ctx.service.increment.getOrder(tokens, numbers)
                                    return await ctx.render('increment/exchangecard', {
                                        token: tokens,
                                        name: userInfo.userInfo.data.user_info.nickname,
                                        avatar: userInfo.userInfo.data.user_info.avatar_url,
                                        uid: userInfo.userInfo.data.user_info.user_id,
                                        active: userInfo.userInfo.data.user_info.is_activate,
                                        exchange: dealerdata.dealOrder.dealer_order[0].is_exchange,
                                        versionid: dealerdata.dealOrder.dealer_order[0].version_id,
                                        no: numbers,
                                        typedata: typedata,
                                        vouData: vouData,
                                        orderData: orderData,
                                        qrcode_url: qr_data.msg.url,
                                        orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                                        ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].create_time).format("YYYY-MM-DD")
                                    })
                                }
                            }
                        }
                    }
                } else {
                    return await ctx.render('increment/activationquestion', {
                        name: userInfo.userInfo.data.user_info.nickname,
                        avatar: userInfo.userInfo.data.user_info.avatar_url,
                        active: dealerdata.dealOrder.dealer_order,
                        is_dealer: userInfo.userInfo.data.user_info.is_dealer,
                        realtypedata: realtypedata,
                        typedata: typedata,
                        no: numbers,
                        returnprice: typedata.versionOrder.data.version_list[0].price,
                        did: userInfo.userInfo.data.user_info.dealer_id,
                        versionid: typedata.versionOrder.data.version_list[0].id
                    })
                }
            } else {
                return await ctx.render('increment/upgradesheet', {
                    msg: typedata.versionOrder.msg,
                    tokens: ''
                })
            }
        } else {
            ctx.cookies.set(ctx.app.config.tokenName, "");
            return await ctx.render('increment/upgradesheet', {
                msg: userInfo.userInfo.msg,
                tokens: tokens
            })
        }
    }
    async upgrade() {
        const {
            ctx
        } = this;
        return await ctx.render('increment/upgradesheet', {})
    }

    async checkcode() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let checkInfo = await ctx.service.increment.checkChangeCode(ctx.cookies.get(ctx.app.config.tokenName), msg.code, msg.no)
        ctx.service.increment.setLog(ctx.cookies.get(ctx.app.config.tokenName), "exchanges_code", "check_code", msg.no+'='+ msg.code) //记录执行日志，回执行两次
        ctx.body = {
            checkInfo: checkInfo,
            questmsg: msg
        }
    }
    async voucher() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let voucherData = await ctx.service.increment.changeVoucher(ctx.cookies.get(ctx.app.config.tokenName), msg.user, msg.code, msg.no, msg.version)
        console.log(voucherData);
        ctx.service.increment.setLog(ctx.cookies.get(ctx.app.config.tokenName), "exchanges_code", "change_voucher", msg.no+'='+ msg.code ) //记录执行日志，回执行两次
        ctx.body = {
            voucherData: voucherData,
            questmsg: msg
        }
    }
    async exchanges() {
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let numbers = parseInt(ctx.query.n)
        let types = parseInt(ctx.query.type)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
        let typedata = await ctx.service.increment.getVersion(tokens, numbers)
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let vouData = await ctx.service.increment.getvuser(tokens)
        let orderData = await ctx.service.increment.getOrder(tokens, numbers)
        console.log("====== ==== orderData ========")
        console.log(orderData)
        console.log("========  orderData end  ===========")
        if (dealerdata.dealOrder.dealer_order) {
            switch (dealerdata.dealOrder.dealer_order[0] ? dealerdata.dealOrder.dealer_order[0].version_id : 2) {
                case 2:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4416"
                    });
                    break;
                case 3:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4417"
                    });
                    break;
                case 4:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4418"
                    });
                    break;
                case 5:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4419"
                    });
                    break;

                case 7:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4419"
                    });
                    break;
            }
        }

        if (typedata.versionOrder.data.version_list[0].type == 3) {
            return await ctx.render('increment/exchangecard', {
                token: tokens,
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                active: userInfo.userInfo.data.user_info.is_activate,
                exchange: userInfo.userInfo.data.user_info.is_exchange,
                versionid: dealerdata.dealOrder.dealer_order.length == 0 ? 0 : dealerdata.dealOrder.dealer_order[0].version_id,
                no: numbers,
                typedata: typedata,
                uid: userInfo.userInfo.data.user_info.user_id,
                realtypedata: realtypedata,
                types: types,
                coupon: userInfo.userInfo.data.user_info.is_coupon,
                vouData: vouData,
                orderData: orderData,
                qrcode_url: qr_data.msg.url,
                orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].create_time).format("YYYY-MM-DD")
            })
        }
        else {
            console.log("====== ==== qr_data ========")
            console.log(qr_data)
            console.log("========  qr_data end  ===========")
            return await ctx.render('increment/exchangecard', {
                token: tokens,
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                active: userInfo.userInfo.data.user_info.is_activate,
                exchange: userInfo.userInfo.data.user_info.is_exchange,
                versionid: dealerdata.dealOrder.dealer_order.length == 0 ? 0 : dealerdata.dealOrder.dealer_order[0].version_id,
                no: numbers,
                typedata: typedata,
                uid: userInfo.userInfo.data.user_info.user_id,
                realtypedata: realtypedata,
                types: types,
                coupon: userInfo.userInfo.data.user_info.is_coupon,
                vouData: vouData,
                orderData: orderData,
                qrcode_url: qr_data.msg.url,
                orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].create_time).format("YYYY-MM-DD")
            })
        }
    }

    async rechanges(){
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let numbers = parseInt(ctx.query.n)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let types = parseInt(ctx.query.type)
        // console.log(userInfo.userInfo.data.user_info.user_id,"+++++++");
        return await ctx.render('increment/reservationcard',{
            token: tokens,
            no: numbers,
            uid: userInfo.userInfo.data.user_info.user_id,
            name: userInfo.userInfo.data.user_info.nickname,
            avatar: userInfo.userInfo.data.user_info.avatar_url,
            coupon: userInfo.userInfo.data.user_info.is_coupon,
            realtypedata: realtypedata,
            types: types,
            coupon: userInfo.userInfo.data.user_info.is_coupon,
        })
    }
    async reactive(){
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let numbers = parseInt(ctx.query.n)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let types = parseInt(ctx.query.type)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
       
        
        return await ctx.render('increment/reactive',{
            token: tokens,
            no: numbers,
            uid: userInfo.userInfo.data.user_info.user_id,
            name: userInfo.userInfo.data.user_info.nickname,
            avatar: userInfo.userInfo.data.user_info.avatar_url,
            coupon: userInfo.userInfo.data.user_info.is_coupon,
            realtypedata: realtypedata,
            types: types,
            coupon: userInfo.userInfo.data.user_info.is_coupon,
            versionid: dealerdata.dealOrder.dealer_order.length == 0 ? 0 : dealerdata.dealOrder.dealer_order[0].version_id
        })
    }
    async reservation() {
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let numbers = parseInt(ctx.query.n)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
        let typedata = await ctx.service.increment.getVersion(tokens, numbers)
        return await ctx.render('increment/reservation', {
            name: userInfo.userInfo.data.user_info.nickname,
            avatar: userInfo.userInfo.data.user_info.avatar_url,
            active: userInfo.userInfo.data.user_info.is_activate,
            exchange: userInfo.userInfo.data.user_info.is_exchange,
            versionid: dealerdata.dealOrder.dealer_order.length == 0 ? 0 : dealerdata.dealOrder.dealer_order[0].version_id,
            no: numbers,
            typedata: typedata,
            coupon: userInfo.userInfo.data.user_info.is_coupon
        })
    }

    async up() {
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let numbers = parseInt(ctx.query.n)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let typedata = await ctx.service.increment.getVersion(tokens, numbers)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let cardtype = parseInt(ctx.query.type)
        return await ctx.render('increment/realup', {
            name: userInfo.userInfo.data.user_info.nickname,
            avatar: userInfo.userInfo.data.user_info.avatar_url,
            typedata: typedata,
            realtypedata: realtypedata,
            active: dealerdata.dealOrder.dealer_order,
            exchange: userInfo.userInfo.data.user_info.is_exchange,
            versionid: dealerdata.dealOrder.dealer_order[0].version_id,
            no: numbers,
            coupon: userInfo.userInfo.data.user_info.is_coupon,
            returnprice: typedata.versionOrder.data.version_list[0].price,
            cardtype: cardtype,
            uid: userInfo.userInfo.data.user_info.user_id,
            token: tokens
        })
    }

    async newyz() {
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let allList = await ctx.service.increment.userAllList(tokens)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, '', 2)
        let vouData = await ctx.service.increment.getvuser(tokens)

        if (allList.alllist.data.list.length == 0) {
            return await ctx.redirect('https://shop43229803.youzan.com/v2/tag/l8coycu01')
        } else {
            switch (allList.alllist.data.list[allList.alllist.data.list.length - 1].pay_list[allList.alllist.data.list[allList.alllist.data.list.length - 1].pay_list.length - 1].version_id) {
                case 2:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4416"
                    });
                    break;
                case 3:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4417"
                    });
                    break;
                case 4:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4418"
                    });
                    break;
                case 5:
                    var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
                        scene_str: "bid_4419"
                    });
                    break;
            }

            let addlist = allList.alllist.data.list[allList.alllist.data.list.length - 1].pay_list[allList.alllist.data.list[allList.alllist.data.list.length - 1].pay_list.length - 1]
            let userlistdata = JSON.parse(allList.alllist.data.list[allList.alllist.data.list.length - 1].user_info)
            console.log(userlistdata)
            let versionid = allList.alllist.data.list[allList.alllist.data.list.length - 1].pay_list[allList.alllist.data.list[allList.alllist.data.list.length - 1].pay_list.length - 1].version_id
            return await ctx.render('increment/newyz', {
                allList: addlist,
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                qrcode_url: qr_data.msg.url,
                ordertime: moment(addlist.create_time).format("YYYY-MM-DD"),
                vouData: vouData,
                userlistdata: userlistdata,
                versionid: versionid,
                user_id:userInfo.userInfo.data.user_info.user_id
            })
        }

    }

    async distributor(){
        const { ctx } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, '', 2)
        if (userInfo.userInfo.data.user_info.is_dealer == 0) {
            return await ctx.render('increment/distributor', {
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                content: ctx.query.content
            })
        }else{
            return await ctx.render('increment/distributorsuccess', {
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                content: ctx.query.content
            })
        }
    }

    async cash() {
        const {
            ctx
        } = this;
        let numbers = parseInt(ctx.query.n)
        return await ctx.render('increment/cashwithdrawal', {
            no: numbers
        })
    }

    async getDRList() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let cardList = await ctx.service.increment.getDealerReserveCardList(ctx.cookies.get(ctx.app.config.tokenName), msg.vid, msg.no, msg.btime, msg.etime, msg.state)
        ctx.body = {
            cardList: cardList,
            questmsg: msg
        }
    }

    async coupon() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let couponData = await ctx.service.increment.exchangeCoupon(ctx.cookies.get(ctx.app.config.tokenName), msg.no, msg.code)
        ctx.body = {
            couponData: couponData,
            questmsg: msg
        }
    }
    async wxbase() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let callback = await ctx.service.increment.callbackWxBase(msg.success, msg.object)
        ctx.body = {
            callback: callback,
            questmsg: msg
        }
    }
    async bindcard() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let bindcard = await ctx.service.increment.bindCard(ctx.cookies.get(ctx.app.config.tokenName), msg.id, msg.no)
        ctx.body = {
            bindcard: bindcard,
            questmsg: msg
        }
    }
    async dealerorder() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let dealerOrder = await ctx.service.increment.getDealerOrder(ctx.cookies.get(ctx.app.config.tokenName), msg.code, msg.btime, msg.etime, msg.type, msg.id)
        ctx.body = {
            dealerOrder: dealerOrder,
            questmsg: msg
        }
    }
    async adduser() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let addData = await ctx.service.increment.adduser(ctx.cookies.get(ctx.app.config.tokenName))
        ctx.body = {
            addData: addData,
            questmsg: msg
        }
    }
    async getvuser() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let getData = await ctx.service.increment.getvuser(ctx.cookies.get(ctx.app.config.tokenName))
        ctx.body = {
            getData: getData,
            questmsg: msg
        }
    }
    async getorder() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let orderData = await ctx.service.increment.getOrder(ctx.cookies.get(ctx.app.config.tokenName), parseInt(ctx.query.n))
        ctx.body = {
            orderData: orderData,
            questmsg: msg
        }
    }
    async getMaterials() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let orderData = await ctx.service.increment.getMaterials(ctx.cookies.get(ctx.app.config.tokenName), msg.mode, msg.id, msg.email)
        ctx.body = {
            orderData: orderData,
            questmsg: msg
        }
    }
    async withdraw() {
        const {
            ctx
        } = this;
        let msg = this.ctx.request.body;
        let withdata = await ctx.service.increment.withdraw(ctx.cookies.get(ctx.app.config.tokenName), msg.realname, msg.card, msg.phone, msg.money, msg.bankname)
        ctx.body = {
            withdata: withdata,
            questmsg: msg
        }
    }


    /**
     * 2021 新押题卷兑换码处理
     * @returns {Promise<*>}
     */
    async newtopic() {
        const {
            ctx
        } = this;
        if (!ctx.cookies.get(ctx.app.config.tokenName)) {
            let tokenInfo = await ctx.service.login.wxLogin("auth", "dealer_auto_system");
            var tokens = tokenInfo.msg
        } else {
            var tokens = ctx.cookies.get(ctx.app.config.tokenName)
        }
        let numbers = parseInt(ctx.query.n)

        console.log( 'numbers：'+ numbers );
        console.log( 'tokens：'+ tokens );

        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let typedata = await ctx.service.increment.getVersion(tokens, numbers)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let cardtype = parseInt(ctx.query.type)
        let types = parseInt(ctx.query.type)

        //如果用户信息错误？
        if (userInfo.userInfo.res_code != 1) {
            ctx.cookies.set(ctx.app.config.tokenName, "");
            return await ctx.render('increment/upgradesheet', {
                msg: userInfo.userInfo.msg,
                tokens: tokens
            })
        }

        //判断兑换券是否正确？
        if (typedata.versionOrder.res_code != 1){
            return await ctx.render('increment/upgradesheet', {
                msg: typedata.versionOrder.msg,
                tokens: ''
            })
        }

        //判断是否是经销商扫卡?
        if (userInfo.userInfo.data.user_info.is_dealer != 0) {
            console.log('==== 是否是经销商扫卡 ====');
            ctx.service.increment.setLog(tokens, "open_topic", "topicsheet_dealer", numbers)//记录执行日志，回执行两次
            return await ctx.render('increment/activationquestion', {
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                active: dealerdata.dealOrder.dealer_order,
                is_dealer: userInfo.userInfo.data.user_info.is_dealer,
                realtypedata: realtypedata,
                typedata: typedata,
                no: numbers,
                returnprice: typedata.versionOrder.data.version_list[0].price,
                did: userInfo.userInfo.data.user_info.dealer_id,
                versionid: typedata.versionOrder.data.version_list[0].id
            })
        }

        /** 以下为普通用户扫卡   **/
        console.log('==== 兑换券是否存在 ====');
        //兑换券商品是否存在，未激活
        // await ctx.service.increment.getCodeLog(tokens, numbers); //记录执行日志，回执行两次
        if (dealerdata.dealOrder.dealer_order.length == 0) {
            // await ctx.service.increment.setLog(tokens, "open_topic", "topic_err", numbers)//记录执行日志，回执行两次
            // return await ctx.render('increment/upgradesheet', {
            //     msg: '兑换卡信息错误',
            //     tokens: ''
            // })
            return await ctx.render('increment/topicsheet_new', {
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                typedata: typedata,
                realtypedata: realtypedata,
                active: dealerdata.dealOrder.dealer_order,
                exchange: userInfo.userInfo.data.user_info.is_exchange,
                // versionid: typedata.versionOrder.data.version_list[0].id,
                versionid: typedata.versionOrder.data.version_list[0].id, //修改为兑换内容已兑换卡包含内容为主
                no: numbers,
                coupon: userInfo.userInfo.data.user_info.is_coupon,
                returnprice: typedata.versionOrder.data.version_list[0].price,
                cardtype: cardtype,
                token: tokens,
                uid: userInfo.userInfo.data.user_info.user_id
            })
        }

        // type = 3 综合版本
        if ( typedata.versionOrder.data.version_list[0].type == 3 ) {
            if (dealerdata.dealOrder.dealer_order[0].is_self === false) {
                return await ctx.render('increment/upgradesheet', {
                    msg: '此卡已使用',
                    tokens: ''
                })
            }
            else {
                if (dealerdata.dealOrder.dealer_order[0].is_exchange == 0) {
                    return await ctx.render('increment/topicsheet_new', {
                        name: userInfo.userInfo.data.user_info.nickname,
                        avatar: userInfo.userInfo.data.user_info.avatar_url,
                        typedata: typedata,
                        realtypedata: realtypedata,
                        active: dealerdata.dealOrder.dealer_order,
                        exchange: userInfo.userInfo.data.user_info.is_exchange,
                        versionid: typedata.versionOrder.data.version_list[0].id, //修改为兑换内容已兑换卡包含内容为主
                        no: numbers,
                        coupon: userInfo.userInfo.data.user_info.is_coupon,
                        returnprice: typedata.versionOrder.data.version_list[0].price,
                        cardtype: cardtype,
                        token: tokens,
                        uid: userInfo.userInfo.data.user_info.user_id
                    })
                }
                else{
                    let orderData = await ctx.service.increment.getOrder(tokens, numbers)
                    let vouData = await ctx.service.increment.getvuser(tokens)
                    let examData = await ctx.service.increment.getExamCode(tokens, numbers)

                    return await ctx.render('increment/exchangecard_new', {
                        token: tokens,
                        name: userInfo.userInfo.data.user_info.nickname,
                        avatar: userInfo.userInfo.data.user_info.avatar_url,
                        uid: userInfo.userInfo.data.user_info.user_id,
                        active: userInfo.userInfo.data.user_info.is_activate,
                        exchange: dealerdata.dealOrder.dealer_order[0].is_exchange,
                        versionid: dealerdata.dealOrder.dealer_order[0].version_id,
                        no: numbers,
                        typedata: typedata,
                        vouData: vouData,
                        examData: examData,
                        orderData: orderData,
                        // qrcode_url: qr_data.msg.url,
                        orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                        ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].update_time).format("YYYY-MM-DD")
                    })
                }
            }
        }
        else {  // type = 2 押题卷版本
            //未兑换完成
            if (dealerdata.dealOrder.dealer_order[0].is_exchange === 0) {
                ctx.service.increment.setLog(tokens, "open_topic", "topicsheet_new", numbers)//记录执行日志，回执行两次
                return await ctx.render('increment/topicsheet_new', {
                    name: userInfo.userInfo.data.user_info.nickname,
                    avatar: userInfo.userInfo.data.user_info.avatar_url,
                    typedata: typedata,
                    realtypedata: realtypedata,
                    active: dealerdata.dealOrder.dealer_order,
                    exchange: userInfo.userInfo.data.user_info.is_exchange,
                    // versionid: dealerdata.dealOrder.dealer_order[0].version_id ? dealerdata.dealOrder.dealer_order[0].version_id : typedata.versionOrder.data.version_list[0].id,
                    versionid: typedata.versionOrder.data.version_list[0].id, //修改为兑换内容已兑换卡包含内容为主
                    no: numbers,
                    coupon: userInfo.userInfo.data.user_info.is_coupon,
                    returnprice: typedata.versionOrder.data.version_list[0].price,
                    cardtype: cardtype,
                    token: tokens,
                    uid: userInfo.userInfo.data.user_info.user_id
                })
            }
            else { // 兑换 已完成 完成 线上兑换信息
                if (dealerdata.dealOrder.dealer_order[0].is_self === false) { // 已使用兑换码是否是自己的
                    ctx.service.increment.setLog(tokens, "open_topic", "topic_over", numbers) //记录执行日志，回执行两次
                    return await ctx.render('increment/upgradesheet', {
                        msg: '此卡已使用',
                        tokens: ''
                    })
                }
                else {  // 已使用兑换码信息
                    let vouData = await ctx.service.increment.getvuser(tokens)
                    let orderData = await ctx.service.increment.getOrder(tokens, numbers)
                    let examData = await ctx.service.increment.getExamCode(tokens, numbers)

                    console.log( examData.examData.data );
                    console.log('=============== examData  END ====');
                    console.log('');

                    ctx.service.increment.setLog(tokens, "open_topic", "exchangecard_new", numbers);  //记录执行日志，回执行两次

                    return await ctx.render('increment/exchangecard_new', {
                        token: tokens,
                        name: userInfo.userInfo.data.user_info.nickname,
                        avatar: userInfo.userInfo.data.user_info.avatar_url,
                        uid: userInfo.userInfo.data.user_info.user_id,
                        active: userInfo.userInfo.data.user_info.is_activate,
                        exchange: dealerdata.dealOrder.dealer_order[0].is_exchange,
                        // versionid: dealerdata.dealOrder.dealer_order[0].version_id,
                        versionid: typedata.versionOrder.data.version_list[0].id, //修改为兑换内容已兑换卡包含内容为主
                        no: numbers,
                        typedata: typedata,
                        vouData: vouData,
                        examData: examData,
                        orderData: orderData,
                        // qrcode_url: qr_data.msg.url,
                        orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                        ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].update_time).format("YYYY-MM-DD")
                    })
                }
            }
        }
    }

    /**
     * 兑换详情
     *
     * @returns {Promise<*>}
     */
    async newexchanges() {
        const {
            ctx
        } = this;
        let tokens = ctx.cookies.get(ctx.app.config.tokenName)
        let numbers = parseInt(ctx.query.n)
        console.log('==== ================= ====');
        console.log( 'numbers：'+ numbers );
        console.log( 'tokens：'+ tokens );
        console.log('==== ===================== ====');
        let types = parseInt(ctx.query.type)
        let userInfo = await ctx.service.increment.getUserInfo(tokens, numbers, 2)
        let dealerdata = await ctx.service.increment.getDealerOrder(tokens, numbers, '', '', 2, '')
        let typedata = await ctx.service.increment.getVersion(tokens, numbers)
        let realtypedata = await ctx.service.increment.getVersion(tokens, '')
        let vouData = await ctx.service.increment.getvuser(tokens)
        let orderData = await ctx.service.increment.getOrder(tokens, numbers)
        let examData = await ctx.service.increment.getExamCode(tokens, numbers)
        console.log(orderData)
        // if (dealerdata.dealOrder.dealer_order) {
        //     switch (dealerdata.dealOrder.dealer_order[0] ? dealerdata.dealOrder.dealer_order[0].version_id : 2) {
        //         case 2:
        //             var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
        //                 scene_str: "bid_4416"
        //             });
        //             break;
        //         case 3:
        //             var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
        //                 scene_str: "bid_4417"
        //             });
        //             break;
        //         case 4:
        //             var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
        //                 scene_str: "bid_4418"
        //             });
        //             break;
        //         case 5:
        //             var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
        //                 scene_str: "bid_4419"
        //             });
        //             break;
        //         default:
        //             var qr_data = await ctx.service.api.curlPost('exam_signup/api/wx/getTempQrCode', {
        //                 scene_str: "bid_4419"
        //             });
        //     }
        // }

        console.log('==== examData ====');
        console.log( examData.examData.data );
        console.log('==== examData  end ====');

        //判断兑换券是否正确？
        if (typedata.versionOrder.res_code != 1){
            return await ctx.render('increment/upgradesheet', {
                msg: typedata.versionOrder.msg,
                tokens: '信息错误'
            })
        }

        ctx.service.increment.setLog(tokens, "open_topic", "exchangecard_new", numbers)//记录执行日志，回执行两次

        if (typedata.versionOrder.data.version_list[0].type == 3) {
            //预订卡 21年取消
            return await ctx.render('increment/exchangecard_new', {
                token: tokens,
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                active: userInfo.userInfo.data.user_info.is_activate,
                exchange: userInfo.userInfo.data.user_info.is_exchange,
                // versionid: dealerdata.dealOrder.dealer_order.length == 0 ? 0 : dealerdata.dealOrder.dealer_order[0].version_id,
                versionid: typedata.versionOrder.data.version_list[0].id, //修改为兑换内容已兑换卡包含内容为主
                no: numbers,
                typedata: typedata,
                uid: userInfo.userInfo.data.user_info.user_id,
                realtypedata: realtypedata,
                types: types,
                coupon: userInfo.userInfo.data.user_info.is_coupon,
                vouData: vouData,
                examDat: examData,
                orderData: orderData,
                // qrcode_url: qr_data.msg.url,
                orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].update_time).format("YYYY-MM-DD")
            })
        }
        else {
            return await ctx.render('increment/exchangecard_new', {
                token: tokens,
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,
                active: userInfo.userInfo.data.user_info.is_activate,
                exchange: userInfo.userInfo.data.user_info.is_exchange,
                // versionid: dealerdata.dealOrder.dealer_order.length == 0 ? 0 : dealerdata.dealOrder.dealer_order[0].version_id,
                versionid: typedata.versionOrder.data.version_list[0].id, //修改为兑换内容已兑换卡包含内容为主
                no: numbers,
                typedata: typedata,
                uid: userInfo.userInfo.data.user_info.user_id,
                realtypedata: realtypedata,
                types: types,
                coupon: userInfo.userInfo.data.user_info.is_coupon,
                vouData: vouData,
                examData: examData,
                orderData: orderData,
                // qrcode_url: qr_data.msg.url,
                orderuserdata: orderData.orderData.data.user_info == '' ? 0 : JSON.parse(orderData.orderData.data.user_info),
                ordertime: orderData.orderData.data.order_list.length == 0 ? 0 : moment(orderData.orderData.data.order_list[orderData.orderData.data.order_list.length - 1].update_time).format("YYYY-MM-DD")
            })
        }
    }

    /**
     * 我的兑换列表
     */
    async myorderlist() {
        const {
            ctx
        } = this;
        if (!ctx.cookies.get(ctx.app.config.tokenName)) {
            let tokenInfo = await ctx.service.login.wxLogin("auth", "dealer_auto_system");
            var tokens = tokenInfo.msg
        } else {
            var tokens = ctx.cookies.get(ctx.app.config.tokenName)
        }

        let userInfo = await ctx.service.increment.getUserInfo(tokens, 0, 2)
        console.log("========= userInfo  =============");
        console.log(userInfo.userInfo);
        console.log("======== userInfo  end =======");
        console.log("");

        let myorderlist = await ctx.service.increment.userAllList(tokens)

        console.log("=======【getUserOrderList】=======");
        console.log(myorderlist);
        console.log(myorderlist.alllist.data.list.length);
        console.log("=======【getUserOrderList  end 】=======");
        console.log("");

        if(myorderlist.alllist.res_code==1){
            return await ctx.render('increment/orderlist', {
                name: userInfo.userInfo.data.user_info.nickname,
                avatar: userInfo.userInfo.data.user_info.avatar_url,

                orderlist: myorderlist.alllist.data.list,
                exchange: userInfo.userInfo.data.user_info.is_exchange,
                //versionid: myorderlist.alllist.data.list[0] ?  myorderlist.alllist.data.list[0].curr_version_id : 0,
                coupon: userInfo.userInfo.data.user_info.is_coupon,
                token: tokens,
                uid: userInfo.userInfo.data.user_info.user_id
            })
        }

    }
}

module.exports = Increment;