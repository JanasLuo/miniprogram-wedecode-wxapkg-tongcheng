var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../config"),
  r = require("../../../../util/tool"),
  n = require("../../../../util/track"),
  i = require("../../../../util/wrapConfig");
Component((0, i.wrapComponentConfig)({
  properties: {
    lineData: {
      type: Object,
      default: {}
    },
    locationCity: {
      type: Object,
      value: {}
    },
    showDiscount: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    loading: !0,
    minPrice: 0,
    maxProfit: 0
  },
  ready: function() {
    var e = this;
    wx.nextTick((function() {
      e.observer = (0, n.observeIntersection)({
        dom: ".price-box",
        cb: function() {
          return e.getPrice()
        }
      }, e)
    }))
  },
  detached: function() {
    this.observer && this.observer.disconnect()
  },
  methods: {
    getPrice: function() {
      var n = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(i, o) {
              try {
                var a = t[i](o),
                  c = a.value
              } catch (e) {
                return void r(e)
              }
              return a.done ? void e(c) : Promise.resolve(c).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function i() {
        var o, a, c, u, s, d, p, l, f, y, v, b, m, g, h, P, C, w;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o = n.data.lineData, a = o.keyId, c = o.id, u = o.lineId, s = o.resourceId, d = o.bpPrice, p = o.price, l = o.belong, f = o.dcList, y = o.category, v = o.secondCategory, b = o.prop, m = o.portCityId, g = o.leavePortCityId, c = c || u || s, m = m || g, !(0 > (d = d || p))) {
                e.next = 7;
                break
              }
              return n.setData({
                loading: !1,
                minPrice: "实时计价"
              }), e.abrupt("return");
            case 7:
              return e.next = 9, (0, r.djRequest)({
                method: "POST",
                url: t.baseURL + "/vacation/webapp/price",
                data: {
                  departureCityId: n.data.locationCity.cid,
                  pageType: 1,
                  line: {
                    belong: l,
                    destCityIds: (f || []).map((function(e) {
                      return e.id
                    })),
                    keyId: a,
                    id: c,
                    category: y,
                    secondCategory: v,
                    property: b,
                    lowPrice: d,
                    portCityId: m
                  },
                  type: 15 == y && 359 == v ? "hotel" : ""
                }
              });
            case 9:
              h = e.sent, C = (P = h || {}).minPrice, w = P.sourcePrice, n.setData({
                loading: !1,
                minPrice: parseFloat(C || d || p),
                maxProfit: w - C
              });
            case 12:
            case "end":
              return e.stop()
          }
        }), i, n)
      })))()
    }
  }
}));