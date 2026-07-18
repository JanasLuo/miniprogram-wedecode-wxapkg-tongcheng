function t(t) {
  if (Array.isArray(t)) {
    for (var e = 0, r = Array(t.length); e < t.length; e++) r[e] = t[e];
    return r
  }
  return Array.from(t)
}
require("../../../../../util/util");
var e = require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  methods: {
    getFTVipLabel: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        r = e.newServersList;
      if (r && r.length) this.setData({
        enjoyList: r.flatMap((function(t) {
          return t.services || []
        })),
        enjoyTitle: r.map((function(t) {
          return t.groupTitle
        }))
      });
      else {
        var i = e.mutiServersList || {},
          a = i.portServices || [],
          n = [].concat(t(a)).filter((function(t) {
            return t && t.serviceName
          }));
        this.setData({
          enjoyList: n
        })
      }
    },
    trackBySeatsLoaded: function() {
      try {
        var t = this.data.TIData || {};
        if ("iflight_mix" !== t.iFlightScene) return;
        var r = this.data.trafficInfos || [],
          i = r[0],
          a = r[1];
        if (!i || !a) return;
        if (!(this.data.combinationSeats || [])[0]) return;
        var n = this.data.selfChooseCombinationSeats || [];
        if (!n || !n.length) return;
        var o = t.iFlightRefId,
          f = i.fromCityCode,
          u = a.toCityCode,
          c = i.fromStation,
          s = a.toStation,
          d = "I" === i.routeType ? i.depCode : "",
          h = "I" === a.routeType ? a.arrCode : "",
          l = r.findIndex((function(t) {
            return "I" === t.routeType
          })),
          m = r.findIndex((function(t) {
            return "T" === t.routeType
          })),
          p = r[l],
          g = r[m],
          S = i.fromDateTime,
          C = a.toDateTime,
          v = Number(i.runTimeSpan) + Number(a.runTimeSpan),
          y = Math.floor((new Date(a.fromDateTime).getTime() - new Date(i.toDateTime).getTime()) / 1e3 / 60 / 60),
          T = p.stops || [],
          x = ["refId:[" + o + "]", "起抵城市:[" + i.fromCity + "-" + i.toCity + "]", "城市三字码:[" + f + "-" + u + "]", "起抵车站：[" + c + "-" + s + "]", "车站三字码:[" + d + "-" + h + "]", "起抵机场:[" + p.fromStation + "-" + p.toStation + "]", "机场三字码:[" + p.depCode + "-" + p.arrCode + "]", "起抵时间:[" + S + "-" + C + "]", "总耗时:[" + v + "分钟]", "中转次数:[" + (T.length + 1) + "]", "中转城市:[" + i.toCity + i.toCityCode + "]", "停留时间:[" + y + "时]", "火车车次:" + g.trafficNo, "机票实际航班号:[" + p.trafficNo + "]"],
          I = n.length,
          b = n.filter((function(t) {
            return t.flightSeat && "1" === t.flightSeat.cabinCode
          })),
          D = [],
          j = null;
        b.forEach((function(t) {
          if (t.product && t.product.code && t.trainSeat && t.trainSeat.seatClassCode) {
            var e = t.product.code + "/" + t.trainSeat.seatClassCode;
            D.indexOf(e) < 0 && D.push(e)
          }
          t.flightSeat && t.flightSeat.price && (j = null === j ? t.flightSeat.price : Math.min(j, t.flightSeat.price))
        }));
        var k = ["产品总数量:[" + I + "]", "经济舱产品数量:[" + D.length + "]", "经济舱最低价:[" + j + "]", "经济舱产品位实际排序:[" + D.join(",") + "]"],
          L = [].concat(x, k).join("^");
        e.pushEvent("hxwx-b15-hxhbk-load", L)
      } catch (t) {}
    },
    trackByOrderClick: function(t) {
      try {
        var r = this.data.TIData || {};
        if ("iflight_mix" !== r.iFlightScene) return;
        if (!t) return;
        var i = r.iFlightRefId,
          a = t.product || {},
          n = t.trainSeat || {},
          o = ["refid:[" + i + "]", "行程类型:[单程]", "productcode:" + (a.code + "/" + n.seatClassCode), "traceid:" + (r.requestId || "")].join("^");
        e.pushEvent("hxwx-b15-hxhbk-click", o)
      } catch (t) {}
    }
  }
});