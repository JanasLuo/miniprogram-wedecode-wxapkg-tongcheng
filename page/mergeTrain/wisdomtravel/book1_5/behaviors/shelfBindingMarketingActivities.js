require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  a = require("../../common/js/api/common"),
  r = require("../../../../mergeTraincommon/script/tUtil.js"),
  n = {
    NORMAL: 0,
    END_MORE: 2,
    BEGIN_MORE: 3,
    SAME_TRAIN: 4,
    NEAR_TRAIN: 6
  };
module.exports = Behavior({
  methods: {
    formatFTActivities: function(t, a) {
      (t = t || []).forEach((function(t) {
        var r = t.ancillaryActivities || [];
        t.ancillaryActivities = r.map((function(t) {
          return e({}, t, {
            activityCode: t.activityTag,
            segmentIndex: a
          })
        }))
      }))
    },
    getDiscountTags: function(e) {
      var n = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function r(n, i) {
              try {
                var o = e[n](i),
                  s = o.value
              } catch (t) {
                return void a(t)
              }
              return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
                r("next", t)
              }), (function(t) {
                r("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function i() {
        var o, s, u, c, m, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n.data.youhuiPriceABVal) {
                t.next = 3;
                break
              }
              return t.abrupt("return", n.setData({
                hxMixDiscountTags: [],
                discountTagsLoaded: !0
              }));
            case 3:
              if (o = r.shortObj(e, "detail.seating"), s = n.data.trafficInfos || [], o) {
                t.next = 7;
                break
              }
              return t.abrupt("return", n.setData({
                discountTagsLoaded: !0
              }));
            case 7:
              if (s.length) {
                t.next = 9;
                break
              }
              return t.abrupt("return", n.setData({
                discountTagsLoaded: !0
              }));
            case 9:
              if ((u = n.getDiscountParams(s, o)).length) {
                t.next = 12;
                break
              }
              return t.abrupt("return", n.setData({
                discountTagsLoaded: !0
              }));
            case 12:
              return c = {
                pageId: "S_BOOK_1_5",
                trips: u,
                source: "HX_BK15",
                isNewParams: !0
              }, t.next = 15, (0, a.getDiscountTagData)(c);
            case 15:
              m = t.sent, d = r.shortObj(m, "data.data.S_BOOK_1_5"), n.setData({
                hxMixDiscountTags: d,
                discountTagsLoaded: !0
              });
            case 18:
            case "end":
              return t.stop()
          }
        }), i, n)
      })))()
    },
    showDiscountGuide: function(t) {
      if (this.data.youhuiPriceABVal) {
        var e = t.detail || {},
          a = e.callBack,
          r = e.discountData;
        if (a && r) {
          var n = this.selectComponent("#hxGuideMarketingPop");
          n && n.show({
            callBack: a,
            discountData: r
          }), this.trackByDiscountPopShow(r)
        }
      }
    },
    trackByDiscountPopShow: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      try {
        if (!t.maxDiscountAmount) return;
        var e = "hxB15-lichengTagtk-show",
          a = {
            youhuiTag: "可优惠" + t.maxDiscountAmount + "元"
          };
        r.pushEvent(e, a)
      } catch (t) {}
    },
    getDiscountParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        e = arguments[1];
      try {
        if (!t.length) return [];
        if (!e) return [];
        var a = e.firstSeat,
          r = e.secondSeat,
          i = e.thirdSeat,
          o = [],
          s = [a, r, i].filter((function(t) {
            return !!t
          })),
          u = s.some((function(t) {
            return [n.BEGIN_MORE, n.END_MORE].includes(t.flag)
          })),
          c = s.some((function(t) {
            return [n.SAME_TRAIN].includes(t.flag)
          })),
          m = [];
        return t.forEach((function(t, e) {
          var o = 0 === e ? a : 1 === e ? r : i;
          return o.flag === n.SAME_TRAIN && o.sameTrainPlanInfo && o.sameTrainPlanInfo.length ? void o.sameTrainPlanInfo.forEach((function(e) {
            m.push({
              type: "TRAIN",
              departureTime: wx.tcDate(e.fromDate + " " + e.fromTime).format("YYYY-MM-DD HH:mm:ss"),
              arrivalTime: wx.tcDate(e.toDate + " " + e.toTime).format("YYYY-MM-DD HH:mm:ss"),
              departureStationCode: e.fromStationCode,
              arrivalStationCode: e.toStationCode,
              trainCode: t.trainCode,
              trainType: t.trainClass,
              seat: {
                seatName: e.seatName,
                num: e.seats,
                price: Number(e.price),
                seatClass: e.seatClassCode
              }
            })
          })) : void m.push({
            type: "TRAIN",
            departureTime: wx.tcDate(t.fromDateTime).format("YYYY-MM-DD HH:mm:ss"),
            arrivalTime: wx.tcDate(t.toDateTime).format("YYYY-MM-DD HH:mm:ss"),
            departureStationCode: t.fromStationCode,
            arrivalStationCode: t.toStationCode,
            trainCode: t.trafficNo,
            trainType: t.trainClass,
            seat: {
              seatName: o.seatName,
              num: o.seats,
              price: Number(o.price),
              seatClass: o.seatClassCode
            }
          })
        })), o.push({
          id: "S_BOOK_1_5",
          transferType: "TT",
          combinationType: u ? "goTrainBuyTicket" : c && 3 === s.length ? "threeSameTrainPlan" : c ? "sameTrainPlan" : "transfersResponse",
          price: s.reduce((function(t, e) {
            return t + Number(e.price || 0)
          }), 0),
          departureCityId: t[0].fromCityId,
          arrivalCityId: t[t.length - 1].toCityId,
          departureDate: wx.tcDate(t[0].fromDateTime).format("YYYY-MM-DD"),
          segments: m
        }), o
      } catch (t) {
        return []
      }
    }
  }
});