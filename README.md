## 项目简介

图书网移动端网页（Express 转 Egg 版本）。

## 环境要求

- **Node.js**：`>= 8.9.0`（见根 `package.json` 的 `engines`）
- **npm**：建议使用与 Node 版本匹配的 npm

## 项目结构（简要）

- **Egg 服务端**：根目录（`app/`、`config/`、`app.js`）
- **前端 tlmall（Vue2）**：`tlmall/`（独立 `package.json`，用于构建产物）
- **静态资源**
  - 本地开发：`config/config.local.js` 配置静态目录为 `app/public/pro`
  - 生产环境：`config/config.prod.js` 配置静态目录为 `app/public/dist`

## 本地开发

### 安装依赖

```bash
$ npm i
```

### 启动（推荐）

根目录执行：

```bash
# 同时启动 Egg（7000端口）+ gulp BrowserSync
$ npm run dev
```

- **Egg 本地端口**：`http://localhost:7000`
- **页面入口**：`http://localhost:7000/tlmall`

### 启动（带 tlmall 构建，适合联调）

```bash
# 先在 tlmall 内执行 build，再回到根目录启动 dev
$ npm run mock
```

> `npm run mock` 实际执行：`cd tlmall && npm run build && cd .. && npm run dev`

### 仅启动 Egg（不跑 BrowserSync）

```bash
$ npm run local
```

## 生产部署

```bash
$ npm run build   # gulp build（生成 dist 静态资源）
$ npm run start   # egg-scripts start（daemon）
$ npm run stop
```

## 配置说明（高频项）

- **环境切换**
  - 本地：`npm run local` / `npm run dev`（通过 `EGG_SERVER_ENV=local`）
  - 生产：`npm run start`（通过 `EGG_SERVER_ENV=prod`）
- **HOST**
  - 默认：`config/config.default.js`：`https://m.tledu100.com`
  - 本地：`config/config.local.js`：`http://192.168.164.128:7000`（如需改成本机可自行调整）
- **生产监听端口**
  - `config/config.prod.js`：`cluster.listen.port = 7043`

## 常用命令速查（根目录）

- **dev**：`npm run dev`（Egg + BrowserSync）
- **local**：`npm run local`（只跑 Egg）
- **mock**：`npm run mock`（先构建 tlmall 再 dev）
- **build**：`npm run build`（gulp build）
- **start/stop**：`npm run start` / `npm run stop`（生产守护进程）

## 常用访问路径（部分）

- **图书商城入口**：`/tlmall`
- **课程列表**：`/tlmall/list`
- **商品详情**：`/tlmall/detail`
- **登录信息**：`/tlmall/login`
- **联考查分**：`/check_score`

## 功能概览（按业务模块）

> 以 `app/router.js` 的路由为准，下面列的是核心业务能力与常见入口。

### 图书扫码 / 防伪验证 / 兑换

- **图书扫码验证**：`/q`、`/q1`、`/yg/q`（微信登录中间件）
- **课程帮用户兑换课程**：`/exchange?subject=...`
- **押题卷兑换/课程兑换（校验页）**：`/class_verify`

### 扫码测评

- **测评登录/入口**：`/t`
- **测评成功页**：`/s`

### 联考查分 / 排名 / 联考答案

- **联考查分**：`/check_score`
- **联考排名**：`/score_rank`
- **清理 token**：`/clear_token`
- **联考查询/录入答案与报告**：`/lk/lk_check`、`/lk/lk_answer`、`/lk/a_r`、`/lk/a_r_info`

### 图书商城（tlmall：商品/下单/订单/下载）

- **商城首页（新列表）**：`/tlmall`
- **商品列表**：`/tlmall/list`
- **商品详情**：`/tlmall/detail`
- **介绍页**：`/tlmall/intro`
- **下单/报名页**：`/tlmall/signup`
- **地址管理**：`/tlmall/address`
- **订单列表/详情**：`/tlmall/order_list`、`/tlmall/order_detail`
- **代付**：`/tlmall/another_pay`
- **支付结果/核对**：`/tlmall/check_detail`
- **资料下载**：`/tlmall/downloads`
- **京东兑换码页面**：`/tlmall/jd_cash`
- **Token 存储接口**：`POST /tlmall/storeToken`
- **密卷（押题卷）相关**：`/tlmall/private_paper/detail`、`POST /tlmall/private_paper/exchange_by_code`

### 经销商授权 / 提现 / 有赞入口（increment）

- **经销商授权系统**：`/ds`
- **用户首页/答题/活动**：`/ts`、`/newts`
- **提现/订单/兑换卡/预约等页面**：`/ns`、`/cw`、`/exchange_card`、`/newexchange_card`、`/reservation`、`/myorder` 等
- **相关接口（POST）**：`/setDealerInfo`、`/withdraw`、`/getDealerOrder` 等

### 课后评价

- **一对一课后评价**：`/lesson_evaluation`
- **班课课后评价**：`/lesson_class_evaluation`

### 聊天 & 海报 & OSS

- **PC 端聊天**：`/chat_room`
- **海报生成**：`/makePostcard`、`/flagbill`
- **获取 OSS 签名**：`POST /getOssSign`

### 物理课程（wy）

- **王羽物理相关页面**：`/tlmall/wy_subject`、`/tlmall/wy_course`、`/tlmall/wy_course_pc`

## 常见问题

- **tlmall 相关命令在哪执行？**
  - `npm run mock` 会自动进入 `tlmall/` 做一次 `npm run build`，一般无需手动进入。
  - 如果你要单独开发 tlmall：进入 `tlmall/` 后运行 `npm run dev`（webpack-dev-server）。
- **页面 404 / 静态资源不更新**
  - 本地开发静态目录走 `app/public/pro`（见 `config/config.local.js`）。
  - 生产环境静态目录走 `app/public/dist`（见 `config/config.prod.js`），需要先 `npm run build`。


## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)
