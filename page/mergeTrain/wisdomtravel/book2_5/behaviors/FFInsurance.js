var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(a, o) {
        try {
          var u = r[a](o),
            i = u.value
        } catch (e) {
          return void t(e)
        }
        return u.done ? void e(i) : Promise.resolve(i).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var t = require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  methods: {
    getFFInsV2Scene: function() {
      var e = this.data.popServiceData && "9011" === this.data.popServiceData.categoryType,
        r = this.__bookOrderShelf.filter((function(e) {
          return "9011" == e.categoryType || "9011" == e._categoryType
        }));
      return 1 === r.length && e ? 2 : r.length > 1 && e ? 1 : 0
    },
    trackByFFInsBack: function(e) {
      if (!e && "FF" == this.data.transferType && "A" === this.data.FFInsOp) {
        var r = this.getFFInsV2Scene(),
          n = this.data.allAddValue,
          a = (void 0 === n ? [] : n).filter((function(e) {
            return "9011" == e.categoryType || "9011" == e._categoryType
          })),
          o = 2 === r || 1 === r ? this.data.popServiceData : a[0];
        if (o) {
          var u = o.skuCode,
            i = o.spuCode,
            s = o.categoryType,
            c = o.salePrice,
            d = o.shelfCode;
          t.pushEvent("newhxkk-baoxianzhongjianye-fanhuiclick", {
            scene: r,
            popIncrements: JSON.stringify({
              skuCode: u,
              spuCode: i,
              categoryType: s,
              salePrice: c,
              shelfCode: d
            })
          })
        }
      }
    },
    refreshDataByStatus: function(e, r) {
      var t = this.data.allAddValue,
        n = void 0 === t ? [] : t,
        a = n.find((function(r) {
          return r.skuCode === e
        }));
      a && (a.isCancelChoose = !r, this.setData({
        allAddValue: n
      }))
    },
    orderByFFInsurance: function(t) {
      var n = this,
        a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        o = arguments[2];
      return r(e().mark((function r() {
        var u, i, s, c, d, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return u = n.data.popServiceData, i = n.data.allAddValue || [], s = i.filter((function(e) {
                return "9011" == e.categoryType || "9011" == e._categoryType
              })), c = n.data.popServiceData && "9011" === n.data.popServiceData.categoryType, d = a ? "v2" : void 0, c ? (p = u.skuCode, n.refreshDataByStatus(p, t)) : (s || []).forEach((function(e) {
                return n.refreshDataByStatus(e.skuCode, t)
              })), a || t || (s || []).forEach((function(e) {
                return n.refreshDataByStatus(e.skuCode, t)
              })), c && ("v2" === d ? n.__isRecommendValue = !!t : (t || (n.__isRecommendValue = !1), o && o == u.skuCode && (n.__isRecommendValue = !!t))), e.next = 10, n.preBookOrderVerify(!0);
            case 10:
              n.handleBookOrderProcess(3);
            case 11:
            case "end":
              return e.stop()
          }
        }), r, n)
      })))()
    },
    onHandleFromFFIns: function(t, n) {
      var a = this;
      return r(e().mark((function r() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              if ("FF" === a.data.transferType) {
                e.next = 4;
                break
              }
              return e.abrupt("return");
            case 4:
              return t.policyholder && a.setData({
                policyholder: t.policyholder
              }), e.next = 7, a.orderByFFInsurance(t.isBuy, "v2" === n, t.skuCode);
            case 7:
            case "end":
              return e.stop()
          }
        }), r, a)
      })))()
    },
    onHandleBackFromFFIns: function(t) {
      var n = this;
      return r(e().mark((function r() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return e.next = 4, n.orderByFFInsurance(!1, t);
            case 4:
            case "end":
              return e.stop()
          }
        }), r, n)
      })))()
    }
  }
});