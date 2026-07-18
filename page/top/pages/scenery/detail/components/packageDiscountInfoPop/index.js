var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e, a = require("../../../../../utils/proxy"),
  n = require("../../../../../utils/daytripService"),
  r = (e = n) && e.__esModule ? e : {
    default: e
  };
(0, a.$Component)({
  behaviors: [],
  properties: {
    packageDiscountPopData: {
      type: Array,
      value: function() {
        return []
      }
    },
    unionId: {
      type: String,
      value: ""
    }
  },
  data: {
    cashBackData: {},
    sceneryData: null,
    daytripData: null,
    diffPrice: 0
  },
  lifetimes: {
    attached: function() {
      var t = this,
        e = this.data.packageDiscountPopData;
      e && e.length && e.map((function(e) {
        1 === e.typeId && t.setData({
          sceneryData: e
        }), 2 === e.typeId && (t.setData({
          daytripData: e
        }), t.getCashBackData({
          productCode: e.jumpInfo && e.jumpInfo.productCode,
          onlyOnePackage: e.jumpInfo && e.jumpInfo.singleSetMeal
        }))
      }));
      var a = this.data,
        n = a.sceneryData,
        r = a.daytripData;
      if (n && r) {
        var o = parseFloat((r.focusPrice - n.focusPrice).toFixed(2));
        o > 0 && (o = "+" + o), this.setData({
          diffPrice: o
        })
      }
    },
    detached: function() {}
  },
  methods: {
    closePackageDiscountPop: function() {
      this.triggerEvent("close")
    },
    getCashBackData: function(e) {
      var a = this,
        n = e.productCode,
        o = e.onlyOnePackage;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function n(r, o) {
              try {
                var i = e[r](o),
                  c = i.value
              } catch (t) {
                return void a(t)
              }
              return i.done ? void t(c) : Promise.resolve(c).then((function(t) {
                n("next", t)
              }), (function(t) {
                n("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function e() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, r.default.getDaytripCashbackInfo({
                params: {
                  unionId: a.data.unionId,
                  productCode: n,
                  positionCode: "P7_12_0_0_2_6_6",
                  onlyOnePackage: o
                }
              }, (function(t) {
                t.isSuccess && 200 === t.stateCode && t.data ? a.setData({
                  cashBackData: t.data
                }, (function() {
                  a.selectComponent("#closePackageDiscount").updateHeight()
                })) : a.setData({
                  cashBackData: null
                })
              }));
            case 2:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    }
  }
});