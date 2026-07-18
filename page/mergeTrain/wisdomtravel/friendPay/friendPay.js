var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(a, o) {
        try {
          var i = t[a](o),
            s = i.value
        } catch (e) {
          return void n(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var r, a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  o = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  i = require("../../../../util/userInfo.js"),
  s = (r = i) && r.__esModule ? r : {
    default: r
  },
  u = require("../common/js/pay"),
  c = require("../common/js/config"),
  d = require("../common/js/date"),
  m = require("../common/js/api/index"),
  l = require("../common/js/util"),
  f = require("../../../mergeTraincommon/new/script/base"),
  p = require("../../../mergeTraincommon/new/script/tPage.js"),
  h = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/script/tUtil")),
  g = require("../../../../util/common"),
  v = function(r) {
    function i(r) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, i);
      var o = function(e, n) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !n || "object" != t(n) && "function" != typeof n ? e : n
      }(this, (i.__proto__ || Object.getPrototypeOf(i)).call(this, r));
      return o.data = {
        openId: "",
        unionId: "",
        memberId: "",
        sid: "",
        isOrderOwner: !0,
        userInfo: {
          avatarUrl: c.assetsHost + "/wisdomtravel/icon/wismini/avatar-url.png",
          nickName: ""
        },
        orderInfo: {},
        countTime: null,
        payStatus: 0,
        btnText: "",
        pageStatus: !1,
        hidePayBtn: !1
      }, o.getUserInfo = function() {
        var e = this;
        s.default.getUnionid((function() {
          s.default.getUserInfo1((function(t) {
            var n = {
              nickName: t.nickName,
              avatarUrl: t.avatarUrl || e.data.userInfo.avatarUrl
            };
            e.setData({
              userInfo: n
            })
          }))
        }), (function() {
          wx.showToast({
            title: "授权失败，请重新授权",
            icon: "none",
            duration: 2e3,
            complete: function() {}
          })
        }), !0)
      }, o.getTimeHMS = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          h: parseInt(e / 3600, 10),
          m: parseInt(e % 3600 / 60, 10),
          s: e % 60
        }
      }, o.handleCountDown = function() {
        var e = this;
        this.timeInterval && clearInterval(this.timeInterval), this.setData({
          countTime: this.getTimeHMS(this.downTime)
        }), this.timeInterval = setInterval((function() {
          e.downTime--, e.downTime >= 0 ? e.setData({
            countTime: e.getTimeHMS(e.downTime)
          }) : (clearInterval(e.timeInterval), e.downTime = 0, e.setData({
            countTime: null,
            payStatus: 2
          }))
        }), 1e3)
      }, o.goPay = function() {
        return 0 == this.data.payStatus ? void this.execWechatPay() : void wx.switchTab({
          url: "/page/home/index/index"
        })
      }, o.onShareAppMessage = function() {
        var e = this.data,
          t = e.sid,
          n = e.userInfo,
          r = e.openId,
          a = e.unionId,
          o = e.memberId,
          i = c.hxMinPath + "/friendPay/friendPay?fromType=1&sid=" + t + "&avatarUrl=" + n.avatarUrl + "&nickName=" + n.nickName + "&openId=" + r + "&unionId=" + a + "&memberId=" + o;
        return {
          title: "请帮我的订单付下款~",
          path: "/page/home/index/index?shareUrl=" + encodeURIComponent(i)
        }
      }, o.getOrderDetail = n(e().mark((function t() {
        var n, r, a, o, i, s, u, c, f, p, g, v, I, y, w, b, T, S, x, P, O = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = this.data, r = n.sid, a = n.openId, o = n.unionId, i = n.memberId, h.showLoading(), e.next = 4, (0, m.getShareOrderDetail)({
                orderSerialNo: r,
                openId: a,
                unionId: o,
                memberId: i
              });
            case 4:
              if (s = e.sent, h.hideLoading(), (0, l.checkIsSuccess)(s)) {
                for (u = s.data, c = u.orderState, f = u.gmtPayOutStamp, p = u.gmtDeparture, g = u.departureStation, v = u.arrivalStation, I = u.segments, y = u.contactPhone, w = u.orderType, b = 1, [2, 9].indexOf(c) > -1 && (b = 2), 1 == c && (b = f > 0 ? 0 : 2), f && (this.downTime = f, this.handleCountDown()), T = I[0].tickets, u.desc = (0, d.formatDate)(p, "YYYY年M月D日") + " " + g + "-" + v + "等行程", S = T[0].passengerName.split(""), x = "", P = 0; P < S.length; P++) x += 1 == P ? "*" : S[P];
                u.passText = x + (T.length > 1 ? "等" + T.length + "人" : "") + " " + y.replace(/(\d{3})\d*(\d{4})/, "$1****$2"), this.setData({
                  pageStatus: !0,
                  payStatus: b,
                  orderInfo: u,
                  btnText: 4 == w ? "查询机票" : "查询火车票/机票"
                }, (function() {
                  O.tcTrackEvent("wx-hydf-show")
                }))
              } else this.setData({
                hidePayBtn: !0
              });
            case 7:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), o.execWechatPay = n(e().mark((function t() {
        var n, r, a, o, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = this.data, r = n.sid, a = n.orderInfo, e.next = 3, (0, u.handleBeforePay)({
                serialId: r,
                amount: a.amount,
                orderType: 40,
                payMethod: 2
              });
            case 3:
              if (!(o = e.sent).isPay) {
                e.next = 8;
                break
              }(0, l.toast)(o.message), e.next = 16;
              break;
            case 8:
              if (!o.isSuccess) {
                e.next = 15;
                break
              }
              return e.next = 11, (0, u.wechatPay)(o.payToken);
            case 11:
              "fail" === (i = e.sent).status ? (0, l.toast)("支付失败") : i.isSuccess && this.setData({
                payStatus: 1
              }), e.next = 16;
              break;
            case 15:
              "error" === o.status ? (0, l.toast)(o.message) : (0, l.toast)("支付校验不通过");
            case 16:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), o.tcTrackEvent = function(e, t) {
        var n = this.data,
          r = n.isOrderOwner,
          o = n.payStatus,
          i = n.orderInfo;
        h.pushEvent(e, a({}, t, {
          visitor: r ? 0 : 1,
          state: {
            0: "未支付",
            1: "支付成功",
            2: "支付过期"
          } [o],
          from: i.departureStation,
          to: i.arrivalStation,
          ordertype: 4 == i.orderType ? "空空" : "空铁"
        }))
      }, o
    }
    return function(e, n) {
      if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + t(n));
      e.prototype = Object.create(n && n.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n)
    }(i, f.BasePage), o(i, [{
      key: "onLoad",
      value: function(e) {
        var t = this;
        g.page(h.getCurrPageUrl() + h.jsonToQueryString(e), 2049, h.getPrevPageUrl(), "", "", "", "", "", "", "", "", "", "");
        var n = e.sid,
          r = e.fromType,
          a = e.avatarUrl,
          o = e.nickName,
          i = e.openId,
          s = void 0 === i ? "" : i,
          u = e.unionId,
          c = void 0 === u ? "" : u,
          d = e.memberId,
          m = void 0 === d ? "" : d,
          l = "1" != r || c == h.getStorage("tongcheng.unionid");
        this.setData({
          openId: "1" == r ? s : h.getStorage("tongcheng.openid") || "",
          unionId: "1" == r ? c : h.getStorage("tongcheng.unionid") || "",
          memberId: "1" == r ? m : h.getStorage("tongcheng.memberid") || "",
          sid: n,
          isOrderOwner: l
        }, (function() {
          if (l) t.getUserInfo();
          else {
            var e = {
              avatarUrl: a || t.data.userInfo.avatarUrl,
              nickName: o
            };
            t.setData({
              userInfo: e
            })
          }
          t.getOrderDetail()
        }))
      }
    }]), i
  }();
(0, p.tPage)(new v);