Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = operateWXData;
var _logger = _interopRequireDefault(require("./logger"));

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var Logger = (0, _logger.default)('operateWXData');

/**
 * 数据管道调用封装
 */
function operateWXData(reqData) {
  return new Promise(function(resolve, reject) {
    // @ts-ignore
    wx.operateWXData({
      apiName: 'webapi_wxahotdrama',
      reqData: reqData,
      success: function success(res) {
        var _res$respData = res.respData,
          respData = _res$respData === void 0 ? {} : _res$respData;
        var errCode = +respData.err_no || 0;
        if (!errCode) {
          try {
            var resData = JSON.parse(respData.data || '{}');
            var _resData$base_resp = resData.base_resp,
              baseResp = _resData$base_resp === void 0 ? {} : _resData$base_resp;
            if (baseResp.ret) {
              reject(baseResp);
              return;
            }
            resolve(resData);
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            Logger.error('operateWXData fail', err);
            reject({
              ret: -10086
            });
          }
        } else {
          Logger.error('operateWXData fail', res);
          reject({
            ret: errCode
          });
        }
      },
      fail: reject
    });
  });
}