module.exports = {
  CODE: {
    UNKNOWN: 1e3,
    NO_STATUS_CODE: 1001,
    RETRY_FAIL: 2001,
    ONUNLOAD_OR_ONHIDE: 2002,
    TIMEOUT: 2003,
    TIMEOUT_RETRY_FAIL: 2004,
    TIMEOUT_NO_RETRY: 2005,
    NO_NETWORK: 2006,
    ABORT: 2007,
    OVER_LIMIT: 2008,
    CANCEL: 2009,
    ANTI_CRAWLER_ACTION_1: 2010
  },
  ERR_MSG: {
    STATUS_CODE_NO_200: "request fail: statusCode is not 200",
    DOWNLOAD_NOT_SUCCESS: "download fail: download is not success",
    CANCEL: "request fail: request is canceled",
    ANTI_CRAWLER_ACTION_1: "request fail: [反爬拦截]标识1 => 弹出验证码"
  }
};