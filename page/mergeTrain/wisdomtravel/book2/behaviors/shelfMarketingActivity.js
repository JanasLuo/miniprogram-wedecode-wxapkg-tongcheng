require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (e[r] = i[r])
    }
    return e
  },
  i = require("../../common/js/api/common");
require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  data: {
    ancillaryActivities: [],
    bindingShelfs: [],
    showBindingShelfs: [],
    labelsForYdx: []
  },
  methods: {
    getSegmentsActivityNames: function() {
      return (this.data.ancillaryActivities || []).map((function(e) {
        return e.activityName || ""
      }))
    },
    getAncillaryActivities: function(e) {
      e = e || [], this.setData({
        ancillaryActivities: e
      })
    },
    uniqueBindingShelfs: function(e) {
      var t = [];
      return (e = e || []).forEach((function(e) {
        t.some((function(t) {
          return t.activityCode === e.activityCode
        })) || "9063" !== e.categoryType || t.push(e)
      })), t
    },
    getBindingMarketingActivityDetails: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, i) {
            return function r(n, a) {
              try {
                var s = t[n](a),
                  o = s.value
              } catch (e) {
                return void i(e)
              }
              return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var n, a, s, o, c, u, d, l, g, f, p, h, m, v, y, T;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = t.data.ancillaryActivities || [], a = t.uniqueBindingShelfs(n).map((function(e) {
                  return e.activityTag
                })), s = t.data.tempInfos || [], o = t.data.routes || [], c = t.data.planInfo || {}, u = t.data.trueUnionFlightFlag, d = t.data.passengers || [], !a.length || !t.data.bindingShelfs.length) {
                e.next = 14;
                break
              }
              return l = t.data.bindingShelfs || [], t.validateActivities(d, l), t.setData({
                bindingShelfs: l
              }), t.computePopupBindingShelfs(), t.computeYdxTitle(), e.abrupt("return");
            case 14:
              if (a && a.length) {
                e.next = 16;
                break
              }
              return e.abrupt("return");
            case 16:
              return g = (d || []).map((function(e) {
                return {
                  age: e.age,
                  birthday: e.birthday
                }
              })), f = c.totalPrice || 0, p = {
                routeType: u ? 5 : 4,
                checkedProductTypes: [],
                tempSerialNo: c.tempSerialId,
                passengers: g
              }, h = (o || []).map((function(e) {
                var t = (s || []).find((function(t) {
                    return t.routeNo === e.stageNo
                  })) || {},
                  i = e.seating || {},
                  r = t.cabin || {},
                  n = (i.baggageInfos || []).find((function(e) {
                    return 0 === e.passengerType && "1" === e.hasCheckBaggage
                  })),
                  a = {
                    baseRoomType: 1,
                    ticketPrice: r.clientManPrice || r.clientChildPrice,
                    ticketTax: r.childAirPortTax
                  };
                return n && n.baggage && (a.freeBaggageWeight = n.baggage), {
                  segmentExt: JSON.stringify(a),
                  arrAirport: e.toStation,
                  arrCityCode: e.toCityCode,
                  arrTerminal: e.toAirportTerminal,
                  depAirport: e.fromStation,
                  depCityCode: e.fromCityCode,
                  depTerminal: e.fromAirportTerminal,
                  supplierId: t.cabin && t.cabin.supplierId ? t.cabin.supplierId : "",
                  segmentIndex: e.stageNo,
                  segmentType: 1,
                  depAirportCode: e.fromStationCode || e.fromStation,
                  depTime: e.fromDateTime,
                  arrAirportCode: e.toStationCode || e.toStation,
                  arrTime: e.toDateTime,
                  carrier: e.airlineCode,
                  operatingCarrier: e.airlineCode,
                  marketingFlightNo: e.trafficNo,
                  cabin: e.seating && e.seating.cabinCode ? e.seating.cabinCode : "",
                  cabinGrade: e.seating && e.seating.cabinClass ? String(e.seating.cabinClass) : "",
                  ticketType: 1,
                  haveMeals: !1
                }
              })), m = {
                channel: 852,
                searchScene: 1,
                scope: 70,
                reqSource: 2,
                price: f,
                segments: h,
                paramExt: JSON.stringify(p),
                activityTags: a,
                checkPassengers: d.map((function(e) {
                  var i = e.pType ? t.getActivityPassType(e) : e.linkerType;
                  return {
                    id: e.id,
                    age: e.age,
                    sex: e.sex,
                    certNo: e.certNo,
                    linkerType: i
                  }
                }))
              }, e.next = 23, (0, i.getShelfBindingMarketingActivities)(m);
            case 23:
              v = e.sent, y = v && v.data || {}, T = y.productCategories || [], t.setData({
                bindingShelfs: T
              }), t.computePopupBindingShelfs(), t.computeYdxTitle();
            case 29:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getActivityPassType: function(e) {
      return 3 == e.pType && 3 != e.buyType || 4 == e.pType && 4 != e.buyType ? "1" : e.pType
    },
    validateActivities: function(e, t) {
      var i = this;
      (t || []).forEach((function(t) {
        (t.products || []).forEach((function(t) {
          var r = t.extendInfo;
          if (r) try {
            t.rulesValidPassengers = [];
            var n = JSON.parse(r),
              a = n && n.activityInfo || null;
            if (t.orderForm = n && n.orderForm ? Number(n.orderForm) : 2, !a) return void(t.rulesValidPassengers = e);
            if (1 !== a.issueType) return void(t.rulesValidPassengers = e);
            var s = (e || []).every((function(e) {
              if (1 === a.passengerTypeLimit) {
                var t = a.activityPassengerType || [],
                  r = e.pType ? i.getActivityPassType(e) : e.linkerType;
                if (!r) return !1;
                var n = "" + r == "1" ? "ADT" : "" + r == "2" ? "CHD" : "INF";
                if (!t.includes(n)) return !1
              }
              if (1 === a.certNoCodeFlag) {
                var s = a.certNoCodeLimit || [];
                if (!e.certNo) return !1;
                if (!s.length || s.every((function(t) {
                    return t !== e.certNo.substr(0, t.length)
                  }))) return !1
              }
              if (1 === a.genderFlag) {
                var o = a.genderLimit;
                if (0 !== o)
                  if (e.sex !== "" + o) return !1
              }
              if (1 === a.ageFlag) {
                var c = a.ageMinLimit,
                  u = a.ageMaxLimit;
                if (null != c)
                  if (e.age <= c) return !1;
                if (null != u)
                  if (e.age >= u) return !1
              }
              return !0
            }));
            t.rulesValidPassengers = s ? e : []
          } catch (e) {
            t.rulesValidPassengers = []
          } else t.rulesValidPassengers = e
        }))
      }))
    },
    computePopupBindingShelfs: function() {
      var e = this.data.bindingShelfs || [],
        i = [];
      e.forEach((function(e) {
        var r = (e.products || []).filter((function(e) {
          return e.rulesValidPassengers && e.rulesValidPassengers.length
        }));
        i.push(t({}, e, {
          products: r
        }))
      })), this.setData({
        showBindingShelfs: i
      })
    },
    computeYdxTitle: function() {
      var e = this.data.passengers || [],
        t = this.data.bindingShelfs || [],
        i = this.data.transferType;
      if (e && e.length) {
        if (t && t.length && ("TF" == i || "FT" == i || "FF" == i)) {
          var r = (t || []).reduce((function(e, t) {
            return (t.products || []).forEach((function(t) {
              var i = t.rulesValidPassengers || [];
              i && i.length && e.push(t)
            })), e
          }), []).map((function(e) {
            return e.productName
          }));
          this.setData({
            labelsForYdx: r
          })
        }
      } else this.setData({
        showYdxTitle: ""
      })
    },
    sortShelfLabels: function(e, t) {
      e = e || [];
      var i = this.data.labelsForYdx.concat(e);
      this.setData({
        showYdxTitle: i.join("、")
      })
    },
    expandBindingDesc: function(e) {
      var t = e.detail,
        i = t.index,
        r = t.id,
        n = this.data.showBindingShelfs || [],
        a = ((n[i] || {}).products || []).find((function(e) {
          return e.data === r
        })) || {};
      a && (a.showQi = !a.showQi, this.setData({
        showBindingShelfs: n
      }))
    },
    expandProductDesc: function(e) {
      var t = (e.detail || {}).serviceid,
        i = this.data.enjoyList || [],
        r = i.find((function(e) {
          return e.serviceId === t
        })) || {};
      r && (r.showQi = !r.showQi, this.setData({
        enjoyList: i
      }))
    }
  }
});