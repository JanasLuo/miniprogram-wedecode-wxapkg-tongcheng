require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(i, s) {
        try {
          var a = t[i](s),
            o = a.value
        } catch (e) {
          return void n(e)
        }
        return a.done ? void e(o) : Promise.resolve(o).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var r = t(require("../../../../utils/navigation")),
  i = t(require("../../../../utils/config")),
  s = t(require("../../../../utils/page")),
  a = t(require("../../../../../../util/userInfo")),
  o = require("../../../../utils/util"),
  u = t(o),
  d = t(require("../../../../utils/api")),
  c = t(require("../../../../utils/track"));
wx.tn.regeneratorRuntime;
module.exports = {
  initFn: function(t) {
    var u = this,
      d = t.sid,
      h = t.sceneryId,
      l = t.policyid,
      f = t.policyId,
      p = t.selectdate,
      m = t.selectDate,
      g = t.showid,
      I = t.showname,
      w = t.productid,
      y = t.productId,
      v = t.shelfId,
      b = t.extraMap,
      B = t.shelfReCommendInfo,
      k = t.refid,
      x = t.refId,
      A = t.wxrefid,
      C = t.traceToken,
      S = t.from,
      R = t.hotelCrossAbResult;
    this.options = t, this.traceToken = C, this.from = S, this.sceneryId = d || h || "", this.productId = v || w || y || "", this.shelfId = v || "", this.showname = I ? decodeURIComponent(I) : "", this.refId = k || x || A || getApp().globalData.wxrefid || i.default.defaultRefid || "";
    try {
      this.extraMap = b ? JSON.parse(decodeURIComponent(b)) : {}
    } catch (e) {}
    this.queryMultipleAttributes = this.extraMap.multipleAttributes;
    try {
      this.showDramaList = t.showDramaList ? JSON.parse(decodeURIComponent(t.showDramaList)) : []
    } catch (e) {}
    this.policyId = this.extraMap.policyId || l || f || "", this.fromWebWhere = Number(t.fromWebWhere || 0), this.orgpagename = t.orgpagename || s.default.getlastPageUrlWithArgs() || "", this.from = t.from || "", this.traceToken = t.traceToken || "", this.saleResourceId = t.saleResourceId || "", this.saleJobCode = t.saleJobCode || "", this.ch = t.ch || "", this.of = t.of || "", this.if = t.if || "", this.needbk35 = t.needbk35 || "", this.needbooknote = t.needbooknote, this.navigationBarName = t.navigationBarName || "", this.navigationBarId = t.navigationBarId || "";
    var D = t.sceneryName ? decodeURIComponent(t.sceneryName) : "",
      T = t.titleName ? decodeURIComponent(t.titleName) : "";
    this.statusBarHeight = wx.getStorageSync("wl_statusBarHeight"), this.navBarHeight = wx.getStorageSync("wl_navBarHeight"), this.windowHeight = wx.getStorageSync("wl_windowHeight"), this.setData({
      sceneryName: D,
      titleName: T,
      selectDate: p || m || "",
      isSession: this.handleIsSession(),
      firstPage: 1 == getCurrentPages().length,
      sessionInfo: this.handleSessionInfo(p || m || ""),
      recommendTicketCount: B,
      skeletonList: B > 0 ? [1, 2] : [1],
      statusBarHeight: this.statusBarHeight,
      navBarHeight: this.navBarHeight,
      windowHeight: this.windowHeight,
      showid: g,
      hotelCrossAbResult: R,
      fromAgent: (0, o.isAgent)()
    }), a.default.getUnionid(function() {
      var t = n(e().mark((function t(n, r, i, s) {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              u.openId = r, u.unionId = n, u.sectoken = s, u.setData({
                unionId: n,
                openId: r
              }), c.default.page.call(u, {
                orgpagename: u.orgpagename,
                resourceid: u.sceneryId || "",
                unionId: n,
                innerRefid: u.refId,
                immediately: !0
              }), u.getAllAbTestFn(), u.initPageFetch(), u.getOrderCashBackAmount(), u.subscribeUnpricedRecord();
            case 9:
            case "end":
              return e.stop()
          }
        }), t, u)
      })));
      return function(e, n, r, i) {
        return t.apply(this, arguments)
      }
    }(), (function() {
      wx.hideLoading(), u.showCustomModal({
        title: "提示",
        content: "您还没有授权登陆，获取不到您的信息，无法下单",
        confirmText: "知道了",
        showCancel: !1,
        success: function(e) {
          r.default.back({
            fail: function() {
              u.goDetail()
            }
          })
        }
      })
    }))
  },
  handleIsSession: function(e) {
    if (0 === this.queryMultipleAttributes) return !1;
    var t = e || this.data.basicInfo;
    return !!(t && 23239 === t.productMode || 1 === this.queryMultipleAttributes || this.showDramaList.length || !t && this.data.showid || "1" === this.needbk35)
  },
  handleSessionInfo: function(e) {
    if (this.showDramaList.length) return this.showDramaList.map((function(e) {
      var t = e.showBeginTime ? e.showBeginTime.split(" ")[0] : "",
        n = u.default.weekDayFormat(t);
      return {
        name: e.showProductName,
        desc: "" + t + n + "丨" + e.showName
      }
    }));
    var t = e || "";
    if (!t) return [];
    var n = "" + t + u.default.getWeekDay(t);
    if (this.showname)
      if (this.showname.includes("<br")) {
        this.showname.split(" | ").forEach((function(e) {
          var t = "";
          e.includes("<br") ? t = e.split("<br")[0] + "..." : t = e;
          n += "丨" + t
        }))
      } else n += "丨" + this.showname;
    return [{
      name: "",
      desc: n
    }]
  },
  handleTicketType: function() {
    return this.showDramaList.length ? "红楼梦" : this.data.isSession ? "场次票" : this.data.isTermTicket ? "期票" : this.data.resourceHotelIncludes.length ? "酒景套餐" : "日历"
  },
  sendRedPackage: function() {
    var t = this;
    return n(e().mark((function n() {
      var s, a, o, u, c, h;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return s = r.default.getRefid(), a = t.data.basicInfo, o = t.sceneryId, u = t.unionId, c = t.openId, e.next = 5, d.default.sendRedPackageSync({
              params: {
                sceneryId: o,
                platId: i.default.platId,
                unionId: u,
                openId: c,
                refId: s,
                userLocationCityId: a && a.cityId || "",
                fromPage: 4
              }
            });
          case 5:
            (h = e.sent).IsSucess && "200" == h.StateCode && h.Body && 0 === h.Body.ifSendHotelCoupon && 1 === h.Body.couponAnimationType && h.Body.couponList && h.Body.couponList.length && (t.setData({
              sendCouponData: h.Body
            }), t.hasHeaderCoupon = !0), t.headerCouponEnd = !0;
          case 8:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  getAbTestValue: function(t) {
    var r = this;
    return n(e().mark((function n() {
      var i, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return i = {
              expno: t,
              unionID: r.unionId
            }, e.next = 3, d.default.getABTest({
              params: i
            });
          case 3:
            return s = e.sent, e.abrupt("return", s ? s.Body : "Z");
          case 5:
          case "end":
            return e.stop()
        }
      }), n, r)
    })))()
  },
  getAllAbTestFn: function() {
    var t = this;
    return n(e().mark((function n() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  getOrderCashBackAmount: function() {
    var t = this;
    return n(e().mark((function n() {
      var r, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              resourceId: t.sceneryId,
              unionId: t.unionId,
              saleChannel: 220303
            }, e.next = 3, d.default.getOrderCashBackAmount({
              params: r
            });
          case 3:
            i = e.sent, t.ifActivityScenery = i && i.Body && i.Body.ifActivityScenery ? i.Body.ifActivityScenery : 0;
          case 5:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  subscribeUnpricedRecord: function() {
    var t = this;
    return n(e().mark((function n() {
      var r, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              resourceId: t.sceneryId,
              userKey: t.unionId
            }, e.next = 3, d.default.subscribeUnpricedRecord({
              params: r
            });
          case 3:
            (i = e.sent) && i.Body && i.Body.list && i.Body.list.length && (t.subscribeList = i.Body.list);
          case 5:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  }
};