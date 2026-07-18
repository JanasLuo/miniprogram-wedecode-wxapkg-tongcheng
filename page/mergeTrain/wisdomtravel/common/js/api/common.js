function t(t, r) {
  if (!r) {
    var a = f(t.keys, t.raw);
    if (a) return Promise.resolve({
      code: 200,
      data: e({}, a)
    })
  }
  return (0, o.post)(n.apiHost + "/smarttravelbff/configuration", t)
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = Object.assign || function(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e];
    for (var o in r) Object.prototype.hasOwnProperty.call(r, o) && (t[o] = r[o])
  }
  return t
};
exports.getSMTConfiguration = function(e) {
  return t({
    keys: [e]
  })
}, exports.handleTempData = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/handleTmpData", t)
}, exports.getShelfInfo = function(t) {
  var e = !0 === s.default.getStorage("diyIsClosed") ? 1 : 2;
  (t = t || {}).paramExt = t.paramExt || {}, t.paramExt.personalRecommend = e;
  var r = getApp().globalData.hx_shelf_sessionId;
  return t.sessionId = r, (0, o.post)(n.apiHost + "/smarttravelbff/shelfSearch", t)
}, exports.getFlightShelfInfo = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/flightShelfSearch", t)
}, exports.getFlightShelfInfoV2 = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/flightShelfSearchV2", t)
}, exports.getShelfBindingMarketingActivities = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/getShelfBindingMarketingActivities", t)
}, exports.getShelfDetailInfo = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/shelfDetailSearch", t)
}, exports.getAgreementInfo = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/getLeonidmanagerAgreement", t)
}, exports.getAgreementIFlightInfo = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/getLeonidmanagerIFlightAgreement", t)
}, exports.queryTrainProduct = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/queryTrainTicketsLeft", t)
}, exports.createTempOrderBook = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/tempOrderBook", t)
}, exports.getCommonConfig = function(t) {
  var r = i(t.key);
  return r ? Promise.resolve({
    code: 200,
    data: e({}, r)
  }) : (0, o.post)(n.apiHost + "/smarttravelbff/commonConfig", t)
}, exports.setPassengerCompletion = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/tvb/passengerCompletion", t)
}, exports.verifyIdentityEticketPassenger = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/tvb/verifyIdentity", t)
}, exports.getBaggageStatement = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/refundchange", t)
}, exports.getUnionConfig = t, exports.queryBusServiceFee = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/queryBusServiceFee", t)
}, exports.getUnionIdAbTest = function(t) {
  return (0, o.get)(n.apiHost + "/smarttravelbff/getUnionIdAbTest", t)
}, exports.getPayAuthorize = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/pay/checkPayFree", t)
}, exports.payDirectDebit = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/pay/payDirectDebit", t)
}, exports.intelligenSearch = function(t) {
  return (0, o.post)("https://train.17u.cn/smarttravelbff/intelligenSearch", t)
}, exports.checkCrossBorderStation = function(t) {
  return (0, o.get)(n.apiHost + "/smarttravelbff/checkCrossBorderStation", t)
}, exports.userAccountCodeCheck = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/userAccountCodeCheck", t)
}, exports.getRecommendBus = function(t) {
  return t.transferType = "bus", (0, o.post)(n.apiHost + "/smarttravelbff/wxSearchList", t)
}, exports.busValidate = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/wxSearchBusValidate", t)
}, exports.getRecommendMix = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/recommend/mix", t)
}, exports.ttCombinSeatQuery = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/ttCombinSeatQuery", t)
}, exports.getMossPassword = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/getMossPassword", t)
}, exports.getExpNoVersion = function(t) {
  var e = s.default.getStorage("tongcheng.memberid") || "",
    r = s.default.getStorage("tongcheng.openid") || "",
    a = s.default.getStorage("tongcheng.unionid") || "";
  return (0, o.get)(n.apiHost + "/smarttravelbff/getExpNoVersion?expNo=" + t + "&openId=" + r + "&unionId=" + a + "&mid=" + e + "&pid=852")
}, exports.getTransferFlight = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/transferFlight", t)
}, exports.getCouponsToMilesRule = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/getCouponsToMilesRule", t)
}, exports.couponsToMiles = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/couponsToMiles", t)
}, exports.queryMarketVipMileInfo = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/queryMarketVipMileInfo", t)
}, exports.getQrcode = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/getQrcode", t)
}, exports.queryPromotionInfo = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/queryPromotionInfo", t)
}, exports.getDiscountTagData = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/queryDicountTags", t)
}, exports.queryActivityAd = function(t) {
  return (0, o.post)(n.apiHost + "/smarttravelbff/queryActivityAd", t)
};
var r, o = require("../http/index"),
  n = require("../config"),
  a = require("../../../../../mergeTraincommon/script/tUtil.js"),
  s = (r = a) && r.__esModule ? r : {
    default: r
  },
  i = function(t) {
    try {
      t = t || [], t = Array.isArray(t) ? t : [t];
      var r = getApp().globalData.hx_commonConfig_cache;
      if (!r) return null;
      var o = function(t, e) {
        t = t || [];
        var r = Array.isArray(t) ? t : [t];
        if (!e) return r;
        var o = Object.keys(e) || [];
        return r.filter((function(t) {
          return !o.includes(t)
        }))
      }(t, r);
      if (o && o.length) return s.default.pushEvent("HX_COMMONCONFIG_UNCACHED_KEYS", {
        notCachedKeys: o
      }), null;
      var n = function(t, e) {
        t = t || [], t = Array.isArray(t) ? t : [t], e = e || {};
        var r = {};
        return t.forEach((function(t) {
          r[t] = e[t]
        })), r
      }(t, r);
      return e({
        srvtime: r.srvtime
      }, n)
    } catch (t) {
      return null
    }
  },
  f = function(t, r) {
    t = t || [];
    try {
      var o = getApp().globalData.hx_abAndSwitch_cache;
      if (!o) return null;
      if (o.page !== function() {
          var t = getCurrentPages();
          return t[t.length - 1].route
        }()) return null;
      var n = o.keys || [],
        a = t.filter((function(t) {
          return !n.includes(t)
        }));
      if (a && a.length) return null;
      var s = function(t, e, r) {
        e = e || {}, r = r || !1;
        var o = {};
        return (t = t || []).forEach((function(t) {
          o[t] = r || "boolean" == typeof e[t] ? e[t] : "A" === String(e[t])
        })), o
      }(t, o.iTrainSwitch, r);
      return {
        iTrainSwitch: e({}, s)
      }
    } catch (t) {
      return null
    }
  };