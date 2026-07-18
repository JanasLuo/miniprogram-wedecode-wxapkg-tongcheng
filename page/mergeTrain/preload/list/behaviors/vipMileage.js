var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(i, a) {
        try {
          var o = r[i](a),
            u = o.value
        } catch (e) {
          return void t(e)
        }
        return o.done ? void e(u) : Promise.resolve(u).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var t = require("../../../../mergeTraincommon/new/script/enum"),
  n = require("../../../../mergeTraincommon/script/tUtil.js"),
  i = 4;
module.exports = Behavior({
  data: {
    vipMileage: null
  },
  methods: {
    getOrderDetailVipMileage: function(a) {
      var o = this,
        u = a.stuFlag,
        c = a.arrStation,
        s = a.depStation;
      return r(e().mark((function r() {
        var a, l, p, g, m, f;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (e.prev = 0, !u) {
                e.next = 3;
                break
              }
              return e.abrupt("return", null);
            case 3:
              if (c && s) {
                e.next = 5;
                break
              }
              return e.abrupt("return", null);
            case 5:
              return a = {
                scene: t.PromotionQueryScene.OrderDetail,
                source: i,
                amount: 0,
                code: null
              }, e.next = 8, o.apiPost(o.tApi.queryPromotion, {
                scene: t.PromotionQueryScene.OrderDetail,
                tools: [t.PromotionQueryTool.Tag],
                train: {
                  arrStationCode: c,
                  depStationCode: s
                }
              });
            case 8:
              if (l = e.sent, !(p = l.promotions) || !p.length) {
                e.next = 17;
                break
              }
              return e.next = 13, o.getPriceTagConfig(p);
            case 13:
              g = e.sent, m = g.promotion, f = g.config, m ? (a.amount = Number(m.mileageBqInfo.valuePrice), a.mileageAmount = Number(m.mileageBqInfo.exchangedMileageAmount), a.code = m.code, a.marketingConfig = f, a.showPop = f && f.listPop, n.pushEvent("LichengActivity", {
                activityID: m.code
              })) : n.pushEvent("LichengActivity", {
                activityID: p[0].code
              });
            case 17:
              if (!a.code) {
                e.next = 20;
                break
              }
              return o.setData({
                vipMileage: a
              }), e.abrupt("return", a);
            case 20:
              return o.setData({
                vipMileage: null
              }), e.abrupt("return", null);
            case 24:
              return e.prev = 24, e.t0 = e.catch(0), o.setData({
                vipMileage: null
              }), e.abrupt("return", null);
            case 28:
            case "end":
              return e.stop()
          }
        }), r, o, [
          [0, 24]
        ])
      })))()
    },
    getPriceTagConfig: function(t, n) {
      var i = this;
      return r(e().mark((function r() {
        var a, o, u, c, s, l, p, g, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = {
                promotion: null,
                config: null
              }, e.prev = 1, o = "VipMileagePromotionTagConfig", e.next = 5, i.apiPost(i.tApi.getConfiguration, {
                keys: [o]
              });
            case 5:
              u = e.sent, c = u.iTrainConfig, s = c[o], l = {}, s.forEach((function(e) {
                var r = e.code + "_" + (e.group || "");
                l[r] || (l[r] = e)
              })), p = 0;
            case 11:
              if (!(p < t.length)) {
                e.next = 21;
                break
              }
              if (g = t[p], m = g.code + "_" + (n || ""), !l[m]) {
                e.next = 18;
                break
              }
              return a.promotion = g, a.config = l[m], e.abrupt("break", 21);
            case 18:
              p++, e.next = 11;
              break;
            case 21:
              return e.abrupt("return", a);
            case 24:
              return e.prev = 24, e.t0 = e.catch(1), e.abrupt("return", a);
            case 27:
            case "end":
              return e.stop()
          }
        }), r, i, [
          [1, 24]
        ])
      })))()
    }
  }
});