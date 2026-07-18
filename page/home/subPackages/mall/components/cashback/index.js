var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../../@babel/runtime/helpers/slicedToArray"),
  r = t(require("./utils/index")),
  i = require("../../../../index/store/index"),
  o = "https://file.40017.cn/xcxpub/pub/2025ddy/";
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    wxrefid: {
      type: String,
      value: ""
    }
  },
  data: {
    showPage: !1,
    ajaxIsOk: !1,
    pageType: 1,
    actState: 0,
    topImg: "",
    ruleUrl: "",
    totalAmount: 0,
    countDownObj: {
      ok: !1,
      num: 0,
      day: 0,
      hour: 0,
      minute: 0,
      second: 0
    },
    orderTrackList: [],
    xIndex: 0,
    xObj: {
      x: 0,
      len: 0
    },
    realOrderNum: 0,
    orderDetailList: [],
    tixianOrder: {},
    hintLyaerTxt: "",
    hintLyaerIsShow: !1,
    orderLayerIsShow: !1,
    confirmLayerIsShow: !1,
    successLayerIsShow: !1,
    cardLayerIsShow: !1,
    endDateTime: 0,
    newOrderCount: 0,
    cardHash: {},
    newCardList: []
  },
  pageLifetimes: {
    show: function() {
      this.hasUpdate && this.refresh()
    }
  },
  attached: function() {
    var t = this;
    this.cdata = {
      timer: null,
      updateTimer: null
    }, r.default.vm.getParent = function() {
      return t
    }, i.commonVm.getUnionid((function() {
      i.commonVm.getConfigData().then((function(e) {
        var a, n = (null == e || null === (a = e.mall) || void 0 === a ? void 0 : a.cashback) || {},
          i = n.taskId || "",
          o = t.data.wxrefid || "",
          s = n.env || "",
          c = "https://wx".concat({
            qa: ".qa",
            stage: ".t"
          } [s] || "", ".17u.cn");
        Object.assign(r.default.vm, {
          taskId: i,
          refid: o,
          env: s,
          envUrl: c
        }), i && t.init()
      }))
    }))
  },
  detached: function() {
    this.cdata.timer && clearTimeout(this.cdata.timer), this.cdata.updateTimer && clearTimeout(this.cdata.updateTimer), r.default.vm.getParent = function() {}
  },
  methods: {
    init: function(t) {
      var e = this,
        a = (t || {}).isRefresh;
      Promise.all([this.getMainDetail(), this.getCouponDetail(), this.getAmount()]).then((function(t) {
        var i = {
            ajaxIsOk: !0
          },
          o = n(t || [], 1)[0];
        o = o || {}, e.data.newCardList.length ? i.cardLayerIsShow = !0 : !a && o.waitRecOrderCount > 0 ? (i.hintLyaerTxt = "你有".concat(o.waitRecOrderCount, "笔订单待报销～"), i.hintLyaerIsShow = !0) : !a && o.newOrderCount > 0 && (i.hintLyaerTxt = "你有".concat(o.newOrderCount, "笔订单加入报销池～"), i.hintLyaerIsShow = !0), e.setData(i);
        var s = e.data,
          c = s.ajaxIsOk && s.cardLayerIsShow && s.newCardList.length ? "是" : "否";
        r.default.ubtEvent("", "显示", "^弹屏^", "^是否弹屏:".concat(c, "^"))
      }))
    },
    getMainDetail: function(t) {
      var n = this;
      return a(e().mark((function t() {
        var a, i, s, c, u, d, h;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n.hasUpdate = !1, t.next = 3, r.default.api.getMainDetail({
                taskId: r.default.vm.taskId
              });
            case 3:
              if (a = t.sent, i = {}, s = (a = a || {}).data, 0 === a.code && s ? (c = s.orderTrackList || [], u = (s.orderDetailList || []).filter((function(t) {
                  return t && (t.flight || t.hotel || t.train)
                })), i.actState = s.actState || 0, i.topImg = {
                  0: s.actingImgUrl || "",
                  1: s.actendImgUrl || "",
                  2: s.actendImgUrl || ""
                } [i.actState] || "", i.pageType = s.isRiskUser ? 4 : s.isAllowVisit ? 2 : 3, s.isRecTask && 2 != i.pageType && (i.pageType = 2), (2 === i.actState || 1 === i.actState && !u.length) && (i.pageType = 6), 2 != i.pageType || 0 !== i.actState || c.length || (i.pageType = 5), 6 == i.pageType && (s.waitRecOrderCount = 0, s.newOrderCount = 0, s.taskCountDown = 0, s.orderDetailList = [], c = [{
                  cashMax: 10,
                  mainType: 0
                }, {
                  cashMax: 10,
                  mainType: 0
                }, {
                  cashMax: 10,
                  mainType: 0
                }], u = []), d = !1, c.forEach((function(t, e) {
                  t.i = e;
                  var a = 0 === t.mainType;
                  a && !d ? (d = !0, t.title = "下单出行后领", i.realOrderNum = e) : t.title = "第".concat(e + 1, "单"), t.money = a || 2 == t.state ? t.cashMax : t.cash;
                  var n = Number(t.money).toString();
                  t.hbNumType = n.indexOf(".") >= 0 ? n.length - 1 : n.length, t.hbImg = a || 2 == t.state ? "".concat(o, "hb_img_1.png?v=1") : "".concat(o, "hb_img_2.png?v=1");
                  var r = {
                    2: 0,
                    1: 1,
                    3: 2
                  } [t.state];
                  t.hbStateImg = a ? "" : "".concat(o, "hb_state2_").concat(r, ".png"), t.iconImg = "".concat(o, a ? "icon_lock.png" : "icon_ok.png"), 6 == i.pageType && (t.money = "?")
                })), i.orderTrackList = c, i.newOrderCount = s.newOrderCount || 0, i.orderDetailList = u, i.ruleUrl = s.userRuleUrl || "", i.xObj = {
                  x: r.default.getXIndex(c),
                  len: c.length
                }, h = Date.now() + 1e3 * (parseInt(s.taskCountDown) || 0), n.setData({
                  endDateTime: h
                }), n.setCountdown()) : (i.pageType = 5, 0, n.setData({
                  endDateTime: 0
                }), n.setCountdown(), r.default.ubtEvent("", "接口失败", "getMainDetail", JSON.stringify(a))), 2 == i.pageType || 6 == i.pageType && i.orderTrackList && i.orderTrackList.length ? (i.showPage = !0, r.default.ubtEvent("", "显示", "^下单福利^", "^模块名称:下单福利^")) : i.showPage = !1, n.setData(i), n.cdata.updateTimer && clearTimeout(n.cdata.updateTimer), n.cdata.updateTimer = setTimeout((function() {
                  n.hasUpdate = !0
                }), 1e4), 0 !== a.code || !s) {
                t.next = 9;
                break
              }
              return t.abrupt("return", s);
            case 9:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    getCouponDetail: function(t) {
      var n = this;
      return a(e().mark((function t() {
        var a, i, o, s, c, u;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n.hasUpdate = !1, t.next = 3, r.default.api.getCouponDetail({
                taskId: r.default.vm.taskId
              });
            case 3:
              a = t.sent, i = (a = a || {}).data, o = {}, s = [], 0 === a.code && i && (c = i.groupList || [], u = -1, c.forEach((function(t, e) {
                var a = t.needOrderCount - 1;
                a >= 0 && (o[a] = t, u = Math.max(u, a)), t.resList && t.resList.length && t.resList.forEach((function(t) {
                  t.isZhe = (t.title || "").indexOf("折") >= 0
                }))
              })), o[u] && (o[u].isLast = 1), (s = i.newSuccessResList || []).forEach((function(t) {
                t.isZhe = (t.title || "").indexOf("折") >= 0
              })), s.length = s.length > 3 ? 3 : s.length), n.setData({
                cardHash: o,
                newCardList: s
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    getAmount: function() {
      var t = this;
      return a(e().mark((function a() {
        var n, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.default.api.getAmount({
                taskId: r.default.vm.taskId
              });
            case 2:
              (n = e.sent) && n.ok && n.totalAmount && (i = n.totalAmount, t.setData({
                totalAmount: i
              }));
            case 4:
            case "end":
              return e.stop()
          }
        }), a)
      })))()
    },
    toList: function() {
      var t = "".concat(r.default.vm.envUrl, "/wxweb/#/cashback/list?taskId=").concat(r.default.vm.taskId, "&refid=").concat(r.default.vm.refid);
      t = "/page/home/webview/webview?needwrap=1&hideShare=1&src=".concat(encodeURIComponent(t)), i.commonVm.navigateTo(t), r.default.ubtEvent("", "", "^下单福利^报销明细^", "^模块名称:下单福利^模块内容:报销明细^".concat(t, "^"))
    },
    toRulePage: function() {
      i.commonVm.navigateTo(this.data.ruleUrl), r.default.ubtEvent("", "", "^下单福利^规则^", "^模块名称:下单福利^模块内容:规则^".concat(this.data.ruleUrl, "^"))
    },
    toXcxHome: function() {
      wx.switchTab({
        url: "/page/home/index/index"
      }), r.default.ubtEvent("", "", "^下单福利^去下单^", "^模块名称:下单福利^模块内容:去下单^")
    },
    setCountdown: function() {
      var t = this,
        e = Math.round((this.data.endDateTime - Date.now()) / 1e3),
        a = (e = e > 0 ? e : 0) > 0,
        n = parseInt(e / 60 / 60 / 24),
        r = parseInt(e / 60 / 60) % 24,
        i = parseInt(e / 60) % 60,
        o = e % 60;
      this.setData({
        countDownObj: {
          ok: a,
          num: e,
          day: n,
          hour: r,
          minute: i,
          second: o
        }
      }), a && (this.cdata.timer && clearTimeout(this.cdata.timer), this.cdata.timer = setTimeout((function() {
        t.setCountdown()
      }), 1e3))
    },
    refresh: function() {
      this.init({
        isRefresh: 1
      })
    }
  }
});