var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.fetchActivityAdHeadUrl = void 0;
exports.fetchActivityAdHeadUrl = (t = function(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function i(o, n) {
        try {
          var a = t[o](n),
            u = a.value
        } catch (e) {
          return void r(e)
        }
        return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}(e().mark((function t(i) {
  var o, n, a, u, s, d, c, f, p, l = i.positionCode,
    m = i.positionKey,
    y = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        if (l) {
          e.next = 2;
          break
        }
        return e.abrupt("return", "");
      case 2:
        if (y.length && !(y.length < 2)) {
          e.next = 4;
          break
        }
        return e.abrupt("return", "");
      case 4:
        return o = y[0] || {}, n = y[y.length - 1] || {}, a = {
          orgCityCode: o.fromCityCode || "",
          orgCityShortName: o.fromCity || "",
          destCityCode: n.toCityCode || "",
          destCityShortName: n.toCity || "",
          departureDate: o.fromDateTime || "",
          arrivalTime: n.toDateTime || "",
          departureStationName: o.fromStation || "",
          arrivalStationName: n.toStation || "",
          orgAirCode: o.fromStationCode || "",
          destAirCode: n.toStationCode || "",
          airLineCode: (o.fromCityCode || "") + "-" + (n.toCityCode || "")
        }, u = y.filter((function(e) {
          return "F" === e.routeType
        })), s = {
          fl_dptdatetime: o.fromDateTime || "",
          fl_arrdatetime: n.toDateTime || "",
          fl_airlinecompany: u.map((function(e) {
            return e.arrAirCode
          })).filter(Boolean).join(",")
        }, e.prev = 9, e.next = 12, (0, r.queryActivityAd)({
          positionCode: l,
          positionKey: m,
          business: "flight",
          page: "Multi",
          traceId: wx.tcUtil.guid(),
          deviceId: getApp().fp || "",
          tourInfo: a,
          biParams: s
        });
      case 12:
        if (d = e.sent, !((c = d && d.data) && c.success && c.obj)) {
          e.next = 18;
          break
        }
        return f = c.obj.advertises && c.obj.advertises[0], p = f && f.styleItems && f.styleItems.find((function(e) {
          return 2 === e.type
        })), e.abrupt("return", c.obj.bgImgUrl || p && p.value || "");
      case 18:
        e.next = 22;
        break;
      case 20:
        e.prev = 20, e.t0 = e.catch(9);
      case 22:
        return e.abrupt("return", "https://file.40017.cn/trainwechat/hx/flight-headUrl.png");
      case 23:
      case "end":
        return e.stop()
    }
  }), t, this, [
    [9, 20]
  ])
}))), function(e) {
  return t.apply(this, arguments)
});
var t, r = require("./api/common");