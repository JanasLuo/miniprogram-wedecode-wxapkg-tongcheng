var _ = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  e = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  },
  t = require("./failResponse.js").failResponseShowModal;
wx.tn.regeneratorRuntime;
module.exports = {
  onAfterRequest: function(r) {
    return _(this, void 0, void 0, (function() {
      var _, n, a, s, i, o, c, u;
      return e(this, (function(e) {
        switch (e.label) {
          case 0:
            if (_ = r.data, n = r.config, a = r.profile, s = void 0 === a ? {} : a, i = r.header, o = void 0 === i ? {} : i, c = r.__fromCache__, u = r.preloadType, n.isXlog) return [2];
            if (wx.tn.AsyncModWrap.invokeMethod("sendServiceDataLog", r), !r.__isError__) return [3, 1];
            throw t(r), _;
          case 1:
            return e.trys.push([1, 4, , 5]), "function" != typeof n.transformResponse ? [3, 3] : [4, n.transformResponse.call(n.ctx, _)];
          case 2:
            _ = e.sent() || _, e.label = 3;
          case 3:
            return wx.elong_utils.isObject(_) && (_.profile = function(_, e) {
              var t = {
                __RequestStart__: _.__StartTime__,
                __DispatchRequest__: _.__DispatchRequest__,
                __RunNextTask__: _.__wxRequestTime__,
                __WxRequestStart__: _.__wxRequestTime__,
                __CheckCacheStart__: _.__CheckCacheStart__,
                __ReadJsonTimes__: _.__ReadJsonTimes__,
                __CheckCacheEnd__: _.__CheckCacheEnd__,
                __EncryptSignStart__: _.__EncryptSignStart__,
                __EncryptSignEnd__: _.__EncryptSignEnd__,
                __SaveCacheStart__: _.__SaveCacheStart__,
                __WriteJsonTimes__: _.__WriteJsonTimes__,
                __SaveCacheEnd__: _.__SaveCacheEnd__,
                __HeaderReceivedTime__: _.__headerReceivedTime__,
                __WxRequestEnd__: _.__EndTime__,
                __RequestSuccess__: _.__EndTime__,
                __RequestEnd__: _.__EndTime__,
                __RespAfterStart__: _.__EndTime__,
                __RespAfterEnd__: Date.now(),
                __ReqTime__: Date.now() - _.__StartTime__
              };
              return Object.assign(e, t)
            }(n, s), _.__header = o, _.__pvid = n.pvid, _.__reqId = n.__TaskId__, _.__isCache = c || !1, _.__retryCount = n.retryCount || 0, _.__cacheKey = n.__cacheKey__ || "", _.__preloadType = null != u ? u : n.preloadType || 0), [3, 5];
          case 4:
            return e.sent(), [3, 5];
          case 5:
            return [2, _]
        }
      }))
    }))
  }
};