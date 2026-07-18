var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e, r = require("./api/index"),
  a = require("../../../../mergeTraincommon/script/tUtil"),
  n = {
    traditionalChineseData: ""
  },
  i = (e = function(t) {
    return function() {
      var e = t.apply(this, arguments);
      return new Promise((function(t, r) {
        return function a(n, i) {
          try {
            var o = e[n](i),
              u = o.value
          } catch (t) {
            return void r(t)
          }
          return o.done ? void t(u) : Promise.resolve(u).then((function(t) {
            a("next", t)
          }), (function(t) {
            a("throw", t)
          }))
        }("next")
      }))
    }
  }(t().mark((function e(n, i) {
    var o, u, l, s, c;
    return t().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          if (n.length) {
            t.next = 2;
            break
          }
          return t.abrupt("return", []);
        case 2:
          return o = n[0], u = o.cabin || {}, l = {
            traceId: i.itemId,
            airline: u.carrier,
            policyId: u.flightAgreementType,
            merchantId: u.supplierId
          }, t.next = 7, (0, r.flyMobileSourceConfigs)(l);
        case 7:
          return s = t.sent, c = a.shortObj(s, "data.data.flyerListText", []), t.abrupt("return", c);
        case 10:
        case "end":
          return t.stop()
      }
    }), e, this)
  }))), function(t, r) {
    return e.apply(this, arguments)
  });
module.exports = {
  getB2GlobalData: function(t, e) {
    return n[t] || e
  },
  setB2GlobalData: function(t, e) {
    n[t] = e
  },
  setFFPass: function(t, e) {
    var r = getApp();
    r.globalData.train = r.globalData.train || {}, r.globalData.train.flight_book2PassStore = r.globalData.train.flight_book2PassStore || {}, r.globalData.train.flight_book2PassStore[t] = e
  },
  getFlightMobileText: i
};