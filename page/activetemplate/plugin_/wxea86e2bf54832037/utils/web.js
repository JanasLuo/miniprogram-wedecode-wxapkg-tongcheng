const cryptor = require('./cryptor.js');
const logger = require('./logger.js');

const defaultHeaders = {
  appNo: 'APP1753861018725'
};

/**
 * 响应状态码
 */
const STATUS_CODE = {
  SUCCESS: 200,
  UN_AUTH: 401,
  SUSPEND: 50301,
  NOT_VERIFY: 70411
};

function getBaseUrl() {
  return 'https://apps.ysfog.com';
}

function getStaticBaseUrl() {
  const baseUrl = getBaseUrl();
  return baseUrl.includes('apps') ? 'https://static.ysfog.com' : baseUrl;
}

function getTrackBaseUrl() {
  const baseUrl = getBaseUrl();
  return baseUrl.includes('apps') ? 'https://opens.ysfog.com' : baseUrl;
}

function getCurrentStaticVersion() {
  return wx.getStorageSync('staticVersion') || '01';
}

function getFullStaticPath(path, extension = 'png') {
  return `${getStaticBaseUrl()}/static/tcTravel${path}.${extension}?v=${getCurrentStaticVersion()}`;
}

function request(options) {
  return new Promise(async (resolve, reject) => {
    let {
      url,
      method = 'POST',
      data = {},
      header = {},
      timeout = 5000,
      spBaseUrl, // 特殊访问地址
      silence, // true 为弹窗静默接口
      silenceCodes = [], // 弹窗静默返回码数组
      beginWithShowLoading = false,
      endWithHideLoading = true, // true 隐藏加载框, false 不隐藏
      staticJson = false, // true 从服务器获取静态json
      dataType = 'json',
      isSecurity = true, // 接口参数加密，默认true
      isTrackApi = false
    } = options;
    staticJson && (isSecurity = false);
    if (isTrackApi) {
      spBaseUrl = getTrackBaseUrl();
      silence = true;
    }
    if (isSecurity) {
      const token = wx.getStorageSync('token');
      defaultHeaders['authorization-cert'] = token;
      data = {
        cipherStr: cryptor.aesEncrypt(JSON.stringify(data), token)
      };
    }

    beginWithShowLoading &&
      wx.showLoading({
        title: '加载中'
      });
    const requestUrl = `${spBaseUrl || getBaseUrl()}${url}${staticJson ? '?v=' + getCurrentStaticVersion() : ''}`;
    logger.log('wx.request requestUrl: ', requestUrl);
    wx.request({
      url: requestUrl,
      method,
      data,
      header: Object.assign(defaultHeaders, {}, header),
      timeout,
      dataType,
      enableHttp2: true,
      success: async (res) => {
        logger.log('wx.request 请求结果: ', res);
        if (res.statusCode === 200) {
          if (staticJson) {
            logger.log(`wx.request url:(${requestUrl}) - staticJson请求成功，返回数据: `, res.data);
            resolve(res.data);
          } else {
            const {
              code,
              message,
              result
            } = res.data;
            switch (Number(code)) {
              case STATUS_CODE.SUSPEND:
                // wx.reLaunch({ url: `../suspension/suspension?message=${message}` });
                reject(res);
                break;
              case STATUS_CODE.SUCCESS:
                const resultData = isSecurity ?
                  await _parseResultData(result || message) :
                  result || (typeof result === 'boolean' ? result : message);
                logger.log(`url:(${requestUrl}) - 请求成功，返回数据: `, resultData);
                resolve(resultData);
                break;
              default:
                logger.log(`url:(${requestUrl}) - 请求业务失败, code: `, code, 'message: ', message);
                if (!silence && !silenceCodes.includes(Number(code))) {
                  wx.hideLoading();
                  setTimeout(() => {
                    wx.showToast({
                      title: message || '服务繁忙，请稍后再试',
                      icon: 'none',
                      duration: 2000
                    });
                  }, 500);
                }
                reject(res.data);
            }
          }
        } else {
          logger.error('wx.request 请求失败(statusCode !== 200): ', res);
          const {
            data,
            message
          } = res;
          if (data.code == STATUS_CODE.UN_AUTH) {
            reject(res);
            // try {
            //     __unAuthRequestHandler() && (await request(options));
            // } catch (e) {
            //     logger.error(`wx.request unAuth handler fail: `, e);
            //     reject(e);
            // }
          } else if (!silence && !silenceCodes.includes(Number(data.code))) {
            wx.hideLoading();
            setTimeout(() => {
              wx.showToast({
                title: message || '服务繁忙，请稍后再试',
                icon: 'none',
                duration: 2000
              });
            }, 500);
          }
          reject(res);
        }
      },
      fail: (err) => {
        logger.error('wx.request 请求失败: ', err);
        reject(err);
      },
      complete: () => {
        endWithHideLoading && wx.hideLoading();
      }
    });
  });
}

function _parseResultData(decryptText) {
  return new Promise(async (resolve) => {
    if (!decryptText) {
      resolve('');
      return;
    }
    try {
      let res = cryptor.aesDecrypt(decryptText, wx.getStorageSync('token'));
      if (res && typeof res === 'string') {
        try {
          res = JSON.parse(res);
        } catch {}
      }
      resolve(res);
    } catch {
      resolve('');
    }
  });
}

module.exports = {
  getBaseUrl,
  getStaticBaseUrl,
  getTrackBaseUrl,
  getCurrentStaticVersion,
  getFullStaticPath,
  request
};