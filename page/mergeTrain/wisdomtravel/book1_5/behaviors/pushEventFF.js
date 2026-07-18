function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (e[i] = r[i])
    }
    return e
  },
  r = (e(require("../../../../../page/mergeTraincommon/new/script/utils")), require("../../common/js/util")),
  i = e(require("../../common/js/config")),
  o = require("../../../../mergeTraincommon/new/store/store"),
  n = require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  methods: {
    getProductTypeList: function(e) {
      var t = [],
        r = {},
        i = (this.data || {}).combinationSeats,
        o = void 0 === i ? [] : i,
        n = function(e) {
          var i = "" + e;
          null == e || "" === i || Object.prototype.hasOwnProperty.call(r, i) || (r[i] = !0, t.push(e))
        };
      return n(e), !t.length && o && o.length && o.forEach((function(e) {
        n(e && e.productType)
      })), console.log("productTypeList", t), t
    },
    getTrafficInfos: function() {
      var e = this.data,
        t = e.trafficInfos,
        r = void 0 === t ? [] : t,
        i = e.planInfo;
      return r && 0 != r.length || !i || !i.trafficInfos || (r = i.trafficInfos || []), r || []
    },
    pushFFEventShow: function(e) {
      var r = this.data,
        i = r.options,
        o = r.kongkongB15service,
        n = (r.transferServiceConfig, r.enjoyTitle, r.enjoyList, r.combinationSeats),
        a = void 0 === n ? [] : n;
      console.log("combinationSeats", a);
      var c = this.getTrafficInfos();
      if (!(c.length < 2)) {
        var s = {
          trafficsource: ["1", "2"].includes(i.isFromFlight),
          fnumber: c[0].trafficNo || "",
          snumber: c[1].trafficNo || "",
          ftime: c[0].fromDateTime || "",
          rtime: c[1].toDateTime || "",
          label: i.label || ""
        };
        if ("b2" == e) {
          var l = this.data,
            u = l.trueUnionFlightFlag,
            f = l.packageProductType,
            d = l.tempSerialId;
          this.pushFFEventData("book2_空空B2填写页", t({}, s, {
            airtype: u ? "真联程" : "假联程",
            producttype: this.getProductTypeList(f),
            trumber: d
          }), "book2填写页曝光", "xcx_1")
        } else {
          if (o) {
            var g = this.data,
              h = g.transferServiceConfig,
              p = void 0 === h ? {} : h,
              m = g.enjoyTitle,
              v = void 0 === m ? [] : m,
              F = g.enjoyList,
              b = void 0 === F ? [] : F,
              P = g.hasFlightChangeFreeRefund,
              y = ["ONCE_CHECK_IN", "FAST_TRANSFER", "ONCE_SECURITY_CHECK", "NO_CHECK"];
            s = {
              topServiceContent: p.displayText + "+" + v.join(","),
              totalProductNum: b.length,
              luggageDirectNum: a.filter((function(e) {
                return e && e.portServices && e.portServices.some((function(e) {
                  return "LUGGAGE_PASS" === e.serviceType
                }))
              })).length,
              flightChangeFreeModifyNum: P ? 0 : a.filter((function(e) {
                return e && e.trueUnionFlightFlag
              })).length,
              checkInServiceNum: a.filter((function(e) {
                return e && e.portServices && e.portServices.some((function(e) {
                  return y.includes(e.serviceType)
                }))
              })).length,
              warningContentNum: a.filter((function(e) {
                return !e.trueUnionFlightFlag && !e.packageSalePrice
              })).length
            }
          }
          this.pushFFEventData("book1.5_空空页面", s, "空空B15页面曝光", "xcx_1")
        }
      }
    },
    pushFFEventData: function(e) {
      var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        i = arguments[2],
        o = arguments[3],
        a = this.getBaseFFEventData(),
        c = t({}, a, r);
      console.log(e, c, i, o), n.pushEvent(e, c, i, o)
    },
    getBaseFFEventData: function() {
      var e = this.data.options,
        t = this.getTrafficInfos();
      if (!(t.length < 2)) return {
        dcity: t[0].fromCity || e.dcn,
        acity: t[1].toCity || e.acn,
        zzcity: t[0].toCity || t[0].toCityCode,
        flytime: (0, r.intMToHM)((0, r.timeDiff)(t[0].fromDateTime, t[1].toDateTime)),
        zztime: (0, r.intMToHM)((0, r.timeDiff)(t[0].toDateTime, t[1].fromDateTime)),
        traceid: i.default.traceId
      }
    },
    pushFFEventMinPrice: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      if (e && 0 !== e.length) {
        var t = e.reduce((function(e, t) {
          return (e.ticketPriceAfterPreferential || e.totalTicketPrice) > (t.ticketPriceAfterPreferential || t.totalTicketPrice) ? t : e
        }), e[0]);
        this._minPriceSeat = t;
        var r = t.firstSeat,
          o = t.secondSeat,
          a = t.ticketPriceAfterPreferential,
          c = t.totalTicketPrice,
          s = t.totalPreferentialPrice,
          l = t.productType,
          u = t.trueUnionFlightFlag,
          f = function(e) {
            var t = "";
            if (e.lowestRefundPrice)
              if (e.lowestEndorsePrice)
                if ("0" === e.lowestRefundPrice && "0" === e.lowestEndorsePrice) t = "提前退改免费";
                else if ("0" === e.lowestRefundPrice) t = "退改¥" + e.lowestEndorsePrice + "起";
            else if ("0" === e.lowestEndorsePrice) t = "退改¥" + e.lowestRefundPrice + "起";
            else {
              var r = 0;
              r = e.lowestRefundPrice && e.lowestEndorsePrice ? Number(e.lowestRefundPrice) > Number(e.lowestEndorsePrice) ? e.lowestEndorsePrice : e.lowestRefundPrice : e.lowestRefundPrice || e.lowestEndorsePrice, t = "退改¥" + (r = Number(r) || 0) + "起"
            } else t = "不可改签";
            else t = "不可退订";
            return t
          },
          d = {
            emptycabin: [r.cabinDescription, o.cabinDescription],
            allprice: a || c,
            idiscount: s,
            cfinformation: [f(r), f(o)],
            binformation: [r.baggageDescription, o.baggageDescription],
            productType: l,
            airtype: u ? "真联程" : "假联程",
            traceid: i.default.traceId
          };
        n.pushEvent("book1.5_空空页面", d, "空空号位最小价记录", "xcx_1")
      }
    },
    pushFFFailEvent: function(e) {
      var t = e || {},
        r = t.errorCode,
        i = t.errorMessage,
        n = this.data.options,
        a = {
          trafficsource: ["1", "2"].includes(n.isFromFlight),
          label: n.label || "",
          traceid: o.trainStore.getStore("tTraceId") || "",
          code: r || "",
          reason: i || ""
        };
      this.pushFFEventData("book1.5_空空页面", a, "空空B15页面加载异常曝光", "xcx_1")
    },
    pushFFFailEventBook2: function(e, t) {
      var r = e || {},
        i = r.errorCode,
        o = r.errorMessage,
        n = this.data || {},
        a = n.options,
        c = n.trueUnionFlightFlag,
        s = n.tempSerialId,
        l = {
          code: i || "",
          reason: o || "",
          trafficsource: ["1", "2"].includes(a.isFromFlight),
          airtype: c,
          label: a.label,
          trumber: s
        };
      this.pushFFEventData("book2_空空B2填写页", l, t || "提交订单前端拦截", "xcx_1")
    },
    pushFFFailPayEventBook2: function(e) {
      var t = e || {},
        r = t.failReason,
        i = t.failCode,
        o = t.errorCode,
        n = t.errorMessage,
        a = t.serialNo,
        c = this.data || {},
        s = c.options,
        l = c.trueUnionFlightFlag,
        u = c.tempSerialId,
        f = {
          code: i || o || "",
          reason: r || n || "",
          trafficsource: ["1", "2"].includes(s.isFromFlight),
          airtype: l,
          label: s.label,
          reumber: a,
          trumber: u
        };
      this.pushFFEventData("book2_空空B2填写页", f, "创单时后端拦截", "xcx_1")
    }
  }
});