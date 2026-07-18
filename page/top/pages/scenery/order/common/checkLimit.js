var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function n(t, e, n) {
  return e in t ? Object.defineProperty(t, e, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = n, t
}

function o(t) {
  if (Array.isArray(t)) {
    for (var e = 0, n = Array(t.length); e < t.length; e++) n[e] = t[e];
    return n
  }
  return Array.from(t)
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, n) {
      return function o(i, r) {
        try {
          var a = e[i](r),
            c = a.value
        } catch (t) {
          return void n(t)
        }
        return a.done ? void t(c) : Promise.resolve(c).then((function(t) {
          o("next", t)
        }), (function(t) {
          o("throw", t)
        }))
      }("next")
    }))
  }
}
var r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o])
    }
    return t
  },
  a = e(require("../../../../utils/api")),
  c = e(require("../../../../utils/navigation"));
wx.tn.regeneratorRuntime;
module.exports = {
  checkOneBookLimit: function(e, n) {
    var o = this;
    return i(t().mark((function i() {
      var r, c, s, u, f, l;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (r = o.data, c = r.attachMsgSubmitData, s = void 0 === c ? {} : c, (u = r.selectDate) && e) {
              t.next = 3;
              break
            }
            return t.abrupt("return", "");
          case 3:
            if (e && e.orderLimitInfo && 1 == e.orderLimitInfo.buyUserLimit) {
              t.next = 5;
              break
            }
            return t.abrupt("return", "");
          case 5:
            return f = "", t.next = 8, a.default.bookLimitCheck({
              params: {
                resourceList: [{
                  resourceId: e.resourceId,
                  policyId: e.policyId,
                  policyName: e.productName || e.productExtendName,
                  qty: n
                }],
                unionId: o.unionId,
                travelDate: u,
                bookMobile: s.bookMobile || ""
              }
            });
          case 8:
            return (l = t.sent) && 200 == l.StateCode && l.Body && l.Body.length > 0 && l.Body[0] && "" != l.Body[0].checkFailMsg && (f = "" + l.Body[0].checkFailMsg, o.showToast(f)), t.abrupt("return", f);
          case 11:
          case "end":
            return t.stop()
        }
      }), i, o)
    })))()
  },
  checkAllBookLimit: function() {
    var e = this;
    return i(t().mark((function n() {
      var i, c, s, u, f, l, d, m, p, k, h, I, y, b;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (i = function(t, e) {
                return {
                  resourceId: e.resourceId,
                  policyId: e.policyId,
                  policyName: e.productName,
                  bookType: t,
                  qty: e.inputNum
                }
              }, c = e.data, s = c.basicInfo, u = c.selectDate, f = c.packageInfos, l = c.attachMsgSubmitData, d = void 0 === l ? {} : l, m = s && s.orderLimitInfo && 1 === s.orderLimitInfo.buyUserLimit, p = m && s ? i(1, s) : null, k = f.filter((function(t) {
                var e = t.inputNum > 0,
                  n = t.frontDeskPolicyInfo && t.frontDeskPolicyInfo.orderLimitInfo && 1 === t.frontDeskPolicyInfo.orderLimitInfo.buyUserLimit;
                return e && n
              })).map((function(t) {
                return i(2, r({}, t.frontDeskPolicyInfo, {
                  inputNum: t.inputNum
                }))
              })), 0 !== (h = [].concat(o(p ? [p] : []), o(k))).length) {
              t.next = 8;
              break
            }
            return t.abrupt("return", "");
          case 8:
            return I = "", t.next = 11, a.default.bookLimitCheck({
              params: {
                travelDate: u,
                bookMobile: d.bookMobile || "",
                resourceList: h,
                unionId: e.unionId
              }
            });
          case 11:
            return (y = t.sent) && 200 == y.StateCode && y.Body && y.Body.length > 0 && ((b = y.Body.find((function(t) {
              return t.checkFailType && "" !== t.checkFailMsg
            }))) && (I = b.checkFailMsg, e.showToast(I))), t.abrupt("return", I);
          case 14:
          case "end":
            return t.stop()
        }
      }), n, e)
    })))()
  },
  checkMainTimeLimit: function() {
    var t = this.data,
      e = t.selectDate,
      o = t.isSession,
      i = t.priceCalendarList,
      r = "";
    if (this.mainCountdown && this.mainCountdown.needTimeStart && 0 === this.mainCountdown.timeMinutes) {
      if (o) this.extraMap && (this.extraMap.selectSceneInfos = [], this.extraMap.selectConsumerId = 0, this.extraMap.selectDate = ""), this.setData({
        "basicInfo.btnText": "已过购买时间",
        scrollId: "schedule_picker",
        selectDate: "",
        showPrice: !1,
        sessionInfo: this.handleSessionInfo()
      });
      else {
        var a, c = i.findIndex((function(t) {
          return t.day === e
        }));
        this.setData((n(a = {}, "priceCalendarList[" + c + "].saleStatus", 0), n(a, "priceCalendarList[" + c + "].saleStatusDesc", "不可订"), n(a, "basicInfo.btnText", "已过购买时间"), n(a, "selectDate", ""), n(a, "showPrice", !1), a))
      }
      r = "当前日期已过购买时间,请选择其他日期"
    }
    return r
  },
  checkPackageTimeLimit: function() {
    var t = this,
      e = this.data,
      o = e.basicInfo,
      i = e.packageInfos,
      r = i.some((function(t) {
        return t.inputNum > 0 && !(t.frontDeskPolicyInfo && t.frontDeskPolicyInfo.needTimeStart && 0 === t.frontDeskPolicyInfo.timeMinutes)
      })),
      a = i.map((function(e, o) {
        if (e.inputNum <= 0) return null;
        var i, r = e.frontDeskPolicyInfo || {},
          a = r.policyId,
          c = r.productName,
          s = t.shopCountdown[o] || {},
          u = s.needTimeStart,
          f = s.timeMinutes;
        return u && 0 === f ? (t.setData((n(i = {}, "packageInfos[" + o + "].inputNum", 0), n(i, "packageInfos[" + o + "].btnText", "已过购买时间"), i)), t.handlePeopleCount(o + 1, a, 0), {
          policyId: a,
          productName: c
        }) : null
      })).filter(Boolean);
    return a.length > 0 ? {
      title: a.length > 1 ? "部分商品已过购买时间" : a[0].productName + "已过购买时间",
      subTitle: o.productName || "",
      isMore: r ? "等" : ""
    } : null
  },
  checkAllStockLimit: function() {
    var e = this;
    return i(t().mark((function n() {
      var i, c, s, u, f, l, d, m, p, k, h, I, y, b, N;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (i = e.data, c = i.selectDate, s = i.basicInfo, u = i.packageInfos, f = void 0 === u ? [] : u, l = i.productId, d = i.showid, m = f.some((function(t) {
                return t.inputNum > 0 && t.frontDeskPolicyInfo && 1 !== t.frontDeskPolicyInfo.needCheckRealTimeStock
              })), p = function(t, n) {
                return {
                  resourceId: n.resourceId,
                  policyId: n.policyId,
                  productName: n.productName,
                  tickets: n.inputNum,
                  ifMainPolicy: t,
                  shelfId: 1 === t ? l : n.showProductId || n.productId,
                  sessionId: 1 === t ? s.orderOutShowId || d : n.outSceneShowId,
                  travelDate: c,
                  attributeName: 1 === t ? e.showname : ""
                }
              }, k = s && 1 === s.needCheckRealTimeStock, h = k && s ? p(1, s) : null, I = f.filter((function(t) {
                var e = t.inputNum > 0,
                  n = t.frontDeskPolicyInfo && 1 === t.frontDeskPolicyInfo.needCheckRealTimeStock;
                return e && n
              })).map((function(t) {
                return p(2, r({}, t.frontDeskPolicyInfo, {
                  inputNum: t.inputNum,
                  showProductId: t.showProductId,
                  productId: t.productId,
                  outSceneShowId: t.outSceneShowId
                }))
              })), 0 !== (y = [].concat(o(h ? [h] : []), o(I))).length) {
              t.next = 9;
              break
            }
            return t.abrupt("return", "");
          case 9:
            return b = {
              policyList: y,
              mainProductName: s.productName,
              hasOtherNoCheckPolicy: m,
              unionid: e.unionId
            }, t.next = 12, a.default.policyStockCheck({
              params: b
            });
          case 12:
            if (!(N = t.sent) || 200 !== N.StateCode || !N.Body || N.Body.stockCheckSuccess) {
              t.next = 17;
              break
            }
            return t.abrupt("return", N.Body);
          case 17:
            return t.abrupt("return", "");
          case 18:
          case "end":
            return t.stop()
        }
      }), n, e)
    })))()
  },
  mainStockLimit: function(t) {
    var e = this,
      o = this.data,
      i = o.basicInfo,
      r = o.selectDate,
      a = o.isSession,
      s = o.priceCalendarList,
      u = o.isTermTicket,
      f = t.mainPolicy,
      l = 0 === f.stockNum || f.stockNum < i.minNum,
      d = l ? "当前日期库存不足" : "当前选择日期仅剩" + f.stockNum + "份";
    if (this.setData({
        "basicInfo.leftStock": f.stockNum,
        "basicInfo.maxTicket": f.stockNum,
        "basicInfo.maxNum": f.stockNum,
        "basicInfo.inputNum": f.stockNum,
        "basicInfo.btnText": l ? "已售罄" : ""
      }), u) {
      if (l) return this.showCustomModal({
        title: "提示",
        content: "产品库存不足，无法购买",
        confirmText: "知道了",
        showCancel: !1,
        success: function(t) {
          c.default.back({
            fail: function() {
              e.goDetail()
            }
          })
        }
      }), ""
    } else if (a) l && this.getProductReplacePopInfos();
    else if (l) {
      var m, p = s.findIndex((function(t) {
        return t.day === r
      }));
      this.setData((n(m = {}, "priceCalendarList[" + p + "].saleStatus", !0), n(m, "priceCalendarList[" + p + "].saleStatusDesc", "已售罄"), n(m, "selectDate", ""), n(m, "showPrice", !1), m))
    }
    return d
  },
  clearSchedulePicker: function() {
    this.extraMap && (this.extraMap.selectSceneInfos = [], this.extraMap.selectConsumerId = 0, this.extraMap.selectDate = ""), this.setData({
      scrollId: "schedule_picker",
      selectDate: "",
      showPrice: !1,
      sessionInfo: this.handleSessionInfo()
    })
  },
  packageStockLimit: function(t) {
    var e = this,
      o = t.mainPolicy,
      i = t.shoppingCartPolicys,
      r = void 0 === i ? [] : i,
      a = t.canBookPolicyList,
      c = void 0 === a ? [] : a,
      s = this.data,
      u = s.basicInfo,
      f = s.packageInfos,
      l = void 0 === f ? [] : f;
    r.length && l.length && r.forEach((function(t) {
      var o, i = l.findIndex((function(e) {
        return e.ticketId === t.policyId + ""
      }));
      i > -1 && l[i] && l[i].frontDeskPolicyInfo && (e.setData((n(o = {}, "packageInfos[" + i + "].frontDeskPolicyInfo.leftStock", t.stockNum), n(o, "packageInfos[" + i + "].maxNum", t.stockNum), n(o, "packageInfos[" + i + "].inputNum", t.stockNum), n(o, "packageInfos[" + i + "].btnText", 0 === t.stockNum || t.stockNum < l[i].minNum ? "已售罄" : ""), o)), e.handlePeopleCount(i + 1, l[i].frontDeskPolicyInfo.policyId, 0))
    })), o.stockNum < u.leftStock && this.setData({
      "basicInfo.leftStock": o.stockNum,
      "basicInfo.maxTicket": o.stockNum,
      "basicInfo.maxNum": o.stockNum
    }), c.length && l.length && c.forEach((function(t) {
      var o, i = l.findIndex((function(e) {
        return e.ticketId === t.policyId + ""
      }));
      i > -1 && l[i] && t.stockNum < l[i].frontDeskPolicyInfo.leftStock && e.setData((n(o = {}, "packageInfos[" + i + "].frontDeskPolicyInfo.maxTicket", t.stockNum), n(o, "packageInfos[" + i + "].frontDeskPolicyInfo.leftStock", t.stockNum), n(o, "packageInfos[" + i + "].maxNum", t.stockNum), o))
    }))
  },
  checkTouristsLimit: function() {
    var t = this.data.policyTouristsList,
      e = "";
    return (void 0 === t ? [] : t).some((function(t) {
      return t.customersList && t.customersList.some((function(t) {
        return t.peopleList && t.peopleList.some((function(t) {
          return !(!t.limitContent && !t.phoneRepeatContent) && (e = t.limitContent || t.phoneRepeatContent || "", !0)
        }))
      }))
    })) ? e : ""
  }
};