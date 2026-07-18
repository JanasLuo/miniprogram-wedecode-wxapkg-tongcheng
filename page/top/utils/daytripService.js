Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a, e = require("../../../util/util"),
  t = (a = e) && a.__esModule ? a : {
    default: a
  },
  r = require("../../../util/md5"),
  i = require("../utils/util"),
  u = require("../utils/config"),
  c = "8dfb6583ac874c51a3fefc164e96c93f";
exports.default = {
  publicRequest: function(a, e) {
    var l = a.header,
      s = a.params,
      n = a.url,
      p = a.method;
    s || (s = {});
    var o = "";
    if (n) {
      var h = n && n.split("/");
      o = h && h.length && h[h.length - 1] ? h[h.length - 2] + "/" + h[h.length - 1] : h[h.length - 3] + "/" + h[h.length - 2]
    }
    s.clientType = 1, s.account = c, s.timestamp = (new Date).getTime() + "" + parseInt(100 * Math.random()), s.guid = s.unionId, s.sign = (0, r.md5)(c + "b6eaacd557063ac7" + o + s.timestamp + s.guid), s.platId = u.platId, p && "get" === p.toLocaleLowerCase() && (n = n + "?" + (0, i.formatObj)(s)), t.default.requestData({
      url: n,
      header: l,
      method: p || "POST",
      data: s,
      success: function(a) {
        "function" == typeof e && e(a.data)
      }
    })
  },
  getDaytripExplainRequest: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/sceneryResource/bookPackageList";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripRedPackage: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/coupon/rechargeCoupon";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  refreshDaytripExplainByProduct: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/sceneryResource/refreshPackageListByProduct";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getExplainDetail: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/resource/travelJourney";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getExplainRefundDetail: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/resource/refundModifyRules";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getExplainSaleInfo: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/marketing/productSaleStat";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripDetainment: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/hotelMarketing/listDetailPopUpInfo";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripDetainmentConfig: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/config/getJson";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripTravelJourney: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/ticketFun/travelJourney";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripRefundModifyRules: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/ticketFun/refundModifyRules";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripOtherInstructions: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/ticketFun/otherInstructions";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  },
  getDaytripCashbackInfo: function(a, e) {
    var t = a.header,
      r = a.params,
      i = u.wchat17u + "/localactivityapi/ticketFun/queryCashbackInfoForBook3";
    this.publicRequest({
      header: t,
      params: r,
      url: i
    }, e)
  }
};