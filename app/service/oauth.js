const Service = require('egg').Service;
var crypto = require("crypto");

class OauthService extends Service {
    //加密方法
    async aesEncode(data, key) {
        const cipher = crypto.createCipher('aes192', key);
        var crypted = cipher.update(data, 'utf8', 'hex');
        crypted += cipher.final('hex');
        return crypted;
    }
     //解密方法
    async aesDecode(encrypted, key) {
        const decipher = crypto.createDecipher('aes192', key);
        try{
            var decrypted = decipher.update(encrypted, 'hex', 'utf8');
            decrypted += decipher.final('utf8');
            return decrypted;
        }catch(error){
            return {res_code:-10008}

        }
      
    }
}
module.exports = OauthService;