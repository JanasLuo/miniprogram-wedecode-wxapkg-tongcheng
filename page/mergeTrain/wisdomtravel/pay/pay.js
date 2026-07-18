var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");
var a = function() {
    function e(e, t) {
      for (var a = 0; a < t.length; a++) {
        var r = t[a];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, a, r) {
      return a && e(t.prototype, a), r && e(t, r), t
    }
  }(),
  r = require("../common/js/http/tool"),
  i = require("../common/js/pay"),
  n = require("../common/js/util"),
  o = require("../common/js/api/common"),
  s = require("../common/js/config"),
  u = require("../../../mergeTraincommon/new/script/base"),
  c = require("../../../mergeTraincommon/new/script/tPage.js"),
  h = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/script/tUtil")),
  l = require("../../../../util/common"),
  f = function(c) {
    function f(a) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, f);
      var u = function(e, a) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !a || "object" != t(a) && "function" != typeof a ? e : a
      }(this, (f.__proto__ || Object.getPrototypeOf(f)).call(this, a));
      return u.data = {
        sid: "",
        amount: "",
        orderType: "",
        payMethod: "",
        isShowPayPrompt: !1,
        payPrompt: {},
        haggleType: "",
        isShuttle: null,
        type: ""
      }, u.execWechatPay = function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, a) {
            return function r(i, n) {
              try {
                var o = t[i](n),
                  s = o.value
              } catch (e) {
                return void a(e)
              }
              return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function t() {
        var a, r, s, u, c, l, f, p, y, d, g, b, x, m, P, v, k, w;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              a = this.data, r = a.sid, s = a.amount, u = a.orderType, c = a.payMethod, l = a.type, f = a.canDirectPay, p = a.directPayCacheAB, y = "B" === p, d = "hx_pay_request_count_" + r, g = !1;
              try {
                y && (g = "1" === h.getStorage(d))
              } catch (e) {}
              return b = !f || this._directPayRequestCount || g ? c : 10, wx.showLoading({
                mask: !0
              }), e.next = 9, (0, i.handleBeforePay)({
                serialId: r,
                amount: s,
                orderType: u,
                payMethod: b,
                type: l
              }, {
                timeout: 35e3
              });
            case 9:
              if (x = e.sent, this._directPayRequestCount += 1, f && !g && y) try {
                h.setStorage(d, "1")
              } catch (e) {}
              if (this.trackByDirectPay(b, g), wx.hideLoading(), !this._unLoaded) {
                e.next = 16;
                break
              }
              return e.abrupt("return");
            case 16:
              if (!x.isPay) {
                e.next = 24;
                break
              }
              try {
                h.removeStorage(d)
              } catch (e) {}
              return (0, n.toast)(x.message), e.next = 21, (0, o.handleTempData)({
                handleType: 3,
                soleKey: "hasPayFlag-" + r,
                handleData: JSON.stringify({
                  hasPay: !0
                })
              }).then((function(e) {
                setTimeout((function() {
                  wx.navigateBack()
                }), 500)
              }));
            case 21:
              return e.abrupt("return");
            case 24:
              if (!x.isSuccess) {
                e.next = 68;
                break
              }
              return e.next = 27, (0, i.wechatPay)(x.payToken);
            case 27:
              if (m = e.sent, this.trackByIflightMixPayed(r, m && !!m.isSuccess), !m.isSuccess) {
                e.next = 42;
                break
              }
              try {
                h.removeStorage(d)
              } catch (e) {}
              if (!(["F", "T"].indexOf(this.data.haggleType) > -1)) {
                e.next = 34;
                break
              }
              return this.toHagglePageDetail(r), e.abrupt("return");
            case 34:
              if (1 != this.data.isShuttle) {
                e.next = 37;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 37:
              return e.next = 39, (0, o.handleTempData)({
                handleType: 3,
                soleKey: "hasPayFlag-" + r,
                handleData: JSON.stringify({
                  hasPay: !0
                })
              }).then((function(e) {
                setTimeout((function() {
                  wx.navigateBack()
                }), 500)
              }));
            case 39:
              return e.abrupt("return");
            case 42:
              if ("fail" !== m.status) {
                e.next = 55;
                break
              }
              if ((0, n.toast)("支付失败"), !(["F", "T"].indexOf(this.data.haggleType) > -1)) {
                e.next = 47;
                break
              }
              return this.toHagglePageDetail(r), e.abrupt("return");
            case 47:
              if (1 != this.data.isShuttle) {
                e.next = 50;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 50:
              if (!this.data.isSingle2Multi) {
                e.next = 53;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 53:
              e.next = 66;
              break;
            case 55:
              if ("cancel" !== m.status) {
                e.next = 66;
                break
              }
              if ((0, n.toast)("支付取消"), !(["F", "T"].indexOf(this.data.haggleType) > -1)) {
                e.next = 60;
                break
              }
              return this.toHagglePageDetail(r), e.abrupt("return");
            case 60:
              if (1 != this.data.isShuttle) {
                e.next = 63;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 63:
              if (!this.data.isSingle2Multi) {
                e.next = 66;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 66:
              e.next = 92;
              break;
            case 68:
              if ("error" !== x.status) {
                e.next = 84;
                break
              }
              if (!this.data.canDirectPay || 1 !== this._directPayRequestCount || g) {
                e.next = 71;
                break
              }
              return e.abrupt("return", this.execWechatPay());
            case 71:
              if ((0, n.toast)(x.message), this.trackByIflightMixPayed(r, !1), !(["F", "T"].indexOf(this.data.haggleType) > -1)) {
                e.next = 76;
                break
              }
              return this.toHagglePageDetail(r), e.abrupt("return");
            case 76:
              if (1 != this.data.isShuttle) {
                e.next = 79;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 79:
              if (!this.data.isSingle2Multi) {
                e.next = 82;
                break
              }
              return this.toPageDetail(r), e.abrupt("return");
            case 82:
              e.next = 92;
              break;
            case 84:
              if (!x || "fail" !== x.status) {
                e.next = 87;
                break
              }
              if (!this.data.canDirectPay || 1 !== this._directPayRequestCount || g) {
                e.next = 87;
                break
              }
              return e.abrupt("return", this.execWechatPay());
            case 87:
              return P = x.promptConfig, v = P.title, k = P.content, (w = P.buttonList).sort((function(e, t) {
                return e.index - t.index
              })), this.setData({
                isShowPayPrompt: !0,
                payPrompt: {
                  title: v,
                  message: k,
                  buttonList: w,
                  mainText: w.length ? w[0].buttonText : "知道了",
                  otherText: w.length > 1 ? w[1].buttonText : ""
                }
              }), this.trackByIflightMixPayed(r, !1), e.abrupt("return");
            case 92:
              setTimeout((function() {
                wx.navigateBack()
              }), 500);
            case 93:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), u.trackByDirectPay = function(e, t) {
        try {
          var a = this.data,
            r = a.sid,
            i = a.canDirectPay,
            n = {
              orderNo: r,
              orderzhilian: i,
              isfirstzhifu: !t,
              zhifufangshi: 10 === e ? "直连支付" : "非直连支付"
            };
          h.pushEvent("hxdaizhifu-pay-show", n)
        } catch (e) {}
      }, u.toHagglePageDetail = function(e) {
        var t = "sid=" + e,
          a = s.apiHost + "/smarttravel/wxmp/#/minGuarant/detail?" + t;
        "T" == this.data.haggleType && (a = s.apiHost + "/smarttravel/wxmp/#/transferDetail?" + t);
        var i = s.hxMinPath + '/webview/webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&src=' + encodeURIComponent((0, r.handleDomainMap)(a));
        wx.redirectTo({
          url: i,
          success: function() {},
          fail: function() {
            (0, n.toast)("页面跳转失败")
          }
        })
      }, u.toPageDetail = function(e) {
        var t = "sid=" + e,
          a = s.apiHost + "/smarttravel/wxmp/#/orderdetail?" + t,
          i = s.hxMinPath + '/webview/webview?navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&src=' + encodeURIComponent((0, r.handleDomainMap)(a));
        wx.redirectTo({
          url: i,
          success: function() {},
          fail: function() {
            (0, n.toast)("页面跳转失败")
          }
        })
      }, u.handleClickPayPrompt = function(e) {
        this.setData({
          isShowPayPrompt: !1
        }), wx.navigateBack()
      }, u.trackByIflightMixPayed = function(e, t) {
        try {
          if (!this.data.isWxIflightMix) return;
          var a = "订单号：[" + e + "]^支付结果:" + (t ? "成功" : "失败");
          h.pushEvent("hxwx-single-hxhbk-payok", a)
        } catch (e) {}
      }, u
    }
    return function(e, a) {
      if ("function" != typeof a && null !== a) throw new TypeError("Super expression must either be null or a function, not " + t(a));
      e.prototype = Object.create(a && a.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(e, a) : e.__proto__ = a)
    }(f, u.BasePage), a(f, [{
      key: "onLoad",
      value: function(e) {
        var t = this,
          a = e.sid,
          r = e.amount,
          i = void 0 === r ? "" : r,
          n = e.orderType,
          o = void 0 === n ? "" : n,
          s = e.payMethod,
          u = void 0 === s ? "" : s,
          c = e.haggleType,
          f = void 0 === c ? "" : c,
          p = e.isShuttle,
          y = void 0 === p ? "" : p,
          d = e.type,
          g = void 0 === d ? "" : d,
          b = e.isSingle2Multi,
          x = void 0 === b ? "" : b,
          m = e.isWxIflightMix,
          P = e.canDirectPay,
          v = e.directPayCacheAB;
        this._directPayRequestCount = 0, this.setData({
          sid: a,
          amount: Number(i),
          orderType: Number(o),
          payMethod: Number(u),
          haggleType: f,
          isShuttle: y,
          type: g,
          isSingle2Multi: !!x,
          isWxIflightMix: !!m,
          canDirectPay: "1" === P,
          directPayCacheAB: v || "B"
        }, (function() {
          t.execWechatPay()
        })), l.page(h.getCurrPageUrl(), 2049, h.getPrevPageUrl(), "", "", "", "", "", "", "", "", "", "")
      }
    }, {
      key: "onUnload",
      value: function() {
        this._unLoaded = !0
      }
    }]), f
  }();
(0, c.tPage)(new f);