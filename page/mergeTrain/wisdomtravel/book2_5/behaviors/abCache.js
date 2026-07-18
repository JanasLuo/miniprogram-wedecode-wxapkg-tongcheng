var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(o, i) {
        try {
          var a = t[o](i),
            s = a.value
        } catch (e) {
          return void n(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var n = require("../../common/js/api/common"),
  r = require("../../../../mergeTraincommon/script/tUtil.js"),
  o = ["FFInsOptimization", "20250618_HX_duilicheng", "20260113_insuranceHG"];
module.exports = Behavior({
  methods: {
    getAllAbAndSwitch: function() {
      var r = this;
      return t(e().mark((function t() {
        var i, a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, n.getUnionConfig)({
                keys: o,
                raw: !0
              }, !0);
            case 2:
              if (e.t0 = e.sent, e.t0) {
                e.next = 5;
                break
              }
              e.t0 = {};
            case 5:
              i = e.t0, a = i.data || {}, getApp().globalData.hx_abAndSwitch_cache = {
                page: "page/mergeTrain/wisdomtravel/book2_5/index",
                srvtime: a && a.srvtime ? a.srvtime : Date.now(),
                iTrainSwitch: a && a.iTrainSwitch && a.iTrainSwitch || {},
                keys: [].concat(o)
              };
            case 8:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    initedMiles: function() {
      var n = this;
      return t(e().mark((function t() {
        var r, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              r = n.selectComponent("#hxMiles"), o = r && r.data.multiMilesData || [], n.setData({
                milesInited: !0,
                hasHxMiles: o.length > 0
              }), n.computeGuideDiscounts("book2_5");
            case 4:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    handleInitedTrainVoucher: function() {
      this.computeGuideDiscounts("book2_5")
    },
    showC2MModal: function() {
      r.pushEvent("hx-book2-duihuanlc-click");
      var e = this.selectComponent("#couponsToMiles");
      if (e) {
        var t = ((this.selectComponent("#hxMiles") || {}).data || {}).totalUserMiles || 0,
          n = this.data.voucherListForExec || [];
        r.pushEvent("hx-book2-duihuanlist-show", {
          balance: t,
          voucherNum: n.length
        }), e.show()
      }
    },
    initCouponsToMiles: function() {
      var o = this;
      return t(e().mark((function t() {
        var i, a, s, u, c, l, h, p, d, x, f, m, v, w, M, b, g, k, C;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("A" === o.data.coupon2MilesAB) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              if ("TT" === o.data.transferType) {
                e.next = 6;
                break
              }
              return e.abrupt("return");
            case 6:
              if (i = o.selectComponent("#trainCoupon")) {
                e.next = 9;
                break
              }
              return e.abrupt("return");
            case 9:
              if (a = o.selectComponent("#hxMiles")) {
                e.next = 12;
                break
              }
              return e.abrupt("return");
            case 12:
              return s = i.data.voucherList || [], u = a.data.totalPrice || 0, c = a.data.totalUserMiles || 0, l = a.data.minUseMileage || 0, h = a.data.exchangeValue, p = a.data.proportion, d = a.data.minMileageUnit || 0, x = a.data.isNullRule, f = {
                minUseMileage: l,
                exchangeValue: h,
                proportion: p,
                minMileageUnit: d,
                isNullRule: x
              }, e.next = 23, (0, n.getCouponsToMilesRule)({
                source: 3,
                totalPrice: u,
                voucherList: s,
                totalUserMiles: c,
                mileRule: f
              });
            case 23:
              m = e.sent, v = m && m.data || {}, w = !!v.voucherCanShowExec, M = v.voucherListForExec || [], b = v.execMapForVercherList || {}, g = v.limitExecMiles || 0, k = v.limitExecMilesToDiscount || 0, C = v.ruleInfo, i.addExec(b), a.addExec(g, k), o.setData({
                voucherCanShowExec: w,
                voucherListForExec: M,
                limitExecMiles: g,
                limitExecMilesToDiscount: k,
                couponsToMilesRules: C,
                hxTotalUserMiles: c
              }), C && r.pushEvent("hx-book2-duihuanlc-show", {
                AB: o.data.coupon2MilesAB
              });
            case 35:
            case "end":
              return e.stop()
          }
        }), t, o)
      })))()
    },
    onHandleC2M: function() {
      var o = this,
        i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return t(e().mark((function a() {
        var s, u, c;
        return e().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (r.pushEvent("hx-book2-duihuanlist-click"), s = o.selectComponent("#noAdultModal")) {
                a.next = 4;
                break
              }
              return a.abrupt("return");
            case 4:
              if ((u = i.detail) && u.voucherCode) {
                a.next = 7;
                break
              }
              return a.abrupt("return");
            case 7:
              if (c = o.selectComponent("#hxMiles")) {
                a.next = 10;
                break
              }
              return a.abrupt("return");
            case 10:
              r.pushEvent("hx-book2-duihuanlist-queren-show"), s && s.show({
                type: "A",
                title: "请确认是否兑换",
                content: "兑换成功后，优惠券将不可再使用，兑换后不可撤销，请确认是否兑换？",
                buttons: [{
                  text: "暂不兑换",
                  style: "font-size: 36rpx;font-weight: 500;color: #333333;",
                  fn: function() {
                    var n = t(e().mark((function t() {
                      return e().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                          case "end":
                            return e.stop()
                        }
                      }), t, o)
                    })));
                    return function() {
                      return n.apply(this, arguments)
                    }
                  }()
                }, {
                  text: "确认兑换",
                  style: "font-size: 36rpx;font-weight: 500;color: #06C584;",
                  fn: function() {
                    var i = t(e().mark((function t() {
                      var i, a, s, l, h, p;
                      return e().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            return r.pushEvent("hx-book2-duihuanlist-queren-click"), wx.showLoading(), e.next = 4, (0, n.couponsToMiles)({
                              source: 3,
                              voucherCode: u.voucherCode
                            });
                          case 4:
                            if (i = e.sent, (a = o.selectComponent("#trainCoupon")) && a.hideVoucher(), (s = o.selectComponent("#couponsToMiles")) && s.hide(), l = i && i.data || {}, h = l && !!l.data, p = l.msg || "兑换失败", h) {
                              e.next = 16;
                              break
                            }
                            return wx.hideLoading(), wx.showToast({
                              title: p,
                              icon: "none"
                            }), e.abrupt("return");
                          case 16:
                            return e.next = 18, Promise.all([o.initTrainCoupon(), c.getTrainMiles()]).then((function() {
                              c.getData()
                            }));
                          case 18:
                            wx.hideLoading(), wx.showToast({
                              title: "兑换成功，请在有效期内使用",
                              icon: "none"
                            }), o.setData({
                              couponToMilesExeced: !0
                            });
                          case 21:
                          case "end":
                            return e.stop()
                        }
                      }), t, o)
                    })));
                    return function() {
                      return i.apply(this, arguments)
                    }
                  }()
                }]
              });
            case 12:
            case "end":
              return a.stop()
          }
        }), a, o)
      })))()
    }
  }
});