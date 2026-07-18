function e(e, r, t) {
  return r in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e
}
require("../../../../../@babel/runtime/helpers/Arrayincludes"), require("../../../../../@babel/runtime/helpers/Objectvalues"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getAdultUnitTicketPriceForDiscountCheck = exports.PRICE_DETAIL_INIT = exports.mergeUserDiscountItems = exports.computePriceDetail = void 0;
var r, t = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var s in t) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s])
    }
    return e
  },
  s = require("../../../../mergeTraincommon/new/script/base"),
  n = require("../../../../mergeTraincommon/new/model/passenger/enums.js"),
  a = require("../../utils/enums.js"),
  u = require("../../utils/index"),
  i = require("../../../../mergeTraincommon/script/tUtil.js"),
  o = require("../../../../traincommon/script/common.js"),
  c = (e(r = {}, n.PassTypes.adult, "成人票"), e(r, n.PassTypes.children, "儿童票"), e(r, n.PassTypes.student, "学生票"), e(r, n.PassTypes.cj, "残军票"), r),
  l = e({}, n.PassTypes.children, "*儿童票暂收最高票价，实际票价以出票结果为准"),
  p = ["DATE_CACHE", "NO_DATE_CACHE", "MANUAL"];
exports.computePriceDetail = function(r) {
  function t(e, r) {
    return Number(h ? I[e] : 0) || Number(d[e]) || Number(r ? d[r] : 0) || g
  }
  var m, d = r.seatInfo,
    T = r.passengerData,
    y = r.channelInfo,
    b = r.isKpChannel,
    f = (r.isPasswordFree, T && T.passengers || []),
    P = Number(d.price) || 0;
  if (!f.length) return null;
  var h = o.isSleeper(d.seatClassName),
    I = h && (0, u.getVal)(d, "seatPrices." + a.BERTH_TYPE.DOWN) || {},
    g = h && Number(d.downPrice) || P,
    v = (Object.values(d.seatPrices || {})[0] || {}).chdSource,
    E = p.includes(v),
    A = !E && b && !h,
    D = E ? t("chdPrice", "priceChild") : g,
    N = (e(m = {}, n.PassTypes.adult, g), e(m, n.PassTypes.children, D), e(m, n.PassTypes.student, t("stuPrice", "priceStu")), e(m, n.PassTypes.cj, t("armyManPrice")), m),
    S = new Map;
  f.forEach((function(e) {
    var r = String(e.buyType || e.pType);
    S.set(r, (S.get(r) || 0) + 1)
  }));
  var _ = 0,
    M = [];
  S.forEach((function(e, r) {
    var t = r == n.PassTypes.adult,
      s = N[r] || P,
      a = c[r] || r,
      u = i.parseMoney(s * e),
      o = {
        label: a,
        amount: (t ? "¥" : "约¥") + s + "x" + e
      };
    l[r] && A && (o.note = l[r]), M.push(o), _ = i.parseMoney(_ + u)
  }));
  var C = f.length,
    x = [],
    L = [],
    O = 0,
    U = 0,
    j = Number(y.salePrice) || 0,
    F = y.productName || "";
  if (j > 0 && F) {
    var w = y.orderForm == s.tEnum.ShelfOrderForms.perPerson ? C : 1;
    U = j * w;
    var k = [];
    if (y.categoryType == s.tEnum.shelfEnum.specialized)((y.extendInfo || {}).subSkuInfos || []).forEach((function(e) {
      k.push({
        label: e.outName,
        count: "" + w + (y.unit || "份")
      })
    }));
    x.push({
      label: F,
      amount: "¥" + j + "x" + w,
      subItems: k
    })
  }
  var q = (0, u.getVal)(y, "extendInfo.ancillarySubsidy") || {},
    R = q.discountType == s.tEnum.AncillarySubsidyDiscountType.Subsidy && q.discountAmount > 0,
    B = q.giftType == s.tEnum.AncillarySubsidyGiftType.Mileage && q.giftAmount > 0;
  if (R || B) {
    var H = (R ? q.discountAmount : q.giftAmount) * (y.orderForm == s.tEnum.ShelfOrderForms.perPerson ? C : 1);
    O += H, L.push({
      label: R ? F + "专属票价立减" : "立减优惠",
      amount: "-¥" + i.parseMoney(H)
    })
  }
  var V = i.parseMoney(Math.max(0, _ + U - O));
  return {
    title: f.some((function(e) {
      return String(e.buyType || e.pType) !== n.PassTypes.adult
    })) || h ? "预估总额" : "总额",
    ticketItems: M,
    packageItems: x,
    discountItems: L,
    totalAmount: V,
    discountTotal: i.parseMoney(O),
    adultTotalDiscountFare: V,
    adultSleepUpTotalDiscountFare: 0,
    showSleeperPriceTip: h
  }
}, exports.mergeUserDiscountItems = function(e, r) {
  if (!e) return null;
  var s = r || {},
    n = s.voucherDiscount,
    u = void 0 === n ? 0 : n,
    o = s.mileageDiscount,
    c = void 0 === o ? 0 : o,
    l = s.vipMileageDiscount,
    p = void 0 === l ? 0 : l,
    m = s.vipLabel,
    d = void 0 === m ? "" : m,
    T = e.discountItems ? e.discountItems.slice() : [],
    y = [];
  if (Number(p) > 0) {
    var b = d && String(d).trim() ? String(d).trim() : a.PRICE_DETAIL_USER_DISCOUNT_LABEL.VIP_DEFAULT;
    y.push({
      label: b,
      amount: "-¥" + i.parseMoney(p)
    })
  }
  if (Number(c) > 0 && y.push({
      label: a.PRICE_DETAIL_USER_DISCOUNT_LABEL.MILEAGE,
      amount: "-¥" + i.parseMoney(c)
    }), Number(u) > 0) {
    var f = a.VOUCHER_LABEL_DISPLAY;
    y.push({
      label: f,
      amount: "-¥" + i.parseMoney(u)
    })
  }
  var P = Number(u) + Number(c) + Number(p),
    h = i.parseMoney(Math.max(0, e.totalAmount - P)),
    I = i.parseMoney(Number(e.discountTotal) + P);
  return t({}, e, {
    discountItems: T.concat(y),
    totalAmount: h,
    discountTotal: I
  })
}, exports.PRICE_DETAIL_INIT = {
  title: "总额",
  ticketItems: [],
  packageItems: [],
  discountItems: [],
  totalAmount: 0,
  discountTotal: 0,
  adultTotalDiscountFare: 0,
  adultSleepUpTotalDiscountFare: 0,
  showSleeperPriceTip: !1
}, exports.getAdultUnitTicketPriceForDiscountCheck = function(e) {
  var r = e.seatInfo,
    t = e.passengerData;
  if (!(t && t.passengers || []).length) return 0;
  var s = Number(r.price) || 0;
  return o.isSleeper(r.seatClassName) && Number(r.downPrice) || s
};