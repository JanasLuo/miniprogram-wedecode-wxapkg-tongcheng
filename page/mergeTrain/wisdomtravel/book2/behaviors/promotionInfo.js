var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function o(e) {
  return function() {
    var o = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function t(i, r) {
        try {
          var a = o[i](r),
            s = a.value
        } catch (e) {
          return void n(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          t("next", e)
        }), (function(e) {
          t("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var t in n) Object.prototype.hasOwnProperty.call(n, t) && (e[t] = n[t])
    }
    return e
  },
  t = require("../../common/js/api/common.js"),
  i = require("../../common/js/bookOrder"),
  r = require("../../common/js/util"),
  a = require("../../../../mergeTraincommon/new/script/base.js"),
  s = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js"));
getApp();
module.exports = Behavior({
  methods: {
    handleQueryPromotionInfo: function() {
      var n = this;
      return o(e().mark((function o() {
        var t, i, r, u, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t = s.getStorage("loginActionReductionInfo") || {}, console.log(t, "火车票给我们的"), i = t[(a.tEnum.SubsidyPromotionType || {}).LoginSubsidy] || null, r = n.beforePromotionInfo(), u = n.data.planInfo.isT_TG, r && !u) {
                e.next = 7;
                break
              }
              return e.abrupt("return");
            case 7:
              if (!i || !i.code) {
                e.next = 11;
                break
              }
              return c = {
                type: (a.tEnum.SubsidyPromotionType || {}).LoginSubsidy,
                code: i.code
              }, e.next = 11, n.queryPromotionInfo([c]);
            case 11:
            case "end":
              return e.stop()
          }
        }), o, n)
      })))()
    },
    beforePromotionInfo: function() {
      this._forceLoginProCheck = !1;
      var e = this.data,
        o = e.curChannelShelf,
        n = e.splitToMergeFalg,
        t = e.isCombineBook,
        i = (s.getStorage("loginActionReductionInfo") || {})[(a.tEnum.SubsidyPromotionType || {}).LoginSubsidy] || null;
      if (!i) return !1;
      var r = (i._fromScene, i._isFreeChannel),
        u = !n && t,
        c = o && o.salePrice || 0,
        l = this.data.isBackLogin || !1;
      if (!o || wx.tcUtil.get(o, "extendInfo.attach12306")) {
        if (l)
          if (r) this._forceLoginProCheck = !0;
          else {
            if (0 >= c && !u) return !0;
            this._forceLoginProCheck = !0
          }
        else if (!r && 0 >= c && !u) return !0;
        return !0
      }
    },
    queryPromotionInfo: function(n) {
      var i = this;
      return o(e().mark((function o() {
        var r, a, u, c, l, m, g, d, f;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i.data.loginPromition && i.afterQueryPromotionInfo(), r = (i.data.planInfo || {}).trafficInfos || [], a = r.length ? r[0] : null) {
                e.next = 5;
                break
              }
              return e.abrupt("return");
            case 5:
              return u = {
                tools: ["bq"],
                train: {
                  trainCode: a.trainCode,
                  trainType: a.routeType,
                  depSationCode: a.fromStationCode,
                  depSationName: a.fromStation,
                  arrSationCode: a.toStationCode,
                  arrSationName: a.toStation,
                  departureTime: a.fromDateTime,
                  arriveTime: a.toDateTime,
                  runTime: a.runTimeSpan
                },
                passengers: i.data.passengers.map((function(e) {
                  return {
                    passengerId: e.passengerId,
                    name: e.passengerName,
                    passengerType: e.passengerType,
                    gender: e.sex,
                    cardType: e.cardType,
                    cardNo: e.cardNo,
                    birthdy: e.birthdy,
                    phone: e.contactPhone
                  }
                })),
                targetPromotionInfos: n
              }, e.next = 8, (0, t.queryPromotionInfo)(u);
            case 8:
              c = e.sent, (l = s.shortObj(c, "data.promotions", [])).length && (m = i.data.routes, g = l[0], d = 0, f = wx.tcUtil.get(g, "mileageBqInfo.valuePrice") || 0, m.forEach((function(e) {
                var o = wx.tcUtil.get(e, "seating.price") || 0;
                Number(o) > d && (d = Number(o))
              })), Number(f) > d ? i.setData({
                loginPromition: null
              }) : (i.setData({
                loginPromition: g
              }), i.afterQueryPromotionInfo()));
            case 11:
            case "end":
              return e.stop()
          }
        }), o, i)
      })))()
    },
    afterQueryPromotionInfo: function() {
      var e = this,
        o = this.data,
        n = o.curChannelShelf,
        t = o.splitToMergeFalg,
        i = o.isCombineBook,
        r = !t && i,
        a = n && n.salePrice || 0,
        u = Number(a) <= 0 && !r,
        c = this.data.loginProCheckConfig || {};
      setTimeout((function() {
        var o = !1,
          n = e.data.isBackLogin || !1;
        c && !n && (c.freeChannel, u && !0 === c.freeChannel ? o = !0 : u || !0 !== c.chargeChannel || (o = !0)), e.data.passengers && e.data.passengers.length > 0 && (o || e._forceLoginProCheck) && (s.pushEvent("hxbook2-denglulicheng-show", {}), e.loginPromition || (e.loginPromition = e.selectComponent("#loginPromition")), e.loginPromition && e.loginPromition.onCheck())
      }), 500)
    },
    handleLoginProCheck: function(e) {
      var o = this.data.loginPromition,
        t = (e.detail || "").isChecked;
      if (o) {
        if (t && o && o.mileageBqInfo) {
          var a = o.mileageBqInfo;
          a = n({}, a, {
            promotionSign: o.promotionSign || "",
            name: o.name || "",
            code: o.code || "",
            type: o.type || "",
            textType: "loginPromition"
          }), this.setData({
            loginProSelectedData: a
          })
        } else this.setData({
          loginProSelectedData: null
        });
        var s = this.data || {},
          u = s.trainCoupon,
          c = s.priceData,
          l = void 0 === c ? [] : c,
          m = s.useTTMiles,
          g = s.bookType,
          d = s.routeIndex,
          f = s.splitToMerge,
          p = s.isTTAndAllSameTrain,
          h = s.loginProSelectedData,
          P = (0, i.computeDiscountsRouteIndex)({
            priceData: l,
            coupon: u,
            mileDiscount: m,
            bookType: g,
            routeIndex: d,
            loginPromition: h,
            splitToMerge: f,
            isTTAndAllSameTrain: p
          });
        P ? this._discountsList = P : (P = this._discountsList).loginPromitionIndex = -1, -1 === P.loginPromitionIndex && h && h.valuePrice ? (this.loginPromition || (this.loginPromition = this.selectComponent("#loginPromition")), this.loginPromition && this.loginPromition.onCancel(), (0, r.toast)("当前已选优惠总金额超过票价，无法选择优惠")) : this.setData({
          "loginProSelectedData.routeIndex": P.loginPromitionIndex
        });
        var T = P.ttMilesUseIndex,
          y = P.couponUseIndex;
        y > 0 && this.setData({
          "trainCoupon.segmentIndex": y
        }), T > 0 && this.setData({
          "useTTMiles.routeIndex": T
        }), this.setPriceDetail()
      }
    }
  }
});