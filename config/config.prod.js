'use strict';
var path = require("path")
module.exports = {
  HOST: "https://m.tledu100.com",
  view: {
    root: path.join(__dirname, "../app/public/dist/views")
  },
  static: {
    prefix: "/",
    dir: path.join(__dirname, "../app/public/dist")
  },
  //配置中间键 notfoundHandler：当页面找不到的时候进行跳转
  alinode: {
    server: 'wss://agentserver.node.aliyun.com:8080',
    appid: '36388',
    secret: '27c5d20e1a1c51f382cf62ea4859a914647c5371',
    logdir: path.join(__dirname, "../logs/alinode"),
    error_log: []
  },
  cluster: {
    listen: {
      port: 7043,
      hostname: '127.0.0.1',
      workers: 1
    }
  },
  onerror: {
      all(err, ctx) {
          // 在此处定义针对所有响应类型的错误处理方法
          // 注意，定义了 config.all 之后，其他错误处理方法不会再生效
          ctx.status = 500;
          ctx.body = '<h2>服务器内部异常，稍候请刷新页面重试！</br>'+ err +'</h2>';
      }
  }
};
