require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function i(a, r) {
        try {
          var o = t[a](r),
            s = o.value
        } catch (e) {
          return void n(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}
var n, i = require("../../common/js/api/common"),
  a = require("../../common/js/common"),
  r = ((n = a) && n.__esModule, require("../../../../mergeTraincommon/script/tUtil.js")),
  o = ["ffbook2OrderAB", "2023_10_08_HK_kuajingchuanshu", "flightCouponStatus", "20231115_hxzhifuliucheng_huohuolianyun_switch", "20231115_hxzhifuliucheng_12306split_switch", "20231115_hxzhifuliucheng_dianzikepiao_switch", "20231115_hxzhifuliucheng_qiangpiaoAndqiangpiao_switch", "20231115_hxzhifuliucheng_youpiaoAndqiangpiao_switch", "20231115_hxzhifuliucheng_dianzipiaoAnddianzikepiao_switch", "20231115_hxzhifuliucheng_tripPassSplit_switch", "20231115_hxzhifuliucheng_tripPassCombine_switch", "20231115_hxzhifuliucheng_tripdianzikepiao_switch", "doubleBtn3AB", "doubleBtn4AB", "20250618_HX_duilicheng", "20251010_HX_ChildrensPrice_V2", "20251215_b2bendanyouhui", "20260416_12306chengkejiaoyan", "20260323_HXmianmi"],
  s = {
    studentTicketConfig: "",
    loginProCheckConfig: "",
    addValueChangePopConfig: "",
    GrabOrderTimeList: "",
    stpBlockCodeList: ""
  };
module.exports = Behavior({
  data: {
    passLimitPopShow: !1,
    skipPassLimit: !1,
    studentTicketConfigDate: "2025-09-20"
  },
  methods: {
    getAllAbAndSwitch: function(n) {
      var a = this;
      return t(e().mark((function t() {
        var r, s, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return ["TT", "TTT", "TB", "BT"].includes(n) && o.push("20260212_heguigouxuanluoji"), "FF" === n && o.push("20260601_B2priceshow"), e.next = 4, (0, i.getUnionConfig)({
                keys: o,
                raw: !0
              }, !0);
            case 4:
              if (e.t0 = e.sent, e.t0) {
                e.next = 7;
                break
              }
              e.t0 = {};
            case 7:
              return r = e.t0, s = r.data || {}, getApp().globalData.hx_abAndSwitch_cache = {
                page: "page/mergeTrain/wisdomtravel/book2/book2",
                srvtime: s && s.srvtime ? s.srvtime : Date.now(),
                iTrainSwitch: s && s.iTrainSwitch && s.iTrainSwitch || {},
                keys: [].concat(o)
              }, e.prev = 10, e.next = 13, a.getAllCommonConfig(n);
            case 13:
              return u = e.sent, e.next = 16, a.setConfig(u, s && s.iTrainSwitch || {});
            case 16:
              e.next = 21;
              break;
            case 18:
              e.prev = 18, e.t1 = e.catch(10), console.error(e.t1);
            case 21:
            case "end":
              return e.stop()
          }
        }), t, a, [
          [10, 18]
        ])
      })))()
    },
    getAllCommonConfig: function(n) {
      var a = this;
      return t(e().mark((function t() {
        var r, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r = [], -1 != n.indexOf("T") && (r = r.concat(Object.keys(s))), e.next = 4, (0, i.getCommonConfig)({
                key: r
              });
            case 4:
              if (e.t0 = e.sent, e.t0) {
                e.next = 7;
                break
              }
              e.t0 = {};
            case 7:
              return o = e.t0, e.abrupt("return", o.data || {});
            case 9:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    setConfig: function(n, i) {
      var a = this;
      return t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n && n.studentTicketConfig && a.setData({
                studentTicketConfigDate: n.studentTicketConfig
              }), n && n.loginProCheckConfig && a.setData({
                loginProCheckConfig: n.loginProCheckConfig
              }), n && n.addValueChangePopConfig && a.setData({
                addValueChangePopConfig: n.addValueChangePopConfig
              }), n && n.GrabOrderTimeList && a.setData({
                GrabOrderTimeList: n.GrabOrderTimeList
              }), n && n.stpBlockCodeList && a.setData({
                stpBlockCodeList: n.stpBlockCodeList
              });
            case 5:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    validatePassOf12306Split: function(e, t, n, i) {
      return i ? e.indexOf(t[n - 1].seating.seatName) < 0 || e.indexOf(t[n - 0].seating.seatName) < 0 : e.indexOf(t[n - 1].seating.seatName) < 0
    },
    initValidatePassLimit: function(e, t) {
      if (!(t.indexOf("F") < 0 && t.indexOf("I") < 0)) {
        var n = e.pl_an ? Number(e.pl_an) : null,
          i = e.pl_bn ? Number(e.pl_bn) : null,
          a = e.pl_cn ? Number(e.pl_cn) : null;
        this.setData({
          pl_an: n,
          pl_bn: i,
          pl_cn: a,
          skipPassLimit: !1
        })
      }
    },
    validatePassLimit: function() {
      if (this.data.skipPassLimit) return !0;
      var e = this.data.passengers || [],
        t = this.data.pl_bn && !Number.isNaN(this.data.pl_bn) ? this.data.pl_bn : null,
        n = this.data.pl_cn && !Number.isNaN(this.data.pl_cn) ? this.data.pl_cn : null;
      if (!n && !t) return !0;
      var i = e.filter((function(e) {
          return e.age < 2
        })),
        a = e.filter((function(e) {
          return e.age >= 2 && e.age < 12
        }));
      return n && !a.length ? (this.showPassLimitPopMask(1), !1) : !(t && !i.length) || (this.showPassLimitPopMask(2), !1)
    },
    showPassLimitPopMask: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
      this.setData({
        passLimitPopShow: !0,
        passLimitPopType: e
      })
    },
    handlePassLimitPopCancel: function() {
      this.setData({
        passLimitPopShow: !1
      })
    },
    handlePassLimitPopSubmit: function() {
      this.setData({
        passLimitPopShow: !1,
        skipPassLimit: !0
      });
      var e = this.selectComponent("#submitOrder");
      if (e) {
        var t = this.data.submitType;
        e.submit({
          currentTarget: {
            dataset: {
              type: t
            }
          }
        })
      } else this.handleSubmit({})
    },
    initedMiles: function() {
      var n = this;
      return t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n.setData({
                milesInited: !0
              }), n.computeGuideDiscounts();
            case 2:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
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
      var n = this;
      return t(e().mark((function t() {
        var a, o, s, u, c, h, l, p, d, f, m, g, x, v, b, w, k, C, _;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("A" === n.data.coupon2MilesAB) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              if ("TT" === n.data.transferType) {
                e.next = 6;
                break
              }
              return e.abrupt("return");
            case 6:
              if (a = n.selectComponent("#trainCoupon")) {
                e.next = 9;
                break
              }
              return e.abrupt("return");
            case 9:
              if (o = n.selectComponent("#hxMiles")) {
                e.next = 12;
                break
              }
              return e.abrupt("return");
            case 12:
              return s = a.data.voucherList || [], u = o.data.totalPrice || 0, c = o.data.totalUserMiles || 0, h = o.data.minUseMileage || 0, l = o.data.exchangeValue, p = o.data.proportion, d = o.data.minMileageUnit || 0, f = o.data.isNullRule, m = {
                minUseMileage: h,
                exchangeValue: l,
                proportion: p,
                minMileageUnit: d,
                isNullRule: f
              }, e.next = 23, (0, i.getCouponsToMilesRule)({
                source: 3,
                totalPrice: u,
                voucherList: s,
                totalUserMiles: c,
                mileRule: m
              });
            case 23:
              g = e.sent, x = g && g.data || {}, v = !!x.voucherCanShowExec, b = x.voucherListForExec || [], w = x.execMapForVercherList || {}, k = x.limitExecMiles || 0, C = x.limitExecMilesToDiscount || 0, _ = x.ruleInfo, a.addExec(w), o.addExec(k, C), n.setData({
                voucherCanShowExec: v,
                voucherListForExec: b,
                limitExecMiles: k,
                limitExecMilesToDiscount: C,
                couponsToMilesRules: _,
                hxTotalUserMiles: c
              }), _ && r.pushEvent("hx-book2-duihuanlc-show", {
                AB: n.data.coupon2MilesAB
              });
            case 35:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    onHandleC2M: function() {
      var n = this,
        a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return t(e().mark((function o() {
        var s, u, c;
        return e().wrap((function(o) {
          for (;;) switch (o.prev = o.next) {
            case 0:
              if (r.pushEvent("hx-book2-duihuanlist-click"), s = n.selectComponent("#noAdultModal")) {
                o.next = 4;
                break
              }
              return o.abrupt("return");
            case 4:
              if ((u = a.detail) && u.voucherCode) {
                o.next = 7;
                break
              }
              return o.abrupt("return");
            case 7:
              if (c = n.selectComponent("#hxMiles")) {
                o.next = 10;
                break
              }
              return o.abrupt("return");
            case 10:
              r.pushEvent("hx-book2-duihuanlist-queren-show"), s && s.show({
                type: "A",
                title: "请确认是否兑换",
                content: "兑换成功后，优惠券将不可再使用，兑换后不可撤销，请确认是否兑换？",
                buttons: [{
                  text: "暂不兑换",
                  style: "font-size: 36rpx;font-weight: 500;color: #333333;",
                  fn: function() {
                    var i = t(e().mark((function t() {
                      return e().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                          case "end":
                            return e.stop()
                        }
                      }), t, n)
                    })));
                    return function() {
                      return i.apply(this, arguments)
                    }
                  }()
                }, {
                  text: "确认兑换",
                  style: "font-size: 36rpx;font-weight: 500;color: #06C584;",
                  fn: function() {
                    var a = t(e().mark((function t() {
                      var a, o, s, h, l, p;
                      return e().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            return r.pushEvent("hx-book2-duihuanlist-queren-click"), wx.showLoading(), e.next = 4, (0, i.couponsToMiles)({
                              source: 3,
                              voucherCode: u.voucherCode
                            });
                          case 4:
                            if (a = e.sent, (o = n.selectComponent("#trainCoupon")) && o.hideVoucher(), (s = n.selectComponent("#couponsToMiles")) && s.hide(), h = a && a.data || {}, l = h && !!h.data, p = h.msg || "兑换失败", l) {
                              e.next = 16;
                              break
                            }
                            return wx.hideLoading(), wx.showToast({
                              title: p,
                              icon: "none"
                            }), e.abrupt("return");
                          case 16:
                            return e.next = 18, Promise.all([n.initTrainCoupon(), c.getTrainMiles()]).then((function() {
                              c.getData()
                            }));
                          case 18:
                            wx.hideLoading(), wx.showToast({
                              title: "兑换成功，请在有效期内使用",
                              icon: "none"
                            }), n.setData({
                              couponToMilesExeced: !0
                            });
                          case 21:
                          case "end":
                            return e.stop()
                        }
                      }), t, n)
                    })));
                    return function() {
                      return a.apply(this, arguments)
                    }
                  }()
                }]
              });
            case 12:
            case "end":
              return o.stop()
          }
        }), o, n)
      })))()
    }
  }
});