function e(e) {
  return {
    T: 1,
    F: 2,
    B: 3,
    I: 5
  } [e]
}

function t(e) {
  var t = e || {},
    r = t.transferType,
    n = t.is12306Split,
    i = t.multiFlag,
    a = t.bookType,
    o = (t.isEticket, t.isMultiSameTrain),
    s = t.isT_TG,
    u = t.routes,
    c = {
      TT: 1,
      TF: 2,
      TB: 3,
      FF: 4,
      FT: 10,
      BT: 11,
      TTT: 13,
      TI: 16,
      IT: 17
    } [r],
    d = !n;
  if (o) return n ? 1 : 15;
  var l = (u || []).some((function(e) {
    return 0 == (e.seating || {}).seats
  }));
  return s && "TTT" === r && l ? c = 18 : (i || 13 === c ? c = ["12306youxiang", "12306splitToCombine"].includes(a) || d ? 13 : 12 : n && (c = 5), c)
}

function r(t, r, n) {
  var i = void 0,
    a = void 0,
    o = t.seating,
    s = o.flag,
    u = o.maxToStation,
    c = o.maxToStationCode,
    d = o.maxToCity,
    l = o.maxToCityId,
    m = o.diffSequence,
    p = o.arrivalEndTime,
    f = o.payMoreMoney,
    T = o.departureStartTime,
    g = o.runTimeSpan,
    y = o.armyManPrice,
    h = o.chdPrice,
    C = o.stuPrice,
    S = o.downPrice,
    x = o.fromDateTime;
  return (2 == s || 3 == s) && (i = {
    flag: s,
    maxToStation: u,
    maxToStationCode: c,
    maxToCity: d,
    maxToCityId: l,
    diffSequence: m,
    arrivalEndTime: p,
    payMoreMoney: f,
    departureStartTime: T,
    runTimeSpan: g,
    fromDateTime: x || t.fromDateTime || ""
  }), (y || h || C || S) && (a = {
    armyManPrice: y,
    chdPrice: h,
    stuPrice: C,
    downPrice: S
  }), {
    longSegmentCode: t.trainCode,
    cardIn: t.pullInByIdCard,
    trainNo: t.trafficNo,
    runTime: t.runTimeSpan,
    remedyInfo: i ? JSON.stringify(i) : "",
    transitIndex: t.stageNo,
    fromCity: t.fromCity,
    fromCityId: t.fromCityId,
    toCityId: t.toCityId,
    toCity: t.toCity,
    type: e(t.routeType),
    startStation: t.fromStation,
    startStationCode: t.fromStationCode,
    endStation: t.toStation,
    endStationCode: t.toStationCode,
    startDateTime: t.fromDateTime,
    supplierTrafficNo: t.trafficNo,
    price: t.seating.price,
    supplierSerialNo: t.orderSerialNo || "",
    seatName: t.seating.seatName,
    seatClassCode: t.seating.seatClassCode,
    supportBerth: t.seating.berthSelectable || !1,
    endDateTime: t.toDateTime,
    bothTime: t.runTimeSpan,
    trainType: t.trainClass,
    sameTrainType: t.sameTrain || 4 == (t.seating || {}).flag ? 1 : 0,
    sameStationType: t.sameStationType || "0",
    discountedPrice: a ? JSON.stringify(a) : "",
    transferPlanId: r,
    itemId: n
  }
}

function n(e) {
  return e.every((function(e) {
    return "T" === e.routeType && !e.isYuYue
  })) && e.length && e.length < 4 && e.every((function(e) {
    return e.seating && function(e) {
      var t = getApp().globalData.hx_commonConfig_cache_hxPredictPriceType || [];
      return !!(t && t.length && e) && t.indexOf(e) > -1
    }(e.seating.chdSource)
  }))
}

function i(e, t) {
  var r = t || [];
  return !!(Array.isArray(e) && e.length && r.length) && e.some((function(e) {
    if (!e || "9049" != e.categoryType) return !1;
    var t = (e.extendInfo || {}).identificationCode;
    return r.includes(t)
  }))
}

function a(e, t) {
  var r = e.replace(/(\d{3})\d*(\d{4})/, "$1****$2"),
    n = t.find((function(t) {
      return t.contactPhone === r || t.contactPhone === e
    }));
  return n ? n.name : t[0].name
}

function o(e) {
  var t = e || {},
    r = t.priceData,
    n = t.coupon,
    i = t.mileDiscount,
    a = t.bookType,
    o = t.routeIndex,
    s = void 0 === o ? -1 : o,
    u = t.splitToMerge,
    c = void 0 !== u && u,
    d = t.isTTAndAllSameTrain,
    l = void 0 !== d && d,
    m = t.needInvalidData,
    p = void 0 !== m && m,
    f = t.loginPromition,
    T = {
      couponUseIndex: -1,
      ttMilesUseIndex: -1,
      maxPriceRouteIndex: -1,
      loginPromitionIndex: -1
    };
  if (!r || !r.length) return T;
  (c || l && "12306split" === a) && (a = "12306splitToMerge"), "12306split" !== a || l || (r = r.filter((function(e) {
    return Number(e.routeIndex) === Number(s)
  })) || []), s = Number(s || 1);
  var g = r.map((function(e, t) {
    var r = (e.data || []).reduce((function(e, t) {
        return t.pType ? Number(e) + Number(t.price) * Number(t.count) : Number(e)
      }), 0),
      n = "12306split" === a ? s + t : t + 1;
    return "T" !== e.transferType && (r = 0), {
      routeIndex: n,
      price: r
    }
  })).sort((function(e, t) {
    return t.price - e.price
  }));
  if (T.maxPriceRouteIndex = g[0].routeIndex, !n && !i && !f) return T;
  var y = [{
    price: n && n.price || 0,
    type: "COUPON",
    routeIndex: -1
  }, {
    price: i && i.discount || 0,
    type: "MILE",
    routeIndex: -1
  }, {
    price: Number(f && f.valuePrice) || 0,
    type: "LOGIN_PROMITION",
    routeIndex: -1
  }];
  y = y.sort((function(e, t) {
    return t.price - e.price
  }));
  for (var h = function(e) {
      var t = g[e];
      if (y.reduce((function(e, t) {
          return e + (-1 === t.routeIndex ? t.price : 0)
        }), 0) < t.price) return y.forEach((function(e) {
        e.routeIndex > 0 || (e.routeIndex = e.price > 0 ? t.routeIndex : -1, t.discountList || (t.discountList = []), t.discountList.push(e))
      })), "break";
      var r = t.price,
        n = !0,
        i = !1,
        a = void 0;
      try {
        for (var o, s = y[Symbol.iterator](); !(n = (o = s.next()).done); n = !0) {
          var u = o.value;
          u.price < r && -1 === u.routeIndex && (u.routeIndex = u.price > 0 ? t.routeIndex : -1, t.discountList || (t.discountList = []), t.discountList.push(u), r -= u.price)
        }
      } catch (e) {
        i = !0, a = e
      } finally {
        try {
          !n && s.return && s.return()
        } finally {
          if (i) throw a
        }
      }
    }, C = 0; C < g.length; C++) {
    if ("break" === h(C)) break
  }
  return !y.find((function(e) {
    return e.price > 0 && -1 === e.routeIndex
  })) || p ? (y.forEach((function(e) {
    "COUPON" === e.type ? T.couponUseIndex = e.routeIndex : "MILE" === e.type ? T.ttMilesUseIndex = e.routeIndex : "LOGIN_PROMITION" === e.type && (T.loginPromitionIndex = e.routeIndex)
  })), T) : void 0
}
require("../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.computeGuideUserRights = void 0;
var s = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t];
    for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
  }
  return e
};
exports.handleShelfAddValue = function(e) {
  var t = ["HX-WECHAT-CX-HX-DDTX-P5", "HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"],
    r = {},
    n = e.passengers,
    i = e.is12306Split,
    a = e.routeIndex,
    o = e.allAddValue,
    u = e.filterCancel,
    c = [];
  return o.forEach((function(e) {
    if (!(e && e.isCancelChoose && u)) {
      var o = e.orderForm,
        d = e.segmentKeys,
        l = e.num || 1;
      !e.num && o >= 2 && (l = n.length);
      var m = [],
        p = t.includes(e.shelfCode),
        f = e.shelfCode + "_" + e.routeIndex;
      !p || f in r || (r[f] = 0);
      for (var T = r[f] || 0, g = T + l; g > T; T++) m.push({
        passengerIndex: T,
        quantity: 1
      });
      "9007" == e.categoryType && (m = e.passengerQuantities), p && (r[f] = g), e.routeIndex ? c.push(s({}, e, {
        passengerQuantities: m
      })) : Array.isArray(d) ? d.forEach((function(t) {
        i && t.segmentIndex != a || c.push(s({}, e, {
          passengerQuantities: m,
          routeIndex: t.segmentIndex,
          num: l
        }))
      })) : c.push(s({}, e, {
        passengerQuantities: m,
        routeIndex: -1,
        num: l
      }))
    }
  })), c
}, exports.getProductType = t, exports.handleOrderProgress = function(e) {
  var t = e.routes,
    r = e.is12306Split,
    n = e.routeIndex,
    a = e.passengers,
    o = e.isTTAndAllSameTrain,
    u = e.isTI,
    d = e.splitToMergeFalg,
    l = e.allAddValue,
    m = e.stpBlockCodeList;
  d && (r = !0), l && d && i(l, m) && (r = !1, d = !1);
  var p = r ? n - 1 : 0,
    f = r ? o ? p + 1 : p : t.length - 1,
    T = a.map((function(e) {
      return e.name + (u ? "" : (2 == e.pType ? "(儿童)" : "") + (4 == e.buyType ? "(残军)" : ""))
    })).join("，"),
    g = {
      routeType: t[p].routeType,
      fromStation: t[p].fromStation,
      toStation: t[f].toStation,
      fromDateText: (0, c.formatDate)(t[p].fromDateTime, "YYYY年MM月DD日 hh:mm"),
      passengerText: T,
      splitToMergeFalg: d,
      is12306SplitForceBan: !r
    };
  d && r && (g.orderList = t.map((function(e, r) {
    return {
      routeIndex: e.stageNo,
      routeType: e.routeType,
      fromStation: e.fromStation,
      toStation: e.toStation,
      price: Number((e.seating || {}).price || 0),
      fromDateText: (0, c.formatDate)(e.fromDateTime, "MM-DD hh:mm"),
      passengerText: T,
      last: r === t.length - 1
    }
  })));
  var y = function(e, t) {
    return "I" === e[t].routeType ? [e[t].fromStation.replace("机场", "") + "机场", e[t].toStation.replace("机场", "") + "机场"] : [e[t].fromStation, e[t].toStation]
  };
  if (u) {
    var h = y(t, p),
      C = y(t, f),
      S = {
        fromStation: h[0],
        toStation: h[1],
        fromStation2: C[0],
        toStation2: C[1]
      };
    return s({}, g, S)
  }
  return g
}, exports.handleBookOrderParams = function(o) {
  var u = o.routeIndex,
    c = o.is12306Split,
    d = o.bookType,
    l = o.routes,
    p = o.phone,
    f = o.loginInfo,
    T = o.refId,
    g = o.planCode,
    y = o.multiFlag,
    h = o.crossrequestid,
    C = o.chooseSameBox,
    S = o.choosedSeats,
    x = o.selectedWo,
    I = o.chooseEleSeat,
    v = o.passengers,
    N = o.transferType,
    b = o.allAddValue,
    P = o.flightActiveList,
    A = o.tempInfos,
    D = o.packageProduct,
    F = o.outRefid,
    _ = o.registerMembers,
    O = o.promotionsList,
    M = o.mileRules,
    E = o.tfCashBackInfo,
    k = o.bindingAncilaryActivities,
    w = o.originLinkTracfficInfo,
    B = o.disclaimer,
    R = o.isEticket,
    L = o.TFdeductInfo,
    q = o.isNoTicketContinue,
    U = o.ffDeductInfo,
    H = o.useTTMiles,
    X = o.isMultiSameTrain,
    j = o.threeSameTrain,
    V = o.forderid,
    z = o.busSeatingSign,
    G = o.busRouteId,
    Y = o.planId,
    K = o.itemId,
    Q = o.subType,
    J = o.trafficType,
    W = o.relateRecallInfoList,
    $ = o.supportBook2UserRights,
    Z = o.iflightSeatProduct,
    ee = o.email,
    te = o.dynamicPackage,
    re = o.splitToMergeFalg,
    ne = o.saleModel,
    ie = o.flightProductSystem,
    ae = o.showMailInput,
    oe = o.channelCode,
    se = (o.packageProductType, o.ifilightActiveList),
    ue = o.loginPromition,
    ce = o.inrefid,
    de = o.grabDeadlineValue,
    le = o.useNoPassPay,
    me = o.noPasswordPayEligible,
    pe = o.stpBlockCodeList,
    fe = o.planInfo,
    Te = n(l),
    ge = {
      1: (b || []).some((function(e) {
        return 1 == e.routeIndex && e.acceptOtherSeat
      })),
      2: (b || []).some((function(e) {
        return 2 == e.routeIndex && e.acceptOtherSeat
      })),
      3: (b || []).some((function(e) {
        return 3 == e.routeIndex && e.acceptOtherSeat
      })),
      4: (b || []).some((function(e) {
        return 4 == e.routeIndex && e.acceptOtherSeat
      }))
    },
    ye = o.policyholder,
    he = o.couponList;
  ye = ye || {};
  var Ce = he.filter((function(e) {
    return "CASH" !== e.goodsType
  }));
  "M" == ye.gender && (ye.gender = 1), "F" == ye.gender && (ye.gender = 0);
  var Se = "FF" == N,
    xe = "FT" === N || "TF" === N,
    Ie = ["TI", "IT"].includes(N),
    ve = l && l.some((function(e) {
      return "T" == e.routeType
    })),
    Ne = t({
      transferType: N,
      is12306Split: c,
      multiFlag: y,
      bookType: d,
      isEticket: R,
      isMultiSameTrain: X,
      isT_TG: de > 0,
      routes: l
    }),
    be = [],
    Pe = [];
  c && (X ? l.forEach((function(e) {
    e.stageNo == u - 0 + 1 || e.stageNo == u ? Pe.push(e) : be.push(e)
  })) : l.forEach((function(e) {
    e.stageNo == u ? Pe.push(e) : be.push(e)
  })));
  var Ae = xe && m.trainStore.getStore("BOOK15_FTPRODUCTS"),
    De = xe && m.trainStore.getStore("BOOK15_FTPRODUCTS_REQUEST"),
    Fe = function(e) {
      var t = [];
      return e && Array.isArray(e) ? (e.forEach((function(e) {
        "string" == typeof e ? t.push(e) : b && b.forEach((function(r) {
          r.skuCode === e.skuCode && r.routeIndex === e.routeIndex && t.push(e)
        }))
      })), t) : t
    },
    _e = (Pe && Pe.length ? Pe : l).map((function(t, r) {
      var n = 0;
      "prebook" === d && t.isYuYue || fe && fe.isHxYuYue ? n = 3 : 0 == t.seating.seats && (n = 2);
      var i = "T" === t.routeType ? function(e) {
          var t = e.fromStation,
            r = e.fromStationCode,
            n = e.fromCityId,
            i = e.fromTime,
            a = e.fromDateTime,
            o = e.toStation,
            u = e.toStationCode,
            c = e.toCityId,
            d = e.toTime,
            l = e.toDateTime,
            m = e.seating,
            p = m.flag,
            f = m.maxToStation,
            T = m.maxToStationCode,
            g = m.maxToCity,
            y = m.maxToCityId,
            h = m.diffSequence,
            C = m.arrivalEndTime,
            S = m.payMoreMoney,
            x = m.departureStartTime,
            I = m.runTimeSpan,
            v = {},
            N = {},
            b = !1;
          if (2 == p) b = !0, v = {
            toStation: f,
            toStationCode: T,
            toCity: g,
            toCityId: y,
            toTime: C,
            runTimeSpan: I
          }, N = {
            extendStationName: o,
            extendCityId: c,
            extendNumber: h,
            extendToTime: d,
            extendToDate: (l && l.split(" ")[0] || "").replace(/-/g, ""),
            extendPrice: S,
            extendStationCode: u
          };
          else if (3 == p) {
            b = !0, v = {
              fromStation: f,
              fromStationCode: T,
              fromCity: g,
              fromCityId: y,
              fromTime: x,
              runTimeSpan: I
            }, N = {
              forwardStationName: t,
              forwardCityId: n,
              forwardNumber: h,
              forwardStartTime: i,
              forwardStartDate: (a && a.split(" ")[0] || "").replace(/-/g, ""),
              forwardPrice: S,
              forwardStationCode: r
            }
          }
          return b ? s({}, v, N) : null
        }(t) : "",
        a = {
          cardIn: t.pullInByIdCard,
          selfSelect: 0,
          collectIndex: t.stageNo,
          type: e(t.routeType),
          fromCityId: t.fromCityId || 0,
          toCityId: t.toCityId || 0,
          fromCity: t.fromCity,
          toCity: t.toCity,
          price: t.seating.price,
          seats: t.seating.seats,
          seatName: t.seating.seatName,
          supportBerth: t.seating.berthSelectable || !1,
          seatCode: t.seating.seatCode,
          seatClassCode: t.seating.seatClassCode,
          fromStation: t.fromStation,
          fromStationCode: t.fromStationCode,
          toStation: t.toStation,
          toStationCode: t.toStationCode,
          trainDate: t.trainDate,
          trainNo: t.trafficNo,
          fromTime: t.fromTime,
          toTime: t.toTime,
          runTimeSpan: t.runTimeSpan,
          chooseSeats: "",
          beginSaleTime: t.saleDateTime || "",
          trainOrderType: n,
          trainExtOrderType: i ? 1 : 0,
          trainType: t.trainClass
        };
      if (2 === n && (a.grabCloseMins = de || 0), t.sameStationType && (a.sameStationType = t.sameStationType), "F" == t.routeType && (a.giveMileage = !t.seating.doNotReturnMileage), "B" == t.routeType && (a.scheduleId = t.scheduleId, a.trainSign = z, a.routeId = G, a.scheduleNo = t.scheduleNo, a.serviceFee = t.serviceChargePrice || t.serviceFee || 0), i && Object.assign(a, i), "T" === t.routeType) {
        var o = Pe && Pe.length ? X ? t.stageNo - 1 : u - 1 : r,
          l = Fe(S && S[o]),
          m = Fe(x && x[o]),
          p = Fe(I && I[o]),
          f = Fe(C && C[o]);
        if (l && l.length) a.chooseSeats = l.join("");
        else if (m && m.length) {
          a.customizeType = 7;
          var T = !1,
            g = [0, 0, 0],
            y = {
              3: 1,
              2: 2,
              1: 3
            };
          t.seating.berthSelectable && (a.customizeType = -2, T = !0);
          var h = [{
              name: "上铺",
              value: 1
            }, {
              name: "中铺",
              value: 2
            }, {
              name: "下铺",
              value: 3
            }],
            P = [];
          m.forEach((function(e) {
            if (e.routeIndex == t.stageNo && e.num) {
              var r = h.find((function(t) {
                return e.productName.indexOf(t.name) > -1
              }));
              if (r)
                if (T) {
                  var n = y[r.value] || -1;
                  n > -1 && (g[n - 1] = e.num)
                } else P.push(r.value + "/" + e.num)
            }
          })), a.customizeContent = T ? g.join("") : P.join("|")
        } else if (p && p.length)
          if (v.length > 1) a.customizeType = 1;
          else {
            a.customizeType = 9;
            var D = [{
                name: "靠窗",
                value: 1
              }, {
                name: "过道",
                value: 2
              }],
              F = [];
            p.forEach((function(e) {
              if (e.routeIndex == t.stageNo && e.num) {
                var r = D.find((function(t) {
                  return e.productName.indexOf(t.name) > -1
                }));
                r && F.push(r.value + "/" + e.num)
              }
            })), a.customizeContent = F.join("|")
          } f && f.length && (a.customizeType = m && m.length ? 11 : 10);
        var _ = (b || []).find((function(e) {
          var r = c ? u - 0 : t.stageNo;
          return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode && e.routeIndex - 0 === r
        }));
        _ && _._choosedCarriage && _._choosedCarriage.length && (a.customizedInfo = [{
          customizedType: 2,
          customizedContent: _._choosedCarriage.map((function(e) {
            return e.carriageNo
          })).join(","),
          priority: 0
        }]), a.acceptOtherSeat = ge[t.stageNo] ? 1 : 0, a.preTrainType = t.sameTrain || 4 == (t.seating || {}).flag ? 1 : 0, Ie && (a.fromCityCode = t.fromCityCode, a.arriveCityCode = t.toCityCode)
      }
      if ("F" === t.routeType || "I" === t.routeType) {
        a.departureAirportCode = t.fromStationCode, a.departureAirportShortName = t.fromStationShortName, a.arriveAirportCode = t.toStationCode, a.arriveAirportShortName = t.toStationShortName, a.airCompanyCode = t.airlineCode, a.airCompanyName = t.airlineShortName, a.airFlightNo = t.trafficNo, a.departureTime = t.fromDateTime, a.arrivalTime = t.toDateTime, a.boardPoint = t.fromAirportTerminal || "", a.offPoint = t.toAirportTerminal || "", a.offPoint = t.toAirportTerminal || "", a.mfg = t.meal;
        var O = ["TI", "IT", "FF"].includes(N) ? A.find((function(e) {
            return e.routeNo === t.stageNo
          })) : A[0],
          M = O.cabin;
        a.serviceFee = 0, a.airOilTax = M.airOilTax, a.childAirOilTax = M.childAirOilTax, a.airPortTax = M.airPortTax, a.childAirPortTax = M.childAirPortTax, a.isShare = t.isCodeShareFlight, a.shareFlightNo = t.operateFlight && t.operateFlight.flightNo || "", a.shareCompanyCode = t.operateFlight && t.operateFlight.airlineCode || "", a.flyLength = t.runTimeSpan, a.roomDes = t.seating.cabinDescription, a.manTicketPrice = M.clientManPrice, a.childTicketPrice = M.clientChildPrice, a.babyTicketPrice = M.clientBabyPrice, a.flightTempSerialNo = O.serialNo, a.phoenixRuleId = M.fareRuleId || "", a.policy = M.flightAgreementType || "", a.seating = {
          ownerType: t.seating.ownerType,
          cabinClass: t.seating.cabinClass,
          cabinCode: t.seating.cabinCode
        }, Ie && (a.manTax = M.airTaxPirce, a.departureTime = t.depDateTimeGmt8, a.arrivalTime = t.arrDateTimeGmt8, a.localDepartureTime = t.fromDateTime, a.localArrivalTime = t.toDateTime, a.childTax = M.chdAirTaxPirce, a.babyTax = M.infAirTaxPirce, a.trainSign = (Z || {}).fr2Key + "&HX&" + t.flightId), xe && De && (a.flightProducts = De)
      }
      return (Se || xe || Ie) && (a.fromCityCode = t.fromCityCode, a.arriveCityCode = t.toCityCode), a
    })),
    Oe = {
      1: 1,
      5: 2,
      3: 4,
      4: 3,
      6: 5,
      0: 6,
      7: 20,
      8: 19,
      9: 18
    },
    Me = getApp() || {};
  Me.globalData.train = Me.globalData.train || {};
  var Ee = Me.globalData || {},
    ke = {
      disclaimer: B,
      isCareMode: (Me.globalData.train || {}).isCareMode ? 1 : 0,
      DESK_AB: "A",
      appid: "wx336dcaf6a1ecf632",
      wxappscene: Ee.scene || "",
      wallet: Ee.wallet || "",
      planId: Y || "",
      relateRecallInfoList: W,
      bc: {
        "12306split": "12306",
        "12306splitToCombine": "12306",
        "12306youxiang": "12306",
        fast: "FAST",
        normal: "DESK"
      } [d],
      bcc: oe || "",
      inRefid: ce
    },
    we = 0;
  ("080004" == g || "080005" == g) && (ke.isCareMode = 1), q && (ke.surplusContinue = 1), "FF" == N && (2 == ie && (ke.orderSaleType = ne), ke.packageProduct = D && D.length ? D.join(",") : "", ke.dynamicPackage = !0 === te, ke.productPins = l.map((function(e) {
    return e.pin
  })).filter((function(e) {
    return e
  })).join(","));
  var Be = {
    acceptNoSeat: _e.find((function(e) {
      return "无座" === e.seatName
    })) ? 1 : 0,
    startPlace: c ? Pe[0].fromStation : l[0].fromStation,
    endPlace: c ? Pe[Pe.length - 1].toStation : l[l.length - 1].toStation,
    city: c ? Pe[0].fromCity : l[0].fromCity,
    cityd: c ? Pe[Pe.length - 1].toCity : l[l.length - 1].toCity,
    contactName: a(p, v),
    contactPhone: p,
    contactUsername: f && f.username || "",
    accountName: f && f.accountName || "",
    contactUserpwd: f && f.password || "",
    crossrequestid: h || "",
    refId: "undefined" == T ? "" : T,
    planCode: g,
    details: _e,
    passengers: v.map((function(e) {
      var t;
      t = Se ? e.certType : Oe[e.cardType];
      var r = {
        passengerName: e.name,
        passengerType: 1 == e.buyType ? 1 : e.pType,
        certificateNo: e.cardNo,
        certificateType: t,
        birthDay: e.birthday.split(" ")[0],
        gender: e.sex,
        age: e.age,
        source: e.is12306 ? "12306" : "TC",
        uniqueId: e.Lid || "",
        mobileNo: e.contactPhone || e.mobile,
        accountOwner: e.IsAccountOwner
      };
      return r.nationality = e.nationality || "", r.nationalCode = e.nationalityCode || "", 1 !== t && 2 !== t && 20 !== t && (r.nationalCode = e.nationalityCode || "CN"), ve && (r.certActiveTime = e.certActiveTimeStr || ""), Se && (r.surname = e.englishXin || "", r.givenNames = e.englishMing || "", r.certActiveTime = ((e.listNos || []).find((function(t) {
        return t.certType == e.certType
      })) || {}).certActiveTime || "", r.nationality = e.nationality, r.nationalCode = e.nationalCode), Ie && (r.certActiveTime = e.certActiveTimeStr || ((e.listNos || []).find((function(t) {
        return t.certType == e.certType
      })) || {}).certActiveTime || "", r.surname = e.surname, r.givenNames = e.givenName, r.nationality = e.nationality, r.nationalCode = e.nationalityCode, e.flightCard && e.flightCard.cardType && (e.flightCard.cardType = Oe[e.flightCard.cardType]), r.others = [e.flightCard]), e.status && (r.status = e.status), (Se || xe) && (r.student = e.tags && (e.tags.indexOf("0") > -1 || e.tags.indexOf(0) > -1), isNaN(r.passengerType) || 1 !== Number(r.passengerType) || we++), r
    })),
    productType: Ne,
    policyholder: ye || {},
    transferOrder: !c || y || X ? {} : r(be[0], Y, K),
    transfers: y || X ? be.map((function(e) {
      return r(e, Y, K)
    })) : w ? [r(w, Y, K)] : [],
    unionPay: 0,
    currencyType: "",
    exchangeRate: "",
    clientType: 1,
    cardInfos: Ce && Ce.map((function(e) {
      var t = {
        routeIndex: e.segmentIndex,
        goodsSerialNo: e.voucherCode,
        price: e.price,
        category: e.goodsType,
        growBusiness: [0],
        goodsName: e.typeName
      };
      return (Se || xe || Ie) && (t.packageProduct = D && D.length ? D.join(",") : "", t.dynamicPackage = !0 === te), "FF" == N && 2 == ie && (t.orderSaleType = ne), t
    })) || [],
    shelfSkus: b.filter((function(e) {
      return !e.custom
    })).map((function(e) {
      return {
        routeIndex: e.routeIndex || -1,
        shelfCode: e.shelfCode,
        productCode: e.spuCode,
        skuCode: e.skuCode,
        salePrice: e.salePrice,
        data: e.data,
        useExtJson: e.useExtJson || "",
        categoryType: e.categoryType,
        productName: e.productName,
        orderForm: e.orderForm,
        quantity: e.num || 1,
        passengerQuantities: e.passengerQuantities,
        extendInfo: {
          attach12306: (e.extendInfo || {}).attach12306
        }
      }
    })),
    outRefid: F,
    appendParam: ke,
    ffPasVersion: Se ? 1 : 0
  };
  if (["FF", "TF", "FT"].includes(N) && _ && _.length && (Be.registerMembers = _), ["FF", "TF", "FT"].includes(N) && A && A.length && A.forEach((function(e) {
      e.cabin && e.cabin.reduceAmount && Be.cardInfos.push({
        price: e.cabin && e.cabin.reduceAmount || 0,
        category: "FLIGHT_DEDUCT",
        goodsName: "机票立减",
        routeIndex: e.routeNo
      })
    })), ["FF", "TF", "FT"].includes(N) && M.milePrice && (M.type = 0, M.routeIndex = "TF" === N ? 2 : 1, Be.mileages = [M]), H && H.discount && H.routeIndex > 0 && (["TT", "TTT"].includes(N) || $) && (Be.mileages || (Be.mileages = []), Be.mileages.push({
      routeIndex: H.routeIndex,
      type: 0,
      mileage: H.useMiles,
      ruleId: H.code,
      mileageAmount: H.discount,
      mileageScale: H.proportion,
      scaleMileage: H.proportionMileage,
      scalePrice: H.proportionPrice
    })), "FF" == N || xe || Ie) {
    var Re = O && O.filter((function(e) {
        return e.checked
      })) || [],
      Le = [],
      qe = he.filter((function(e) {
        return "CASH" == e.goodsType
      }));
    Ae && Ae.map((function(e) {
      Le.push({
        code: e.code,
        name: e.tag,
        type: "ACT001"
      })
    }));
    var Ue = P && P.filter((function(e) {
      return e.flightActive && e.checked
    })) || [];
    Ue && Ue.length && Re.push.apply(Re, function(e) {
      if (Array.isArray(e)) {
        for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
        return r
      }
      return Array.from(e)
    }(Ue)), Re.map((function(e) {
      Le.push({
        code: e.code,
        name: e.tag,
        type: "ACT002",
        promotionSign: e.promotionSign
      })
    })), Ie && se && se.length && se.map((function(e) {
      e && e.discountPrice > 0 && Le.push({
        code: e.code,
        name: e.actOuterTitle,
        type: "ACT006",
        amount: e.discountPrice,
        promotionSign: e.promotionSign
      })
    })), qe.map((function(e) {
      "CASH" == e.goodsType && Le.push({
        code: e.voucherCode,
        name: e.typeName,
        type: "ACT003",
        amount: e.backPrice
      })
    })), xe && E && E.amount && Le.push({
      code: E.code,
      name: E.name,
      type: E.type,
      amount: E.amount
    }), Be.activitys = Le
  }
  if (ue && ue.promotionSign) {
    var He = Be.activitys || [];
    He.push({
      code: ue.code,
      name: ue.labelName,
      type: "ACT007",
      promotionSign: ue.promotionSign,
      routeIndex: ue.routeIndex,
      amount: Number(ue.valuePrice) || 0
    }), Be.activitys = He
  }
  if ("TT" === N && w && w.orderSerialNo && (Be.orderTags = ["101"]), "TTT" === N && (Be.orderTags = j ? ["107"] : ["105"]), "TTT" !== N && "TT" !== N || X || (Be.splitToMergeFalg = re && !i(b, pe)), X && c && (Be.orderTags = ["106"]), ["TF", "FT"].indexOf(N) > -1 && L && L.deduction && (Be.orderTags = ["103"], Be.comments = [{
      title: L.labelPrefix + "¥" + L.deduction * we,
      comment: L.deductRemark,
      bizType: "2",
      segmentSequence: N.indexOf("F") + 1
    }]), "FF" == N && U && U.deduction && (Be.comments = l.map((function(e) {
      var t = ((e || {}).seating || {}).deductInfo || {};
      return {
        title: t.labelPrefix + "¥" + t.deduction * we,
        comment: U.deductRemark,
        bizType: "3",
        segmentSequence: e.stageNo
      }
    }))), ["TF", "FT"].includes(N) && V && (Be.orderTags = ["201"], Be.originalOrderNo = V), k && k.length) {
    var Xe = function(e, t) {
      return (e || []).reduce((function(e, t) {
        return "9063" !== t.categoryType || (t.products || []).forEach((function(t) {
          t.rulesValidPassengers && t.rulesValidPassengers.length && e.push(t)
        })), e
      }), []).map((function(e) {
        var r = (e.rulesValidPassengers || []).map((function(e) {
          return {
            passengerIndex: t.findIndex((function(t) {
              return t.certNo === e.certNo
            })),
            quantity: 1
          }
        }));
        return {
          routeIndex: e.routeIndex || -1,
          shelfCode: e.shelfCode,
          productCode: e.spuCode,
          skuCode: e.skuCode,
          salePrice: e.salePrice,
          data: e.data,
          useExtJson: e.useExtJson || "",
          categoryType: e.ancillaryProductDetail && e.ancillaryProductDetail.categoryType || void 0,
          productName: e.productName,
          orderForm: 2,
          quantity: r.length,
          passengerQuantities: r
        }
      }))
    }(k, v);
    Xe && Xe.length && (Be.shelfSkus = Be.shelfSkus.concat(Xe))
  }
  "FF" === N && (Be.orderTags = Be.orderTags || [], Be.orderTags.push("207"));
  var je = {
    "TT+": "113",
    "T+T": "113",
    "T+T+": "110",
    "TT_T+": "111",
    "T+_TT": "111",
    T_TT: "112",
    TT_T: "112"
  };
  je[J] && (Be.orderTags = Be.orderTags || [], !Be.orderTags.find((function(e) {
    return e === je[J]
  })) && Be.orderTags.push(je[J])), (Ie || ae) && (Be.email = ee), Te && (Be.frontUseChildrenForecastPriceFlag = 1), Be && !Be.sessionId && (Be.sessionId = getApp().globalData.hx_shelf_sessionId);
  var Ve = {
    TT_SAME_TRAIN: "108",
    TT_BUY_MORE: "109",
    TT_B_S: "114",
    TT_B_B: "115",
    TT_S_S: "116",
    TT_BASE_B: "122",
    TT_B_BASE: "122",
    TT_BASE_G: "123",
    TTT_BASE_B_B: "124",
    TTT_B_B_BASE: "124"
  };
  return Ve[Q] && (Be.orderTags = Be.orderTags || [], "124" === Ve[Q] ? Be.orderTags = ["124"] : Be.orderTags.push(Ve[Q])), le && (Be.payMethod = 1), ("TT" === N || "TTT" === N) && (Be.pwdFreeDeductAuth = !!me), Be
}, exports.handleConflictParams = function(r) {
  var n = r.routeIndex,
    i = r.is12306Split,
    o = r.routes,
    s = r.passengers,
    u = r.multiFlag,
    c = r.transferType,
    d = r.phone,
    l = r.loginInfo,
    m = r.isTTAndAllSameTrain,
    p = (r.planInfo, r.grabDeadlineValue),
    f = i ? m ? [o[n - 1], o[n - 0]] : [o[n - 1]] : o,
    T = {
      M: "1",
      F: "0"
    };
  return {
    startPlace: f[0].fromStation,
    endPlace: f[f.length - 1].toStation,
    startCity: f[0].fromCity,
    endCity: f[f.length - 1].toCity,
    orderType: t({
      transferType: c,
      is12306Split: i,
      multiFlag: u,
      isMultiSameTrain: m,
      isT_TG: p > 0,
      routes: f
    }),
    isGrabOrder: f.some((function(e) {
      return 0 === Number((e.seating || {}).seats)
    })),
    contactName: d && a(d, s),
    contactPhone: d || "",
    account: l && l.username || "",
    segments: f.map((function(t) {
      var r = {
        segmentIndex: t.stageNo,
        segmentType: e(t.routeType),
        fromCity: t.fromCity,
        fromCityId: t.fromCityId,
        toCity: t.toCity,
        toCityId: t.toCityId
      };
      if ("T" === t.routeType) {
        if (r.trainSegment = {
            trainNo: t.trafficNo,
            trainDate: t.trainDate,
            fromStation: t.fromStation,
            fromStationCode: t.fromStationCode,
            toStation: t.toStation,
            toStationCode: t.toStationCode,
            fromTime: t.fromTime,
            toTime: t.toTime,
            runTimeSpan: t.runTimeSpan,
            seatName: t.seating.seatName,
            seatClassCode: t.seating.seatClassCode
          }, t.seating && (3 == t.seating.flag || 2 == t.seating.flag)) {
          var n = (t.seating.fromDateTime || t.fromDateTime || "").split(" ")[0].replace(/-/g, "");
          r.moreBuyTrainSegment = {
            fromStationCode: 3 == t.seating.flag ? t.seating.maxToStationCode : r.trainSegment.fromStationCode,
            toStationCode: 2 == t.seating.flag ? t.seating.maxToStationCode : r.trainSegment.toStationCode,
            trainDate: n,
            trainNo: r.trainSegment.trainNo,
            runTimeSpan: t.seating.runTimeSpan,
            fromTime: 3 == t.seating.flag ? t.seating.departureStartTime : r.trainSegment.fromTime,
            toTime: 2 == t.seating.flag ? t.seating.arrivalEndTime : r.trainSegment.toTime
          }
        }
      } else "B" === t.routeType ? r.busSegment = {
        scheduleNo: t.scheduleNo,
        scheduleId: t.scheduleId,
        fromStation: t.fromStation,
        toStation: t.toStation,
        departureTime: t.fromDateTime,
        arrivalTime: t.toDateTime
      } : ("F" === t.routeType || "I" === t.routeType) && (r.flightSegment = {
        airFlightNo: t.trafficNo,
        departureAirportCode: t.fromStationCode,
        arriveAirportCode: t.toStationCode,
        departureTime: t.fromDateTime,
        arrivalTime: t.toDateTime
      });
      return r
    })),
    passengers: s.map((function(e) {
      var t = {
        passengerName: (e = e || {}).name,
        passengerType: 1 == e.buyType ? 1 : e.pType,
        certificateNo: e.cardNo,
        certificateType: e.cardType,
        birthDay: e.birthday.split(" ")[0],
        gender: T[e.sex] || e.sex,
        age: e.age,
        source: e.is12306 ? "12306" : "TC",
        uniqueId: e.Lid || "",
        email: e.contactEmail || "",
        certActiveTime: e.certActiveTimeStr || "",
        national: e.nationality || "",
        nationalCode: e.nationalityCode || "",
        mobileNo: e.contactPhone
      };
      return "FF" == c && (t.certificateType = e.certType, t.surname = e.englishXin || "", t.givenNames = e.englishMing || "", t.certActiveTime = ((e.listNos || []).find((function(t) {
        return t.certType == e.certType
      })) || {}).certActiveTime || "", t.nationality = e.nationality || "", t.nationalCode = e.nationalCode || ""), t
    }))
  }
}, exports.handleDataValidation = function(e) {
  var t = e.passengers,
    r = e.phone,
    n = e.transferType,
    i = e.multiPersonPurchaseConfig,
    a = e.isTdEticket,
    o = e.multiFlag,
    s = e.email,
    u = e.showMailInput,
    c = ["TT", "TTT"].indexOf(n) > -1,
    l = ["TI", "IT"].includes(n);
  if (0 === t.length) return (0, d.toast)("请先选择乘客"), {
    result: !1,
    type: "other"
  };
  if (("FF" == n || l) && t.length > 9) return (0, d.toast)("最多只能添加9名乘客！"), {
    result: !1,
    type: "other"
  };
  if ("FF" != n) {
    if (["TF", "FT", "TB", "BT"].indexOf(n) > -1 && t.length > i.trainOtherNum) return (0, d.toast)("最多只能添加" + i.trainOtherNum + "名乘客！"), {
      result: !1,
      type: "other"
    };
    if (c && o && a && t.length > i.threeTrainKpNum) return (0, d.toast)("最多只能添加" + i.threeTrainKpNum + "名乘客！"), {
      result: !1,
      type: "other"
    };
    var m = a ? i.trainNumEticket : i.trainNum12306;
    if (c && t.length > m) return (0, d.toast)("最多只能添加" + m + "名乘客！"), {
      result: !1,
      type: "other"
    };
    if (c && ! function(e) {
        var t = e.passengers,
          r = e.routes,
          n = (e.loginInfo, e.bookType),
          i = e.passengerComponent,
          a = function(e, t, r) {
            r ? f.default.showAlert("因行程方案跨天，乘客[" + e.name + "]" + t.msg, "知道了", null) : f.default.showConfirmMsg({
              title: "温馨提示",
              msg: "乘客[" + e.name + "]" + t.msg,
              cancelText: t.cancelText,
              confirmText: t.confirmText
            }, (function(e) {
              e && i.addPassenger()
            }))
          };
        if (Array.isArray(r)) {
          var o = (r[0] || {}).fromDateTime || new Date,
            s = (r[1] || {}).fromDateTime || new Date,
            u = t.find((function(e) {
              return e._age = (0, d.getAgeNumberNew)(e.birthday, o), "12306split" !== n ? (e._age2 = (0, d.getAgeNumberNew)(e.birthday, s), e._age > 14 && e._age2 > 14 && "2" == e.pType) : e._age > 14 && "2" == e.pType
            })),
            c = t.find((function(e) {
              return e._age = (0, d.getAgeNumberNew)(e.birthday, o), "12306split" !== n ? (e._age2 = (0, d.getAgeNumberNew)(e.birthday, s), e._age <= 14 && e._age2 <= 14 && "1" == e.pType) : e._age <= 14 && "1" == e.pType
            })),
            l = t.find((function(e) {
              return e._age = (0, d.getAgeNumberNew)(e.birthday, o), "12306split" !== n && (e._age2 = (0, d.getAgeNumberNew)(e.birthday, s), e._age2 > 14 && e._age <= 14 || e._age2 <= 14 && e._age > 14)
            }));
          return l ? void a(l, {
            msg: "当前的乘客类型只适用部分路段，建议分开下单或更换方案。",
            confirmText: "知道了"
          }, !0) : u ? void a(u, {
            msg: "已满14周岁，不支持购买儿童票，请更改乘客类型为成人票后，继续下单。",
            cancelText: "取消",
            confirmText: "去修改"
          }) : !c || void a(c, {
            msg: "未满14周岁，须购买儿童票，请更改乘客类型为儿童票后，继续下单。",
            cancelText: "取消",
            confirmText: "去修改"
          })
        }(0, d.toast)("乘客信息错误")
      }(e)) return {
      result: !1,
      type: "other"
    };
    if (l && ! function(e) {
        var t = e.passengers,
          r = e.routes;
        if (e.loginInfo, e.bookType, e.passengerComponent, !r || !r.length) return !1;
        var n = (r[0] || {}).fromDateTime || new Date,
          i = (r[1] || {}).fromDateTime || new Date;
        if (!t.find((function(e) {
            return e._age1 = (0, d.getAgeNumberNew)(e.birthday, n), e._age2 = (0, d.getAgeNumberNew)(e.birthday, i), Math.min(e._age1, e._age2) >= 18
          }))) return f.default.showAlert("儿童不能单独乘机、需18岁以上成人陪同，若有需要请联系客服与航司确认行程", "知道了", null), !1;
        var a = t.find((function(e) {
          return e._age1 = (0, d.getAgeNumberNew)(e.birthday, n), e._age2 = (0, d.getAgeNumberNew)(e.birthday, i), Math.max(e._age1, e._age2) >= 90
        }));
        return !a || (f.default.showAlert(a.name + "年龄大于90岁，出于出行安全考虑，请联系客服95711或者联系航司", "知道了", null), !1)
      }(e)) return {
      result: !1,
      type: "other"
    }
  } else if (!t.find((function(e) {
      return 2 != e.pType || 1 == e.buyType
    }))) return "FF" == n ? {
    result: !0,
    type: "other"
  } : ((0, d.toast)("儿童必须和成人一起出行，请至少添加一个成人"), {
    result: !1,
    type: "other"
  });
  var p = r.replace(/\s+/g, "");
  if (!p) return (0, d.toast)("请填写手机号码"), {
    result: !1,
    type: "other"
  };
  if (!/^1[3456789]\d{9}$/i.test(p)) return (0, d.toast)("请输入正确的手机号码！"), {
    result: !1,
    type: "other"
  };
  if (l || u) {
    if (!s) return (0, d.toast)("请填写邮箱"), {
      result: !1,
      type: "mail-empty"
    };
    if (!wx.tcValidate.isEmail(s)) return (0, d.toast)("请输入正确的邮箱！"), {
      result: !1,
      type: "mail-invalid"
    }
  }
  return {
    result: !0,
    type: "other"
  }
}, exports.getIsEticketStatus = function(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
  return t.length ? e.some((function(e) {
    return e.extendInfo && !e.extendInfo.attach12306 && t.indexOf(e.categoryType) > -1
  })) : e.some((function(e) {
    return e.extendInfo && !e.extendInfo.attach12306
  }))
}, exports.handlePassengerVerification = function(e) {
  var t = e.map((function(e) {
    return {
      cardNo: e.cardNo,
      type: "NONE",
      name: e.name,
      cardType: e.cardType
    }
  }));
  return (0, l.verifyIdentityEticketPassenger)({
    cards: t
  }).then((function(e) {
    return e && e.data && e.data.wrongCards
  }))
}, exports.isPassengersHaveDuplicates = function(e) {
  if ((e = e || []).length <= 1) return !1;
  var t = e.filter((function(e) {
      return e.cardNo && e.cardNo.indexOf("*") > -1
    })),
    r = e.filter((function(e) {
      return e.cardNo && -1 == e.cardNo.indexOf("*")
    })),
    n = new Set,
    i = r.some((function(e) {
      var t = e.cardNo + "_" + e.pType;
      return !!n.has(t) || (n.add(t), !1)
    })),
    a = t.some((function(e) {
      var t = e.cardNo + "_" + e.cardType + "_" + e.pType + "_" + e.name;
      return !!n.has(t) || (n.add(t), !1)
    }));
  return i || a
}, exports.computeDiscountsRouteIndex = o;
var u, c = require("./date"),
  d = require("./util"),
  l = require("./api/common"),
  m = require("../../../../mergeTraincommon/new/store/store"),
  p = require("../../../../mergeTraincommon/script/tUtil"),
  f = (u = p) && u.__esModule ? u : {
    default: u
  };
require("../../../../../util/regenerator-runtime.js"), exports.computeGuideUserRights = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = arguments[1],
    r = arguments[2],
    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
    i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [],
    a = arguments[5],
    s = arguments[6],
    u = arguments[7],
    c = {
      trainCoupon: null,
      milesData: null,
      planDiscounts: 0,
      balanceOfDiscounts: 0
    };
  if (!n.length && !i.length) return c;
  var d = n.filter((function(e) {
      return !e.isDisabled
    })).sort((function(e, t) {
      return t.price - e.price
    }))[0],
    l = i && i.length,
    m = d && d.price;
  if (!l && !m) return c;
  for (var p = i && i.length ? i.sort((function(e, t) {
      return t.discount - e.discount
    })) : [null], f = void 0, T = 0; T < p.length; T++) {
    var g = i[T],
      y = o({
        priceData: e,
        coupon: d,
        mileDiscount: g,
        bookType: a,
        routeIndex: s,
        needInvalidData: !0,
        splitToMergeAB: u
      }),
      h = y && (!l || y.ttMilesUseIndex > 0) && (!m || y.couponUseIndex > 0);
    if (h) {
      f = {
        result: y,
        coupon: d,
        milesData: g
      };
      break
    }
  }
  if (!f) return c;
  if (!f.result) return c;
  if (!f.milesData && !f.coupon) return c;
  var C = (r && r.discount || 0) + (t && t.price || 0),
    S = (f.milesData && f.milesData.discount || 0) + (f.coupon && f.coupon.price || 0);
  return C >= S || (c.planRes = f.result, c.trainCoupon = f.coupon, c.milesData = f.milesData, c.planDiscounts = Number(Number(S).toFixed(2)), c.balanceOfDiscounts = Number(Number(S - C).toFixed(2))), c
};