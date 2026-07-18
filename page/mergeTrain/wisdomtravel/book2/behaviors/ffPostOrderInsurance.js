var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, o) {
        try {
          var s = t[a](o),
            i = s.value
        } catch (e) {
          return void r(e)
        }
        return s.done ? void e(i) : Promise.resolve(i).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = t(require("../../common/js/storage")),
  a = require("../../common/js/shelf"),
  o = require("../../common/js/util"),
  s = t(require("../../common/js/config")),
  i = require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  methods: {
    getFFInsuranceList: function() {
      var t = this,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.getShelfAll();
      return r(e().mark((function r() {
        var o, s, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o = n.filter((function(e) {
                  return "9011" == e.categoryType
                })), !(s = n.filter((function(e) {
                  return "9049" == e.categoryType
                })).map((function(e) {
                  return e
                }))).length) {
                e.next = 8;
                break
              }
              return e.next = 5, (0, a.getInsuranceListInPackage)(s, !0);
            case 5:
              i = (i = e.sent) || [], o = o.concat(i);
            case 8:
              return e.abrupt("return", o);
            case 9:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getFFPostOrderInsuranceContext: function() {
      return n.default.get("HX_FF_POST_ORDER_INSURANCE") || null
    },
    setFFPostOrderInsuranceContext: function(e) {
      n.default.set("HX_FF_POST_ORDER_INSURANCE", e)
    },
    clearFFPostOrderInsuranceContext: function() {
      n.default.remove("HX_FF_POST_ORDER_INSURANCE")
    },
    goFFInsuranceConfirmPage: function() {
      var t = this,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return r(e().mark((function r() {
        var o, s, u, c, l, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n.length) {
                e.next = 2;
                break
              }
              return e.abrupt("return", !1);
            case 2:
              return o = t.data, s = o.passengers, u = o.policyholder, c = o.transferType, l = o.planInfo, i.pushEvent("保险确认页", {}, "保险确认页曝光", "xcx_1"), e.next = 6, (0, a.skipInsConfirmPage)({
                passengers: s,
                policyholder: u,
                shelfInfo: n[0],
                shelfInfoList: n,
                isFF: !0,
                isNoAdult: !0,
                toPolicyholder: !0,
                transferType: c,
                ticketPrice: l.totalPrice,
                provisionalorder: l.tempSerialId,
                ThreeTShelfNewEvent: t.ThreeTShelfNewEvent,
                channelCode: t.options.channelCode,
                segmentType: t.options.segmentType
              });
            case 6:
              return (p = e.sent) && (t.__insuranceInfo = n), e.abrupt("return", p);
            case 9:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    showFFPostOrderInsuranceAdultTip: function() {
      var t = this,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        a = "抱歉，未满18周岁乘客单独下单购买保险必须选择年满18周岁成人为保险投保人",
        s = this.selectComponent("#wxModal");
      s && s.show({
        type: "A",
        title: "温馨提示",
        content: a,
        button: [{
          text: "选择投保人",
          style: "font-weight:bold;",
          fn: function() {
            var a = r(e().mark((function r() {
              return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.next = 2, t.goFFInsuranceConfirmPage(n);
                  case 2:
                  case "end":
                    return e.stop()
                }
              }), r, t)
            })));
            return function() {
              return a.apply(this, arguments)
            }
          }()
        }]
      }), s || (0, o.toast)(a), this.pushFFFailEventBook2 && this.pushFFFailEventBook2({
        errorCode: "小成人未选成人投保",
        errorMessage: a
      })
    },
    checkFFPostOrderInsuranceAdultSelection: function() {
      var t = this,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.getShelfAll();
      return r(e().mark((function r() {
        var a, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("FF" === t.data.transferType) {
                e.next = 2;
                break
              }
              return e.abrupt("return", !1);
            case 2:
              if (a = t.data.passengers || [], a.length > 0 && a.every((function(e) {
                  return e.age < 18
                }))) {
                e.next = 6;
                break
              }
              return e.abrupt("return", !1);
            case 6:
              return e.next = 8, t.getFFInsuranceList(n);
            case 8:
              if ((o = e.sent).length) {
                e.next = 11;
                break
              }
              return e.abrupt("return", !1);
            case 11:
              return t.showFFPostOrderInsuranceAdultTip(o), e.abrupt("return", !0);
            case 13:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    skipFFPostOrderInsurancePage: function() {
      var t = this,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return r(e().mark((function r() {
        var o, s, i, u, c, l, p, f, d, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("FF" === t.data.transferType) {
                e.next = 2;
                break
              }
              return e.abrupt("return", !1);
            case 2:
              return o = n.miniPath, s = n.serialNo, i = n.paymentType, u = n.amount, c = n.productType, l = n.allAddValue, p = void 0 === l ? [] : l, e.next = 5, t.getFFInsuranceList(p);
            case 5:
              if ((f = e.sent).length) {
                e.next = 8;
                break
              }
              return e.abrupt("return", !1);
            case 8:
              return d = {
                flowType: "ffPostOrderInsurance",
                serialNo: s,
                paymentType: i,
                amount: u,
                productType: c,
                transferType: t.data.transferType,
                payTotalPrice: t.data.kktotalPrice,
                miniPath: o,
                selectedProducts: p.map((function(e) {
                  return {
                    skuCode: e.skuCode,
                    spuCode: e.spuCode,
                    shelfCode: e.shelfCode,
                    categoryType: e.categoryType,
                    salePrice: e.salePrice,
                    productName: e.productName
                  }
                })),
                createdTime: Date.now()
              }, h = (t.data.passengers || []).every((function(e) {
                return e.age < 18
              })), e.next = 12, (0, a.skipPostOrderInsConfirmPage)({
                passengers: t.data.passengers,
                policyholder: t.data.policyholder,
                shelfInfo: f[0],
                shelfInfoList: f,
                isFF: !0,
                isNoAdult: h,
                transferType: t.data.transferType,
                ticketPrice: t.data.planInfo.totalPrice,
                provisionalorder: t.data.planInfo.tempSerialId,
                ThreeTShelfNewEvent: t.ThreeTShelfNewEvent,
                channelCode: t.options.channelCode,
                segmentType: t.options.segmentType,
                payTotalPrice: t.data.kktotalPrice,
                routes: t.data.routes,
                postOrderContext: d
              });
            case 12:
              if (e.sent) {
                e.next = 15;
                break
              }
              return e.abrupt("return", !1);
            case 15:
              return t.setFFPostOrderInsuranceContext(d), e.abrupt("return", !0);
            case 17:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    handleFFPostOrderInsuranceBack: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if ("FF" !== this.data.transferType) return !1;
      var t = this.getFFPostOrderInsuranceContext();
      if (!t) return !1;
      var r = !!Object.keys(e || {}).length,
        a = e.flowType || i.shortObj(e, "insuranceInfo.postOrderContext.flowType", "");
      if (r && "ffPostOrderInsurance" !== a) return !1;
      n.default.remove("hxH5Data");
      var u = e.policyholder || i.shortObj(e, "insuranceInfo.policyholder", "");
      u && this.setData({
        policyholder: u
      });
      var c = e.nextStep || e.goPay || "next" === e.action || "next" === e.confirmAction || "next" === e.postOrderAction || i.shortObj(e, "insuranceInfo.postOrderContext.nextStep", !1);
      return c ? (this.clearFFPostOrderInsuranceContext(), i.pushEvent("保险确认页", {
        productType: this.data.packageProductType,
        airtype: this.data.trueUnionFlightFlag ? "真联程" : "假联程",
        label: this.data.options.label || "",
        trafficsource: "2" == this.data.options.isFromFlight,
        traceid: s.default.traceId
      }, "保险确认页曝光", "xcx_1"), wx.navigateTo({
        url: t.miniPath,
        fail: function() {
          (0, o.toast)("页面跳转失败")
        }
      }), !0) : (this.clearFFPostOrderInsuranceContext(), !0)
    }
  }
});