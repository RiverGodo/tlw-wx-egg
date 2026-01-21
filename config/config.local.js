'use strict';
var path = require("path")
module.exports =  {
  HOST: "http://192.168.164.128:7000",
  // HOST: "http://m.tledu100.com",
  logger:{
      level: 'DEBUG',
  },
  static:{
      prefix:"/",
      dir: path.join(__dirname,"../app/public/pro")
  }
};