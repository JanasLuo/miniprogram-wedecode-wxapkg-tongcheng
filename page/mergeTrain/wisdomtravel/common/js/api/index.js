Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = Object.assign || function(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e];
    for (var s in r) Object.prototype.hasOwnProperty.call(r, s) && (t[s] = r[s])
  }
  return t
};
exports.getWorkTime = function() {
  return (0, r.get)(s.apiHost + "/smarttravelbff/getWorkTime")
}, exports.getPassengers = function(t) {
  return (0, r.post)("https://wx.17u.cn/flightedward/passengers/contactfacade/findbybparams", t)
}, exports.preBook = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/preBook", t)
}, exports.verifyTickets = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/verifyTickets", t)
}, exports.bookOrder = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/orderBook", t)
}, exports.bookResult = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/bookResult", t)
}, exports.getOrderDetail = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/orderDetail", t)
}, exports.getShareOrderDetail = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/shareOrderDetail", t)
}, exports.cancelOrder = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/cancelTrade", t)
}, exports.getTrainCoupon = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getTrainCouponList", t)
}, exports.getShelfDetails = function(t) {
  var e = !0 === o.default.getStorage("diyIsClosed") ? 1 : 2;
  return (t = t || {}).paramExt = t.paramExt || {}, t.paramExt.personalRecommend = e, (0, r.post)(s.apiHost + "/smarttravelbff/shelfSearch", t)
}, exports.additionalBook = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/additionalBook", t)
}, exports.getFlightCoupon = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getFlightCouponList", t)
}, exports.getFlightListCoupon = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/flight/sendCoupon", t)
}, exports.findprompts = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/findprompts", t)
}, exports.transferPlanRecord = function(t) {
  return (0, r.post)("https://wx.17u.cn/wisdomtraveltransfer/combinedTransport/transferPlanShowRecord", t, {
    skipCommonData: !0
  })
}, exports.calcActivityDetail = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/calcActivityDetail", t)
}, exports.FareRuleDetailRequest = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/fareRuleDetail", t)
}, exports.queryAirMidendConfig = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryAirMidendConfig", t)
}, exports.queryAirMember = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryAirMember", t)
}, exports.batchRegisterAirMember = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/batchRegisterAirMember", t)
}, exports.queryRealName = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryRealName", t)
}, exports.queryMemberTagFacade = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryMemberTagFacade", t)
}, exports.queryRiskdecider = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryRiskdecider", t)
}, exports.queryTrielements = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryTrielements", t)
}, exports.verifyTrielements = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/verifyTrielements", t)
}, exports.wxVerifyWithMobile = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/wxVerifyWithMobile", t)
}, exports.wechatPayOauth = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/wechatPayOauth", t)
}, exports.getMilesRules = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getMilesRules", t)
}, exports.getMilesRulesDetail = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getMilesRulesDetail", t)
}, exports.getMilesBalance = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getMilesBalance", t)
}, exports.getConfiguration = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getConfiguration", t)
}, exports.getTcPassengerList = function(e) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/tcPassengerList", t({}, e, {
    _version: 1
  }))
}, exports.get12306PassengerList = function(e) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/tvb/passengerList", t({}, e, {
    _version: 1
  }))
}, exports.addTcPassenger = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/tcPassengerAdd", t)
}, exports.getPassengerLimit = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getPassengerLimit", t)
}, exports.createAddPassengerShareInfoAPI = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/createAddPassengerShareInfo", t, {
    timeout: 3e4
  })
}, exports.refreshAddPassengerShareInfoAPI = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/refreshAddPassengerShareInfo", t)
}, exports.unselectPassengerShareAPI = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/unselectPassengerShare", t)
}, exports.upAddPassengerDynamicMessageAPI = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/upAddPassengerDynamicMessage", t)
}, exports.passengerAddAPI = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/tvb/passengerAdd", t)
}, exports.sendValidateCode = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/sendValidateCode", t)
}, exports.checkValidateCode = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/checkValidateCode", t)
}, exports.queryiFlightTrainList = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/queryiFlightTrainList", t)
}, exports.addPassengerByH5 = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/addPassengerByH5", t)
}, exports.getFlightBaseValidData = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/flight/getBaseValidData", t)
}, exports.queryFlightPassengers = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/flight/passengers", t)
}, exports.flyMobileSourceConfigs = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/flight/flyMobileSourceConfigs", t)
}, exports.updateTcPassenger = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/tcPassengerUpdate", t)
}, exports.deleteTcPassenger = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/tcPassengerDelete", t)
}, exports.queryDishonesty = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/flight/queryDishonesty", t)
}, exports.getCancelPayRecomPop = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/getCancelPayRecomPop", t)
}, exports.partialCancel = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/shelf/partialCancel", t)
}, exports.getUnusedDiscountData = function(t) {
  return (0, r.post)(s.apiHost + "/smarttravelbff/payRetentionDiscountQuery", t)
};
var e, r = require("../http/index"),
  s = require("../config"),
  a = require("../../../../../mergeTraincommon/script/tUtil.js"),
  o = (e = a) && e.__esModule ? e : {
    default: e
  };