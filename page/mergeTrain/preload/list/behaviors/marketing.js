var r = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(r) {
  return function() {
    var t = r.apply(this, arguments);
    return new Promise((function(r, e) {
      return function n(a, i) {
        try {
          var u = t[a](i),
            o = u.value
        } catch (r) {
          return void e(r)
        }
        return u.done ? void r(o) : Promise.resolve(o).then((function(r) {
          n("next", r)
        }), (function(r) {
          n("throw", r)
        }))
      }("next")
    }))
  }
}
var e = Object.assign || function(r) {
  for (var t = 1; t < arguments.length; t++) {
    var e = arguments[t];
    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (r[n] = e[n])
  }
  return r
};
module.exports = Behavior({
  data: {},
  methods: {
    getPriceTagABAndConfig: function() {
      var e = this;
      return t(r().mark((function t() {
        var n, a, i, u, o, c, s, p;
        return r().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return r.prev = 0, n = "youhuiPrice", r.next = 4, e.apiPost(e.tApi.configuration, {
                keys: [n],
                raw: !0
              });
            case 4:
              if (a = r.sent, i = a.iTrainSwitch, (u = i[n]) && "Z" !== u) {
                r.next = 9;
                break
              }
              return r.abrupt("return", null);
            case 9:
              return o = "MarketingPriceTagConfig", r.next = 12, e.apiPost(e.tApi.getConfiguration, {
                keys: [o]
              });
            case 12:
              if (c = r.sent, s = c.iTrainConfig, p = s[o]) {
                r.next = 17;
                break
              }
              return r.abrupt("return", null);
            case 17:
              return r.abrupt("return", p.find((function(r) {
                return r.group === u
              })));
            case 20:
              return r.prev = 20, r.t0 = r.catch(0), r.abrupt("return", null);
            case 23:
            case "end":
              return r.stop()
          }
        }), t, e, [
          [0, 20]
        ])
      })))()
    },
    getMarketingConfig: function() {
      var n = this;
      return t(r().mark((function t() {
        var a, i, u, o, c;
        return r().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return r.prev = 0, a = n.listParams, i = a.depStation, u = a.arrStation, r.next = 4, n.getPriceTagABAndConfig();
            case 4:
              return o = r.sent, r.next = 7, n.getOrderDetailVipMileage({
                stuFlag: n.data.isStuFromIndex,
                arrStation: u,
                depStation: i
              });
            case 7:
              if (!(c = r.sent)) {
                r.next = 10;
                break
              }
              return r.abrupt("return", {
                promotionCode: c.code,
                marketingConfig: e({}, c.marketingConfig, o || {})
              });
            case 10:
              if (!o) {
                r.next = 12;
                break
              }
              return r.abrupt("return", {
                marketingConfig: o
              });
            case 12:
              return r.abrupt("return", {});
            case 15:
              return r.prev = 15, r.t0 = r.catch(0), r.abrupt("return", {});
            case 18:
            case "end":
              return r.stop()
          }
        }), t, n, [
          [0, 15]
        ])
      })))()
    }
  }
});