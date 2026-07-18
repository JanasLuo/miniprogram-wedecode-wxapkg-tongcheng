var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e, t, i) {
  return t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function a(n, s) {
        try {
          var r = t[n](s),
            o = r.value
        } catch (e) {
          return void i(e)
        }
        return r.done ? void e(o) : Promise.resolve(o).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var a, n, s = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a])
    }
    return e
  },
  r = require("../../common/js/config"),
  o = (n = r) && n.__esModule ? n : {
    default: n
  },
  l = require("../../common/js/api/index"),
  c = require("../../common/js/date"),
  u = (require("../../common/js/api/common"), require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil"));
Component({
  properties: {
    isPassengerChange: {
      type: Boolean,
      value: !1
    },
    usedMiles: {
      type: Object,
      value: {},
      observer: function(e, t) {
        !e && t && this.reset()
      }
    },
    priceData: {
      type: Array,
      value: [],
      observer: function() {
        this.getTotalPrice(), this.getData()
      }
    },
    bookType: {
      type: String,
      value: ""
    },
    ttMilesTrackParams: {
      type: Object,
      value: {}
    },
    passengers: {
      type: Array,
      value: [],
      observer: function(e) {
        e && e.length && !this.data.isPassengerChange || this.reset()
      }
    },
    coupon2MilesAB: {
      type: String,
      value: "Z"
    },
    couponsToMilesRules: {
      type: Object,
      value: {}
    },
    couponToMilesExeced: {
      type: Boolean,
      value: !1
    },
    fromSource: {
      type: String,
      value: ""
    },
    useSteps: {
      type: Boolean,
      value: !1
    },
    defaultCheckMiles: {
      type: Object,
      value: null
    }
  },
  data: {
    isIphoneX: wx.tcValidate.isIPhoneX(),
    code: "",
    milesRulesDetail: {},
    totalPrice: 0,
    totalUserMiles: 0,
    proportion: 0,
    minMileageUnit: 0,
    exchangeValue: 0,
    maxUseMileage: 0,
    minUseMileage: 0,
    mileageSteps: [],
    multiMilesData: [],
    multiMilesSelectIndex: [],
    maxIsChecked: !1,
    curSelectDiscount: 0,
    milesPop: {
      visible: !1
    }
  },
  methods: (a = {
    addExec: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      this.setData({
        limitExecMiles: e,
        limitExecMilesToDiscount: t
      })
    },
    refreshRuleAndBalanceByBtn: function() {
      var t = this;
      return i(e().mark((function i() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return t.reset(), e.next = 3, Promise.all([t.getTrainMiles(), t.getMilesBalance()]);
            case 3:
              t.getData(), t.setData({
                refreshedByBtn: !0
              }), wx.showToast({
                title: "刷新成功",
                icon: "none"
              });
            case 6:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    reset: function() {
      this.setData({
        maxIsChecked: !1,
        curSelectDiscount: 0,
        multiMilesSelectIndex: []
      }), this.triggerEvent("remove")
    },
    getTotalPrice: function() {
      var e = (this.data.priceData || []).map((function(e, t) {
          return (e.data || []).reduce((function(e, t) {
            return t.pType ? Number(e) + Number(t.price) * Number(t.count) : Number(e)
          }), 0)
        })).sort((function(e, t) {
          return t - e
        })),
        t = e && e.length ? e[0] : 0;
      this.setData({
        totalPrice: t
      })
    },
    getDiscount: function(e, t) {
      return t ? Math.floor(e / t) : null
    },
    getTrainMiles: function() {
      var t = this;
      return i(e().mark((function i() {
        var a, n, s, r, u, h, d, p, m, f, g, M, v, D, x, P;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = t.data.bookType || "", n = (0, c.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"), s = o.default.traceId, 0, "502", 8, r = {
                requestTime: n,
                traceId: s,
                type: 0,
                channel: "502",
                source: 8,
                trainOrderInfo: {
                  orderType: 1,
                  channelType: "12306split" === a ? "2" : "12306splitToCombine" === a || "12306youxiang" === a ? "3" : "fast" === a || "normal" === a ? "1" : "-1"
                }
              }, e.next = 11, (0, l.getMilesRules)(r);
            case 11:
              if (e.t0 = e.sent, e.t0) {
                e.next = 14;
                break
              }
              e.t0 = {};
            case 14:
              u = e.t0, h = u.data || {}, d = h.smartTravelRule || {}, p = d.exchangeValue, m = d.minUseMileage, f = d.mileageSteps, g = void 0 === f ? [] : f, M = d.minMileageUnit, v = d.proportion, D = d.proportionMileage, x = d.proportionPrice, P = d.code, 0 !== g[0] && g.unshift(0), t.setData({
                exchangeValue: p,
                minMileageUnit: M,
                minUseMileage: m,
                proportion: v,
                mileageSteps: g,
                proportionMileage: D,
                proportionPrice: x,
                code: P,
                isNullRule: !h.smartTravelRule
              });
            case 20:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    getMilesBalance: function() {
      var t = this;
      return i(e().mark((function i() {
        var a, n, s, r, u, h, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = (0, c.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"), n = o.default.traceId, "502", 8, s = {
                requestTime: a,
                traceId: n,
                channel: "502",
                source: 8
              }, e.next = 7, (0, l.getMilesBalance)(s);
            case 7:
              if (e.t0 = e.sent, e.t0) {
                e.next = 10;
                break
              }
              e.t0 = {};
            case 10:
              r = e.t0, u = r.data || {}, h = u.data || {}, d = h.balance || 0, t.setData({
                totalUserMiles: d
              });
            case 15:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    getData: function() {
      var e = this.data.totalPrice || 0,
        t = this.data.proportion || 0,
        i = this.data.exchangeValue || 0,
        a = this.data.minMileageUnit || 0,
        n = this.data.mileageSteps || [],
        r = this.data.totalUserMiles || 0,
        o = this.data.minUseMileage || 0,
        l = !!this.data.useSteps,
        c = Math.floor((e - .1) * t),
        h = Math.min(i, c, r),
        d = h - h % a,
        p = n.filter((function(e) {
          return d >= e && e >= 0
        })),
        m = l ? Math.min(d, p[p.length - 1] || 0) : d,
        f = this.getDiscount(m, t);
      this.setData({
        maxUseMileage: m,
        maxDiscountMiles: f,
        multiMilesData: p
      }), this.debounceInitCouponsToMiles(), r && t && r && r >= o && d && (this.setPointParams(), u.pushEvent("hxwx-new-txy-lc-show", s({}, this.data.ttMilesTrackParams, {
        coupondiscount: 0,
        milediscount: 0
      })))
    },
    debounceInitCouponsToMiles: wx.tcUtil.debounce(function() {
      var t = i(e().mark((function t(i) {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              "book2" === this.data.fromSource && this.data.totalPrice > 0 && this.data.originTotalPrice != this.data.totalPrice && (this.triggerEvent("initCouponsToMiles"), this.setData({
                originTotalPrice: this.data.totalPrice
              }));
            case 1:
            case "end":
              return e.stop()
          }
        }), t, this)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), 600),
    getMilesRulesDetail: function() {
      var t = this;
      return i(e().mark((function i() {
        var a, n, s, r, u, h, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = (0, c.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"), n = o.default.traceId, s = t.data.code, r = {
                requestTime: a,
                traceId: n,
                code: s
              }, e.next = 6, (0, l.getMilesRulesDetail)(r);
            case 6:
              if (e.t0 = e.sent, e.t0) {
                e.next = 9;
                break
              }
              e.t0 = {};
            case 9:
              u = e.t0, h = u.data || {}, d = h.mileageRule, t.setData({
                milesRulesDetail: d
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    showMilsRulesPop: function() {
      var e = this.selectComponent("#rulesInfo");
      if (e) {
        var t = this.data.milesRulesDetail || {},
          i = t.name,
          a = void 0 === i ? "" : i,
          n = t.desc;
        a && (void 0 === n ? "" : n) && e.setConfig({
          title: a,
          zIndex: 110
        }).show()
      }
    },
    onMultiMilesChange: function(e) {
      var t = this.data.multiMilesData || [],
        i = e.detail.value || [],
        a = t[i[0]],
        n = this.getDiscount(a, this.data.proportion);
      this.setData({
        curSelectDiscount: n,
        multiMilesSelectIndex: i
      })
    },
    onMultiMilesSbumit: function() {
      var e = this.data.multiMilesSelectIndex,
        t = this.data.multiMilesData[e[0]],
        i = this.data.curSelectDiscount,
        a = this.data.code,
        n = this.data.proportion,
        s = this.data.proportionMileage,
        r = this.data.proportionPrice;
      this.triggerEvent("add", {
        discount: i,
        useMiles: t,
        type: "ttMiles",
        code: a,
        proportion: n,
        proportionMileage: s,
        proportionPrice: r
      })
    },
    onCancel: function() {
      this.setData({
        maxIsChecked: !1,
        curSelectDiscount: 0,
        multiMilesSelectIndex: []
      })
    },
    onCheck: function() {
      var e = this.data.maxIsChecked;
      if (this.setData({
          maxIsChecked: !e
        }), this.data.maxIsChecked) {
        var t = this.data.maxUseMileage,
          i = this.data.maxDiscountMiles,
          a = this.data.code,
          n = this.data.proportion,
          s = this.data.proportionMileage,
          r = this.data.proportionPrice;
        this.triggerEvent("add", {
          discount: i,
          useMiles: t,
          type: "ttMiles",
          code: a,
          proportion: n,
          proportionMileage: s,
          proportionPrice: r
        }), this.setPointParams(), u.pushEvent("hxwx-new-txy-lc-click", this.data.ttMilesTrackParams)
      } else this.triggerEvent("remove")
    },
    setPointParams: function() {
      var e = getCurrentPages();
      if (e && e.length > 0) {
        var t = e[e.length - 1];
        t && t.getTTMilesTrackParams && t.getTTMilesTrackParams()
      }
    },
    init: function() {
      var t = this;
      return i(e().mark((function i() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, Promise.all([t.getTrainMiles(), t.getMilesBalance()]);
            case 2:
              t.getTotalPrice(), t.getData(), t.getMilesRulesDetail(), t.triggerEvent("inited");
            case 6:
            case "end":
              return e.stop()
          }
        }), i, t)
      })))()
    },
    showC2MModal: function() {
      this.triggerEvent("showC2MModal")
    },
    showExecPop: function() {
      var e = this.selectComponent("#coupons2milesInfo");
      e && e.setConfig({
        title: "里程兑换规则",
        zIndex: 110,
        buttons: [{
          txt: "确定",
          fn: function() {}
        }]
      }).show()
    },
    showMultiMilesPop: function() {
      var e = this;
      if (this.data.useSteps) {
        var t = this.selectComponent("#multiMilesPop");
        if (t) {
          var i = this.data.multiMilesData || [];
          if (i.length) {
            if (!this.data.multiMilesSelectIndex.length) {
              var a = [i.length - 1],
                n = i[a[0]],
                s = this.getDiscount(n, this.data.proportion);
              this.setData({
                curSelectDiscount: s,
                multiMilesSelectIndex: a
              })
            }
            var r = this.data.defaultCheckMiles;
            if (r && r.discount) {
              var o = i.findIndex((function(e) {
                return e === r.miles
              }));
              if (o >= 0) {
                var l = [o],
                  c = i[l[0]],
                  u = this.getDiscount(c, this.data.proportion);
                this.setData({
                  curSelectDiscount: u,
                  multiMilesSelectIndex: l
                })
              }
            }
            t.setConfig({
              title: "请选择要抵扣的里程",
              closeTouch: !0,
              zIndex: 110,
              buttons: [{
                txt: "确定",
                fn: function() {
                  e.onMultiMilesSbumit()
                }
              }]
            }).show()
          }
        }
      }
    },
    closeMultiMilesPop: function() {
      var e = {
        visible: !1
      };
      this.setData({
        milesPop: e
      })
    }
  }, t(a, "onMultiMilesChange", (function(e) {
    var t = this.data.multiMilesData || [],
      i = e.detail.value || [],
      a = t[i[0]],
      n = this.getDiscount(a, this.data.proportion);
    this.setData({
      curSelectDiscount: n,
      multiMilesSelectIndex: i
    })
  })), t(a, "onMultiMilesSbumit", (function() {
    var e = this.data.multiMilesSelectIndex,
      t = this.data.multiMilesData[e[0]],
      i = this.data.curSelectDiscount,
      a = this.data.code,
      n = this.data.proportion,
      s = this.data.proportionMileage,
      r = this.data.proportionPrice;
    this.triggerEvent("add", {
      discount: i,
      useMiles: t,
      type: "ttMiles",
      code: a,
      proportion: n,
      proportionMileage: s,
      proportionPrice: r
    })
  })), a),
  attached: function() {
    var t = this;
    return i(e().mark((function i() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            t.init();
          case 1:
          case "end":
            return e.stop()
        }
      }), i, t)
    })))()
  }
});