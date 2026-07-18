var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = t(require("../../behavior/index")),
  o = t(require("../../util/memberInfo.js")),
  s = require("../../util/util.js"),
  i = require("../../../commonLibs/utils/utils"),
  c = (require("../../../../../../util/userInfo.js"), ["gotoappredpacket", "gotoapphistoryorder"]);
Component({
  behaviors: [n.default],
  properties: {
    isSingle: Number,
    refPlat: String,
    refby: String,
    caller: String,
    status: String,
    statusName: String,
    tabStatus: {
      type: String,
      observer: "__tabChange"
    },
    productName: String,
    ordVer: String,
    fromPage: String,
    productId: {
      type: null,
      observer: function(t, e) {
        0 != t && "projects" === this.data.caller && this.init()
      }
    },
    pageSetting: {
      type: Object,
      value: {
        count: 3,
        time: 6e4,
        normalMonths: 12,
        normalBeginDate: 0,
        inForce: !1
      },
      observer: function(t, e) {}
    },
    headerBanner: {
      type: Object,
      observer: function(t, e) {
        t && this.appendTrack2("^".concat(t.bannerCode || "", "^曝光^").concat(t.tag || "", "^"), this.data.caller, "minapp_my_orders920", "my_orders", "order_top_banner")
      }
    },
    hidBackBtn: Boolean,
    extendParam: Object,
    isNewAB: Boolean,
    noticeShow: Boolean,
    historyUrl: {
      type: String,
      value: "https://wx.17u.cn/ordercenterfront/#/history"
    }
  },
  data: {
    noThreeMonthOrder: !1,
    resErr: !1,
    empty: !1,
    loading: !0,
    tsDayNow: null,
    allDone: !1,
    initialize: !1,
    currentTime: null,
    currentCard: null,
    refreshOpt: !1,
    requesteNo: [],
    axis: [],
    getMonthsDes: "leq",
    indent: {
      list: [],
      count: 10,
      pagei: 1,
      end: !0,
      lastPCount: 0
    },
    askOpt: !1,
    mineIndent: {
      visited: !1
    },
    sortType: 0,
    isVtoappicon: 0,
    toappicon: {
      t: "",
      state: 1
    },
    isPullDowning: !1,
    toHongBao: "/page/home/miniTransit/miniTransit?ActivityId=tc600f893110544b5661",
    filterParams: {},
    appSwitch: {
      aiChatRobotSwitch: !0,
      diySwitch: !0,
      thirdOrderSwitch: !0
    }
  },
  methods: {
    checkEmpty: function() {
      return !((this.data.indent.list || []).length > 0)
    },
    goHome: function() {
      this.openUrl("/page/home/index/index", !0), this.appendTrack("^无订单^首页^", this.data.caller)
    },
    goBack: function() {
      wx.navigateBack({
        delta: 1
      }), this.appendTrack("^返回上一页^")
    },
    goHere: function(t) {
      var e = t.target.dataset.position,
        a = "/page/home/ordernew/indents/projects/projects?isSingle=0&productId=1001&productName=".concat(encodeURIComponent(encodeURIComponent("其他")));
      this.openUrl(a);
      var r = "center" == e ? "^空态页提示操作符^" : "^底部提示操作^".concat(this.data.statusName, "^");
      this.appendTrack(r, this.data.caller)
    },
    __tabChange: function(t, e) {
      t != this.data.status || this.data.mineIndent.visited || (this.init(), this.data.mineIndent.visited = !0, this.appendTrack("^列表曝光^".concat(this.data.statusName))), this.setData({
        currentTime: Date.now(),
        currentCard: "-1"
      })
    },
    fullOrderParams: function() {
      var t = o.default.getMemberid(),
        e = o.default.getElCardNo(),
        a = {
          count: this.data.indent.count,
          productId: this.data.productId,
          orderFilter: this.data.status,
          isSingle: this.data.isSingle,
          refPlat: this.data.refPlat,
          orderSort: this.data.sortType,
          mid: t,
          ecd: e,
          ordVer: this.data.ordVer
        };
      return a.extendParam = this.data.extendParam || {}, a.extendParam.showThridOrder = this.data.appSwitch.thirdOrderSwitch, a
    },
    onReachBottom: function() {
      var t = this;
      return r(a().mark((function e() {
        var r, n, o, s, i, c;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!0 === t.data.allDone && t.appendBottomTrack(t), t.data.indent.end || t.data.askOpt) {
                e.next = 32;
                break
              }
              return t.data.askOpt = !0, e.prev = 2, r = t.fullOrderParams(), r = Object.assign(r, {
                pagei: t.data.indent.pagei
              }), r = Object.assign(r, {
                normalMonths: 12,
                normalBeginDate: t.data.pageSetting.normalBeginDate,
                getMonthsDes: t.data.getMonthsDes
              }), "search" === t.data.caller && (n = t.data.filterParams, r.queryString = t.data.searchValue, r.productIds = n.projects, r.normalBeginDate = n.startDate, r.normalEndDate = n.endDate), e.next = 7, t.__ajax("getOrderList", r, "POST", t.data.caller);
            case 7:
              if ((o = e.sent) && o.data) {
                e.next = 10;
                break
              }
              throw new Error("接口返回结果异常");
            case 10:
              if ((s = t.parseResData(o)).isSucess) {
                e.next = 13;
                break
              }
              throw new Error("接口返回结果异常");
            case 13:
              if (i = s.body || [], t.data.indent.lastPCount = i.length, c = ++t.data.indent.pagei, e.t0 = t.isAllOrder() || "search" === t.data.caller, !e.t0) {
                e.next = 22;
                break
              }
              return t.data.tsDayNow = s.TsDayNow, e.next = 21, t.classifyDate(i);
            case 21:
              i = e.sent;
            case 22:
              t.setData({
                "indent.list": t.data.indent.list.concat(i)
              }), t.data.indent.pagei = c, t.data.indent.end = i.length < t.data.indent.count, t.data.indent.end && t.appendEndTrack(t, c - 1, !1, t.data.indent.lastPCount), e.next = 31;
              break;
            case 28:
              e.prev = 28, e.t1 = e.catch(2), t.data.indent.end = !0, t.appendEndTrack(t, t.data.indent.pagei, !0, 0), t.logError(t, e.t1, "onReachBottom");
            case 31:
              t.data.askOpt = !1, t.setData({
                allDone: t.data.indent.end
              }, (function() {})), t.appendTrack("^滚动加载^".concat(t.data.indent.pagei, "^"), t.data.caller);
            case 32:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [2, 28]
        ])
      })))()
    },
    onPullDownRefresh: function(t) {
      if (void 0 === t || 1 !== t) {
        var e = "pulldown";
        3 === t && (this.setData({
          loading: !0
        }), this.data.requesteNo.length = 0, e = "rebackFresh"), this.doReloadRefresh(e), this.setData({
          isPullDowning: !0
        }), this.toAppHbFlash(!0)
      }
    },
    onSortRefresh: function(t) {
      this.setData({
        resErr: !1,
        sortType: t
      }), wx.pageScrollTo({
        scrollTop: 0,
        duration: 0
      }), this.data.requesteNo.length = 0, this.doReloadRefresh("sort")
    },
    onSearch: function(t, e) {
      var n = this;
      return r(a().mark((function r() {
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, n.fetchAppSwitch();
            case 2:
              n.setData({
                resErr: !1,
                searchValue: t,
                filterParams: e
              }), n.data.requesteNo.length = 0, n.doReloadRefresh("search");
            case 5:
            case "end":
              return a.stop()
          }
        }), r)
      })))()
    },
    doReloadRefresh: function(t) {
      var e = this;
      return r(a().mark((function r() {
        var n, o, i, c, d, l, p, u;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (!e.data.refreshOpt) {
                a.next = 2;
                break
              }
              return a.abrupt("return", void wx.stopPullDownRefresh());
            case 2:
              if (n = Date.now(), e.data.requesteNo.length != e.data.pageSetting.count) {
                a.next = 9;
                break
              }
              if (!(n - e.data.requesteNo[0] < e.data.pageSetting.time)) {
                a.next = 6;
                break
              }
              return a.abrupt("return", (wx.stopPullDownRefresh(), setTimeout((function() {
                wx.showToast({
                  title: "请求太频繁了，请稍后再试~",
                  icon: "none",
                  duration: 1e3
                })
              }), 800), void e.setData({
                loading: !1
              })));
            case 6:
              e.data.requesteNo.shift(), e.data.requesteNo.push(n), a.next = 10;
              break;
            case 9:
              e.data.requesteNo.push(n);
            case 10:
              return o = "更新失败，请稍后再试~", e.setData({
                "indent.list": [],
                empty: !0,
                loading: !0,
                refreshOpt: !0
              }), a.prev = 12, i = e.fullOrderParams(), i = Object.assign(i, {
                pagei: 1
              }), i = Object.assign(i, {
                normalMonths: 12,
                normalBeginDate: e.data.pageSetting.normalBeginDate,
                getMonthsDes: "leq"
              }), "search" === t && (c = e.data.filterParams, i.queryString = e.data.searchValue, i.productIds = c.projects, i.normalBeginDate = c.startDate, i.normalEndDate = c.endDate), a.next = 17, e.__ajax("getOrderList", i, "POST", e.data.caller);
            case 17:
              if ((d = a.sent) && d.data) {
                a.next = 20;
                break
              }
              throw new Error("接口返回结果异常");
            case 20:
              if ((l = e.parseResData(d)).isSucess) {
                a.next = 23;
                break
              }
              throw new Error("接口返回结果异常");
            case 23:
              if (e.data.axis = [], o = "更新成功", p = l.body || [], u = 2, a.t0 = e.isAllOrder() || "search" === e.data.caller, !a.t0) {
                a.next = 31;
                break
              }
              return e.data.tsDayNow = l.TsDayNow, a.next = 30, e.classifyDate(p);
            case 30:
              p = a.sent;
            case 31:
              p.length > 0 ? (e.setData({
                "indent.list": p,
                resErr: !1
              }), e.setViewSort(!0)) : (e.setData({
                empty: !0,
                resErr: !1
              }), e.setViewSort(!1)), e.data.indent.pagei = u, e.data.indent.end = p.length < e.data.indent.count, e.triggerEvent("listenFilterBox", e.data.indent.list.length), "search" === t && void 0 !== l.totalCount && (0, s.searchTrack)("^搜索结果^".concat(e.data.fromPage, "^").concat(l.totalCount, "^").concat(e.data.searchValue, "^")), a.next = 41;
              break;
            case 38:
              a.prev = 38, a.t1 = a.catch(12), e.setData({
                resErr: !0
              }), e.logError(e, a.t1, "doReloadRefresh");
            case 41:
              e.setData({
                getMonthsDes: "leq",
                allDone: e.data.indent.end,
                currentTime: Date.now(),
                currentCard: "-1",
                empty: e.checkEmpty(),
                loading: !1,
                refreshOpt: !1
              }), wx.stopPullDownRefresh(), "pulldown" == t && (setTimeout((function() {
                wx.showToast({
                  title: o,
                  icon: "none",
                  duration: 1500
                })
              }), 800), e.appendTrack("^下拉刷新^", e.data.caller)), e.setData({
                isPullDowning: !1
              });
            case 42:
            case "end":
              return a.stop()
          }
        }), r, null, [
          [12, 38]
        ])
      })))()
    },
    init: function() {
      var t = this;
      return r(a().mark((function e() {
        var r, n, o, s, i;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, t.fetchAppSwitch();
            case 2:
              return e.prev = 2, r = t.fullOrderParams(), r = Object.assign(r, {
                pagei: 1
              }), r = Object.assign(r, {
                normalMonths: t.data.pageSetting.normalMonths,
                normalBeginDate: t.data.pageSetting.normalBeginDate,
                getMonthsDes: "leq"
              }), e.next = 7, t.__ajax("getOrderList", r, "POST", t.data.caller);
            case 7:
              if ((n = e.sent) && n.data) {
                e.next = 10;
                break
              }
              throw new Error("接口返回结果异常!res");
            case 10:
              if ((o = t.parseResData(n)).isSucess) {
                e.next = 13;
                break
              }
              throw new Error("接口返回结果异常!IsSucess");
            case 13:
              if (s = o.body || [], i = 2, t.data.indent.lastPCount = s.length, e.t0 = t.isAllOrder() || "search" === t.data.caller, !e.t0) {
                e.next = 21;
                break
              }
              return t.data.tsDayNow = o.TsDayNow, e.next = 20, t.classifyDate(s);
            case 20:
              s = e.sent;
            case 21:
              s.length > 0 ? (t.setData({
                "indent.list": s
              }, (function() {
                t.setData({
                  loading: !1
                })
              })), t.setViewSort(!0)) : (t.setData({
                loading: !1,
                empty: !0
              }), t.setViewSort(!1)), t.data.indent.pagei = i, t.data.indent.end = s.length < t.data.indent.count, t.appendInitTrack(t, s.length, t.data.indent.end), e.next = 30;
              break;
            case 27:
              e.prev = 27, e.t1 = e.catch(2), t.setData({
                resErr: !0,
                loading: !1
              }), t.appendInitTrack(t, -1, !1, !0), t.logError(t, e.t1, "init");
            case 30:
              t.setData({
                allDone: t.data.indent.end
              });
            case 31:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [2, 27]
        ])
      })))()
    },
    logError: function(t, e, a) {
      try {
        var r = "".concat(a, "[异常][").concat(t.getErrMsg(e), "]");
        t.appendTrack2(r, this.data.caller, "orderlist_".concat(a), "my_orders", "logError")
      } catch (t) {}
    },
    getErrMsg: function(t) {
      var e = "";
      return t && ("string" == typeof t ? e = t : (t.errMsg || t.message) && (e = t.errMsg || t.message)), e
    },
    cardHandle: function(t) {
      var e = t.detail;
      switch (t.detail.type) {
        case "delete":
          this.removeCard(e);
          break;
        case "cancel":
          e && 2 === e.actionType && e.cardId ? this.refreshCard(e.cardId) : this.pageRefresh();
          break;
        case "allTap":
          this.setData({
            currentCard: t.detail.position
          })
      }
    },
    pageRefresh: function() {
      wx.pageScrollTo({
        scrollTop: 0,
        duration: 0
      }), "search" === this.data.caller && this.data.searchValue ? this.onSearch(this.data.searchValue) : wx.stopPullDownRefresh({
        complete: function(t) {
          wx.startPullDownRefresh()
        }
      })
    },
    removeCard: function(t) {
      for (var e = t.serialNo, a = t.orderId, r = t.productId, n = e || a, o = this.shallowClone(this.data.indent.list), s = 0; s < o.length; s++) {
        var i = o[s];
        if (r == i.ProductId && (i.SerialNo === n || i.OrderId === n)) {
          (this.isAllOrder() || "search" === this.data.caller) && (s == o.length - 1 && o[s - 1] && "axis" == o[s - 1].CardType || o[s - 1] && "axis" == o[s - 1].CardType && o[s + 1] && "axis" == o[s + 1].CardType) ? o.splice(s - 1, 2): o.splice(s, 1);
          try {
            this.setData({
              "indent.list": o
            })
          } catch (t) {
            console.dir(t)
          }
        }
      }
      this.setData({
        empty: this.checkEmpty()
      })
    },
    classifyDate: function(t) {
      var e = this;
      return r(a().mark((function r() {
        var n, o, s, i, c, d, l;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (n = e.shallowClone(t), o = 0 == e.data.sortType, s = o ? "预订日期" : "出行日期", (i = wx.getStorageSync("ordercenter-lottery")) && !(i.expirationTimestamp < (new Date).getTime())) {
                r.next = 12;
                break
              }
              return r.prev = 2, r.next = 5, e.__ajax("getLotteryList", {}, "POST", e.data.caller);
            case 5:
              c = r.sent, i = c && c.data && c.data.Body ? c.data.Body : null, wx.setStorageSync("ordercenter-lottery", i), r.next = 12;
              break;
            case 9:
              r.prev = 9, r.t0 = r.catch(2), console.warn(r.t0), e.logError(e, r.t0, "setLotteryList");
            case 12:
              d = a().mark((function t() {
                var r, c, d, p, u, h;
                return a().wrap((function(t) {
                  for (;;) switch (t.prev = t.next) {
                    case 0:
                      if (r = n[l], c = "", d = "", /^http:\/\//i.test(r.Icon) ? r.Icon = r.Icon.replace("http://", "https://") : /^\/\//i.test(r.Icon) && (r.Icon = r.Icon.replace("//", "https://")), !o) {
                        t.next = 11;
                        break
                      }
                      if ("2" != e.data.status || !r.OrderTravelTime) {
                        t.next = 6;
                        break
                      }
                      c = e.dataFormat(r.OrderTravelTime.replace(/\-/gim, "/"), e.data.tsDayNow, o), d = "出行日期：".concat(c), t.next = 9;
                      break;
                    case 6:
                      if ("2" != e.data.status && r.CreateDate) {
                        t.next = 8;
                        break
                      }
                      return t.abrupt("return", 1);
                    case 8:
                      c = e.dataFormat(r.CreateDate.replace(/\-/gim, "/"), e.data.tsDayNow, o), d = "预订日期：".concat(c);
                    case 9:
                      t.next = 12;
                      break;
                    case 11:
                      r.OrderTravelTime && (c = e.dataFormat(r.OrderTravelTime.replace(/\-/gim, "/"), e.data.tsDayNow, o), d = "".concat(s, "：").concat(c));
                    case 12:
                      if (!c) {
                        t.next = 32;
                        break
                      }
                      if (-1 === e.data.axis.indexOf(d) && (e.data.axis.push(d), n.splice(l, 1, {
                          CardType: "axis",
                          Time: d
                        }, r)), t.prev = 14, !i || !i.lotteryInfo) {
                        t.next = 27;
                        break
                      }
                      if (!((p = i.lotteryInfo.findIndex((function(t) {
                          return t.serialId == r.SerialNo || t.serialId == r.OrderId
                        }))) > -1 && (i.lotteryInfo[p].titleTip && (r.titleTip = i.lotteryInfo[p].titleTip, e.appendTrack("^打款浮标^曝光^".concat(r.ProductName, "^").concat(r.SerialNo, "^"), e.data.caller)), i.lotteryInfo[p].btnTip && r.Buttons && r.Buttons.length))) {
                        t.next = 27;
                        break
                      }
                      u = 0;
                    case 19:
                      if (!(u < r.Buttons.length)) {
                        t.next = 27;
                        break
                      }
                      if (h = r.Buttons[u], !(i.lotteryInfo[p].btnTip.btnType.indexOf(h.Info.Type) > -1)) {
                        t.next = 24;
                        break
                      }
                      return h.Info.btnTip = i.lotteryInfo[p].btnTip, e.appendTrack("^订单复购浮标^曝光^".concat(r.ProductName, "^").concat(r.SerialNo, "^"), e.data.caller), t.abrupt("break", 27);
                    case 24:
                      u++, t.next = 19;
                      break;
                    case 27:
                      t.next = 32;
                      break;
                    case 29:
                      t.prev = 29, t.t0 = t.catch(14), console.dir(t.t0), e.logError(e, t.t0, "getLotteryList");
                    case 32:
                    case "end":
                      return t.stop()
                  }
                }), t, null, [
                  [14, 29]
                ])
              })), l = 0;
            case 14:
              if (!(l < n.length)) {
                r.next = 21;
                break
              }
              return r.delegateYield(d(), "t1", 16);
            case 16:
              if (!r.t1) {
                r.next = 18;
                break
              }
              return r.abrupt("continue", 18);
            case 18:
              l++, r.next = 14;
              break;
            case 21:
              return r.abrupt("return", n);
            case 22:
            case "end":
              return r.stop()
          }
        }), r, null, [
          [2, 9]
        ])
      })))()
    },
    tapTime: function() {
      this.setData({
        currentTime: Date.now(),
        currentCard: "-1"
      })
    },
    goConsult: function() {
      this.openUrl("https://wx.17u.cn/kefu/#/other?plat=wxordercenter"), this.appendTrack("^订单问题咨询^", this.data.caller)
    },
    gohistory: function() {
      this.openHistory(this.data.historyUrl);
      var t = "",
        e = this;
      t = e.isAllOrder() ? "^查看历史订单^".concat("mineIndent" === e.data.caller ? 1 : 0, "^") : "^查看历史订单^".concat(e.data.productName, "^项目ID{").concat(e.data.productId, "}^"), e.appendTrack(t, e.data.caller)
    },
    goAllOrder: function() {
      this.triggerEvent("AllOrder");
      var t = "^去查看全部订单^".concat(this.data.statusName, "^");
      this.appendTrack(t, this.data.caller)
    },
    setViewSort: function(t) {
      "0" == this.data.status && this.triggerEvent("viewSort", t)
    },
    isAllOrder: function() {
      return "mineIndent" === this.data.caller || "allIndent" === this.data.caller
    },
    appendInitTrack: function(t, e, a, r) {
      var n = "",
        o = !0 === r ? "[异常]" : "";
      if (t.isAllOrder()) n = "^订单曝光".concat(o, "^").concat("mineIndent" === t.data.caller ? 1 : 0, "^").concat(t.data.statusName, "^");
      else {
        n = "^分类订单加载".concat(o, "^").concat(t.data.productName, "^项目ID{").concat(t.data.productId, "}^");
        var i = (0, s.getLastPage)();
        i && (n = "".concat(n).concat(i, "^")), t.data.refby && (n = "".concat(n).concat(t.data.refby, "^"))
      }
      t.appendTrack(n, t.data.caller), t.appendTrack("".concat(n, "A版本^"), t.data.caller), 0 == e && (n = "", t.isAllOrder() ? n = "^订单为空^我的".concat(t.data.statusName, "^项目ID{0}^") : "projects" == t.data.caller && (n = "^订单为空^".concat(t.data.productName, "^项目ID{").concat(t.data.productId, "}^")), "" != n && t.appendTrack(n, t.data.caller)), e > 0 && a && t.appendEndTrack(t, 1, !1, t.data.indent.lastPCount)
    },
    appendEndTrack: function(t, e, a, r) {
      var n = "",
        o = !0 === a ? "[异常]" : "";
      n = t.isAllOrder() ? "^订单完全加载".concat(o, "^").concat("mineIndent" === t.data.caller ? 1 : 0, "^").concat(t.data.statusName, "^").concat(e, "^").concat(r, "^") : "^分类订单完全加载".concat(o, "^").concat(t.data.productName, "^项目ID{").concat(t.data.productId, "}^").concat(e, "^").concat(r, "^"), t.appendTrack(n, t.data.caller)
    },
    appendBottomTrack: function(t) {
      var e = t.data.indent,
        a = "",
        r = e.pagei > 1 ? e.pagei - 1 : e.pagei;
      a = t.isAllOrder() ? "^订单见底^".concat("mineIndent" === t.data.caller ? 1 : 0, "^").concat(t.data.statusName, "^").concat(r, "^").concat(e.lastPCount, "^") : "^分类订单见底^".concat(t.data.productName, "^项目ID{").concat(t.data.productId, "}^").concat(r, "^").concat(e.lastPCount, "^"), t.appendTrack(a, t.data.caller)
    },
    toAppHbTab: function() {
      var t = this;
      this.openUrl(this.data.toHongBao), this.appendTrack2("^浮标点击^", this.data.caller, "minapp_my_orders920", "my_orders", "w_app_transfer_icon"), this.data.isPullDowning && setTimeout((function() {
        wx.stopPullDownRefresh(), t.setData({
          isPullDowning: !1
        })
      }), 500)
    },
    toAppHbFlash: function(t) {
      var e = this,
        a = this.data,
        r = a.isVtoappicon,
        n = a.toappicon,
        o = n.state,
        s = n.t;
      0 !== r && (1 === o && this.setData({
        "toappicon.state": 2
      }), clearTimeout(s), s = t || this.data.isPullDowning ? setTimeout((function() {
        e.setData({
          "toappicon.state": 1
        })
      }), 3e3) : setTimeout((function() {
        e.setData({
          "toappicon.state": 1
        })
      }), 1e3), this.setData({
        "toappicon.t": s
      }))
    },
    onPageScroll: function() {
      this.toAppHbFlash(!1)
    },
    getUrlConfig: function() {
      var t = this;
      return r(a().mark((function e() {
        var r, n;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, r = {
                mid: o.default.getMemberid(),
                ecd: o.default.getElCardNo(),
                codes: c
              }, e.next = 4, t.__ajax("getConfig", r, "POST", t.data.caller);
            case 4:
              (n = e.sent) && n.data && n.data.Body && n.data.Body.gotoappredpacket && t.setData({
                toHongBao: n.data.Body.gotoappredpacket
              }), e.next = 10;
              break;
            case 8:
              e.prev = 8, e.t0 = e.catch(0);
            case 10:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [0, 8]
        ])
      })))()
    },
    bannerJump: function(t) {
      var e = this,
        a = t.currentTarget.dataset.item;
      a && a.actionUrl && (a.externalAppId ? (0, i.navigateToOtherMP)({
        appid: a.externalAppId,
        path: a.actionUrl,
        embeddedMiniProgram: a.embeddedMiniProgram,
        success: function() {
          e.appendTrack2("^".concat(a.bannerCode || "", "^点击^").concat(a.tag, "^成功^"), e.data.caller, "minapp_my_orders920", "my_orders", "order_top_banner_click")
        },
        fail: function(t) {
          e.appendTrack2("^".concat(a.bannerCode || "", "^点击^").concat(a.tag, "^失败^").concat(t.errMsg, "^"), e.data.caller, "minapp_my_orders920", "my_orders", "order_top_banner_click")
        }
      }) : this.openUrl(a.actionUrl), this.appendTrack2("^".concat(a.bannerCode || "", "^点击^").concat(a.tag, "^"), this.data.caller, "minapp_my_orders920", "my_orders", "order_top_banner_click"))
    },
    refreshCard: function(t) {
      var n = this;
      return r(a().mark((function r() {
        var s, i, c, d, l, p, u, h, g, f, m;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if ("0" === n.data.status) {
                a.next = 2;
                break
              }
              return a.abrupt("return", void n.pageRefresh());
            case 2:
              if (!(i = (s = n).selectComponent("#" + t))) {
                a.next = 35;
                break
              }
              return c = i.getCardInfo(), a.prev = 5, d = o.default.getMemberid(), l = o.default.getElCardNo(), p = n.fullOrderParams(), p = Object.assign(p, {
                pagei: 1,
                normalMonths: 12,
                normalBeginDate: n.data.pageSetting.normalBeginDate,
                getMonthsDes: n.data.getMonthsDes,
                ecd: l,
                mid: d,
                isSingle: 1,
                productId: c.ProductId,
                orderSerialId: c.SerialNo,
                orderId: c.OrderId
              }), a.next = 10, s.__ajax("getorder", p, "POST", s.data.caller);
            case 10:
              if (u = a.sent, console.log("res: ", u), !u || !u.data) {
                a.next = 30;
                break
              }
              if ((h = s.parseResData(u)).isSucess) {
                a.next = 15;
                break
              }
              throw new Error("接口返回结果异常");
            case 15:
              if (1 != (g = h.body || []).length) {
                a.next = 29;
                break
              }
              wx.showLoading({
                title: "正在为您刷新..."
              }), g[0].CardId = t, f = s.data.indent.list, m = 0;
            case 20:
              if (!(m < f.length)) {
                a.next = 27;
                break
              }
              if (!f[m].CardId || f[m].CardId !== t) {
                a.next = 24;
                break
              }
              return s.setData(e({}, "indent.list[" + m + "]", g[0]), (function() {})), setTimeout((function() {
                wx.hideLoading()
              }), 100), a.abrupt("break", 27);
            case 24:
              m++, a.next = 20;
              break;
            case 27:
              a.next = 30;
              break;
            case 29:
              s.pageRefresh();
            case 30:
              a.next = 35;
              break;
            case 32:
              a.prev = 32, a.t0 = a.catch(5), console.warn(a.t0), s.appendTrack("^单卡片刷新^".concat(c.ProductName, "^error^").concat(c.OrderId, "^").concat(c.SerialNo, "^"), s.data.caller), s.pageRefresh();
            case 35:
            case "end":
              return a.stop()
          }
        }), r, null, [
          [5, 32]
        ])
      })))()
    },
    parseResData: function(t) {
      var e, a = (e = "string" == typeof t.data ? JSON.parse(t.data) : t.data).body || [];
      return this.fillCardId(a), e
    },
    fillCardId: function(t) {
      if (t && t.length)
        for (var e = 0; e < t.length; e++) {
          var a = t[e],
            r = a.ProductId,
            n = a.OrderId || "0",
            o = a.SerialNo || "0";
          t[e].CardId = "c_".concat(r, "_").concat(n, "_").concat(o)
        }
    },
    openSharePanel: function(t) {
      this.triggerEvent("openSharePanel", t.detail)
    },
    fetchAppSwitch: function() {
      var t = this;
      return new Promise((function(e, a) {
        wx.tcUtil.privacySettingSwitch({
          callback: function(a) {
            t.setData({
              appSwitch: a
            }), e(a)
          }
        })
      }))
    }
  }
});