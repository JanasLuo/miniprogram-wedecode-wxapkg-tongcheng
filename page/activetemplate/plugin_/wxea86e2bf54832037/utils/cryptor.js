const cryptoJS = require('./crypto-js.min');

const cipherConfig = {
  mode: cryptoJS.mode.ECB,
  padding: cryptoJS.pad.Pkcs7
};

const _getKey = (keySource, integrated = false) => {
  let key = integrated ? keySource : keySource.substr(keySource.length - 16);
  key = cryptoJS.SHA1(cryptoJS.SHA1(key)).toString().substring(0, 32);
  return key;
};

const _checkKeySource = (keySource, integrated = false) => {
  if (!keySource || (!integrated && keySource.length < 16)) {
    return false;
  }
  return true;
};

/**
 * aes加密
 * @param data
 * @param keySource
 * @param integrated
 * @returns
 */
function aesEncrypt(data, keySource, integrated = false) {
  if (!_checkKeySource(keySource, integrated)) {
    throw new Error(JSON.stringify({
      message: `keySource填写不正确: ${keySource}`,
      code: '-100'
    }));
  }
  const encrypt = cryptoJS.AES.encrypt(data, cryptoJS.enc.Hex.parse(_getKey(keySource, integrated)), cipherConfig);
  return encrypt.ciphertext.toString(cryptoJS.enc.Hex).toUpperCase();
}

/**
 * aes解密
 * @param data
 * @param keySource
 * @returns
 */
function aesDecrypt(data, keySource, integrated = false) {
  if (!_checkKeySource(keySource, integrated)) {
    throw new Error(`keySource填写不正确: ${keySource}`);
  }
  const ciphertext = cryptoJS.enc.Hex.parse(data);
  const decrypt = cryptoJS.AES.decrypt(
    cryptoJS.lib.CipherParams.create({
      ciphertext
    }),
    cryptoJS.enc.Hex.parse(_getKey(keySource, integrated)),
    cipherConfig
  );
  const result = decrypt.toString(cryptoJS.enc.Utf8) || '';
  if (result) {
    try {
      return JSON.parse(result);
    } catch (e) {
      return result;
    }
  }
}

module.exports = {
  aesEncrypt,
  aesDecrypt
};