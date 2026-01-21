'use strict';
const { app, mock, assert } = require('egg-mock/bootstrap');

describe('test/controller/book.test.js', () => {
  describe('测试首页访问', () => {
    it('访问正常', () => {
      // 对 app 发起 `GET /` 请求
      return app.httpRequest()
        .get('/')
        .expect(200); // 期望返回 status 200
    });
  });
});
