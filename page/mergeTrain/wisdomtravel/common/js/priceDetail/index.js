function e(e) {
  if (Array.isArray(e)) {
    for (var t = 0, i = Array(e.length); t < e.length; t++) i[t] = e[t];
    return i
  }
  return Array.from(e)
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.computeNormalizePrice = void 0, exports.default = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    r = e.passengers,
    u = void 0 === r ? [] : r,
    a = e.routes,
    s = void 0 === a ? [] : a,
    d = e.is12306Split,
    y = e.multiFlag,
    T = e.routeIndex,
    m = e.allAddValue,
    h = void 0 === m ? [] : m,
    g = e.discounts,
    b = void 0 === g ? [] : g,
    v = e.tempInfos,
    P = void 0 === v ? [] : v,
    I = e.flightDiscounts,
    N = void 0 === I ? [] : I,
    x = e.trafficType,
    C = e.transferType,
    F = e.bookType,
    D = (e.isCombineBook, e.TFdeductInfo),
    S = e.isMultiSameTrain,
    A = e.splitToMerge,
    _ = 0,
    k = 0,
    M = 0,
    w = -1,
    E = [],
    O = [],
    R = [],
    B = 0,
    j = 0,
    U = s.every((function(e) {
      return "T" === e.routeType && !e.isYuYue
    })) && s.length && s.length < 4,
    q = U && s.every((function(e) {
      return e.seating && p(e.seating.stuSource)
    })),
    X = U && s.every((function(e) {
      return e.seating && p(e.seating.chdSource)
    })),
    H = U && s.every((function(e) {
      return e.seating && p(e.seating.armySource)
    })),
    Q = "TT" == C,
    Y = A || d,
    z = 0,
    V = !1;
  if (s.forEach((function(r, a) {
      if ((!(d || y && "12306split" == F) || r.stageNo == T || S) && (!S || "12306split" !== F || (1 == T ? [1, 2] : [3, 4]).includes(r.stageNo))) {
        var s = r.routeType,
          p = r.seating,
          m = r.fromDateTime,
          g = [],
          b = {},
          v = h.find((function(e) {
            return "monthCard" == e._type
          })),
          I = [],
          N = "",
          A = "";
        if (v) {
          var w = v.extendInfo || {};
          I = w.discountAncillaryProducts ? w.discountAncillaryProducts.split(",") : [], N = w.rights && w.rights[0] ? w.rights[0].rightsDeduction : "";
          var E = "享";
          ("TTT" == C || "TT" == C && y && !S) && (E = ""), N && (A = E + v.productName + (0, t.multiply)(N, 10) + "折"), B = w.maxUseDiscount
        }
        if (!v) {
          var U = h.find((function(e) {
            return "9049" === e.categoryType && e.extendInfo && e.extendInfo.subSkuInfos && e.extendInfo.subSkuInfos.some((function(e) {
              return "9520" === e.cateCode
            }))
          }));
          if (U) {
            var z = U.extendInfo,
              V = z.rights && z.rights[0] && z.rights[0].rightsDeduction,
              L = z.discountAncillaryProducts || "";
            if (V && L) {
              N = V, I = L.split(",");
              var W = "享";
              ("TTT" == C || "TT" == C && y && !S) && (W = ""), A = W + (0, t.multiply)(N, 10) + "折优惠", B = z.maxUseDiscount || 0, v = U
            }
          }
        }
        if (u.forEach((function(e) {
            var t = l(e, s, C, m),
              i = n(t, s, C, r.oldFlag, e, m, p, Y);
            i in b || (b[i] = 0), b[i] += 1
          })), Object.keys(b).sort((function(e, t) {
            return c(e) - c(t)
          })).forEach((function(e) {
            var i = f({
                type: e,
                routeType: s,
                seating: p,
                tempInfos: P,
                stageNo: r.stageNo,
                pObj: b,
                trafficType: x,
                transferType: C,
                passengers: u,
                fromDateTime: m,
                TFdeductInfo: D,
                stuIsPredict: q,
                chdIsPredict: X,
                armyIsPredict: H,
                oldFlag: r.oldFlag,
                shouldUseSeniorDiscountPrice: Y
              }),
              n = i.pItem,
              c = i.psgItemPrice,
              a = i.displayPsgItemPrice;
            _ = (0, t.add)(_, c), M = (0, t.add)(M, (0, t.subtract)(a, c)), g.push(n)
          })), j += 1, h.forEach((function(e) {
            if ("monthCard" != e._type && !(d && "HX-WECHAT-CX-HX-CCXQ-P1" === e.shelfCode || "routeIndex" in e && -1 !== e.routeIndex && +e.routeIndex !== r.stageNo)) {
              var n = e.num || 1;
              "9007" == e.categoryType && (n = e.passengerQuantities.length);
              var u = !!(e.configTextList || {}).productServiceDes;
              if ("9011" == e.categoryType && ["TT", "TTT"].indexOf(C) > -1 && (u = !!(e.extendInfo || {}).insuranceIntroduce), -1 != e.routeIndex) {
                var c = {
                  type: 2,
                  title: e.productName,
                  price: e.salePrice || 0,
                  count: n,
                  selected: !e.isCancelChoose,
                  isCanChoose: i.canChooseCodes.findIndex((function(t) {
                    return t === e.shelfCode
                  })) > -1,
                  isShowTip: u,
                  item: e
                };
                if (e.saleReduce && (c.price = (0, t.add)(c.price, e.saleReduce)), c.selected && (_ = (0, t.add)(_, (0, t.multiply)(c.price, c.count))), e._freeXp || g.push(c), e.saleReduce) {
                  var a = {
                    type: 2,
                    title: Q ? e.productName + "套餐补贴" : "立减优惠",
                    price: e.saleReduce || 0,
                    count: n,
                    selected: !0,
                    isCanChoose: !1,
                    isShowTip: !1,
                    item: e,
                    reduce: !0
                  };
                  k = (0, t.add)(k, (0, t.multiply)(e.saleReduce, n)), g.push(a)
                }
                if (e.extendInfo && e.extendInfo.ancillarySubsidy) {
                  var s = e.extendInfo.ancillarySubsidy.totalSubsidyAmount,
                    l = {
                      type: 2,
                      title: e.productName + "专属票价立减",
                      price: s || 0,
                      count: n,
                      selected: !0,
                      isCanChoose: !1,
                      isShowTip: !1,
                      item: e,
                      reduce: !0
                    };
                  k = (0, t.add)(k, (0, t.multiply)(s, n)), g.push(l)
                }
                if (v && I.includes(e.skuCode)) {
                  var p = (0, t.multiply)(e.salePrice, (0, t.subtract)(1, N)),
                    f = [];
                  c.selected && (k = (0, t.add)(k, (0, t.multiply)(p, n))), B && B > 0 && (f = o(h, B, e, N, I) || []), ["TT", "TTT"].includes(C) ? (c.displayDeduct = "月卡折扣", c.realPrice = (0, t.multiply)(c.item.salePrice, N), e.saleReduce && (c.realPrice = (0, t.add)(c.realPrice, e.saleReduce)), c._isMonthCardType = 2, c._saleReduce = e.saleReduce) : f && f.length ? f.map((function(e) {
                    k = k > B ? B : (0, t.add)(k, (0, t.multiply)(e.price, e.count)), g.push({
                      type: 2,
                      count: e.count,
                      title: A,
                      price: e.price || 0,
                      reduce: !0
                    })
                  })) : g.push({
                    type: 2,
                    count: n,
                    title: A,
                    price: p || 0,
                    reduce: !0
                  })
                }
              } else if (1 === j) {
                var y = !e.isCancelChoose,
                  T = {
                    type: 2,
                    title: e.productName,
                    price: e.salePrice || 0,
                    count: n,
                    selected: y,
                    isCanChoose: i.canChooseCodes.findIndex((function(t) {
                      return t === e.shelfCode
                    })) > -1,
                    isShowTip: u,
                    item: e
                  };
                if (R.push(T), v && I.includes(e.skuCode)) {
                  var m = (0, t.multiply)(e.salePrice, (0, t.subtract)(1, N)),
                    b = [];
                  y && (k = (0, t.add)(k, (0, t.multiply)(m, n))), B && B > 0 && (b = o(h, B, e, N, I) || []), ["TT", "TTT"].includes(C) ? (T.displayDeduct = "月卡折扣", T.realPrice = (0, t.multiply)(T.price, N), T._isMonthCardType = 1) : b && b.length ? b.map((function(e) {
                    k = k > B ? B : (0, t.add)(k, (0, t.multiply)(e.price, e.count)), R.push({
                      type: 2,
                      count: e.count,
                      title: A,
                      price: e.price || 0,
                      reduce: !0
                    })
                  })) : R.push({
                    type: 2,
                    count: n,
                    title: A,
                    price: m || 0,
                    reduce: !0
                  })
                }
                y && (_ = (0, t.add)(_, (0, t.multiply)(e.salePrice, n)))
              }
            }
          })), "B" === s && (e.busServiceFee || {}).price > 0) {
          var G = e.busServiceFee,
            J = {
              type: 2,
              title: "汽车服务费",
              price: G.price,
              count: u.length,
              selected: !0,
              isCanChoose: !1,
              isShowTip: !0,
              item: Object.assign({
                type: "busServiceFee"
              }, G)
            };
          g.push(J), _ = (0, t.add)(_, (0, t.multiply)(J.price, J.count))
        }
        if ("F" === s) {
          var K = [],
            Z = [];
          g.filter((function(e) {
            e && 2 == e.type && e.item && "9011" == e.item.categoryType ? K.push(e) : Z.push(e)
          })), g = [].concat(Z, K)
        }
        var $ = {
          routeIndex: r.stageNo,
          title: i.routeTypes[s] + "票价",
          routeText: "第" + i.routeText[r.stageNo] + "程",
          routeShortText: i.routeText[r.stageNo] + "程",
          transferType: s,
          data: g
        };
        O.push($)
      }
    })), b.forEach((function(e) {
      k = (0, t.add)(k, e.price);
      var i = "同程优惠";
      "同程里程抵现" === e.title && (i = e.title), e.isUserRights && (i = "优惠券"), ("ttMiles" === e.type || "vipMiles" === e.type || "iflightActivity" === e.type || "loginPromition" === e.type) && (i = e.title), "iflightActivity" === e.type && (z = (0, t.add)(z, e.price)), E.push({
        type: e.type,
        title: i,
        price: e.price,
        count: 1,
        sub: e.sub || "",
        item: e
      })
    })), N.forEach((function(e) {
      k = (0, t.add)(k, (0, t.multiply)(e.price, e.count)), e.goodsType && "IF_VOUCHER" === e.goodsType && (z = (0, t.add)(z, e.price))
    })), "IT" === C || "TI" === C) {
    var L = -1,
      W = 0;
    O.forEach((function(e) {
      "I" === e.transferType && (e.data.forEach((function(e) {
        W = (0, t.add)(W, (0, t.multiply)(e.price, e.count))
      })), 1 > W - z && (-1 === L && (L = 0), L = (0, t.add)(L, (0, t.subtract)(W, 1))))
    })), L > -1 && (w = (0, t.subtract)(k, (0, t.subtract)(z, L)), V = !0)
  }
  0 > (_ = (0, t.subtract)(_, w > -1 ? w : k)) && (_ = 0, k = 0);
  var G = (0, t.add)(_, M);
  return 0 > G && (G = 0), {
    priceData: O,
    routePriceData: R,
    totalPrice: _,
    displayTotalPrice: G,
    discountPrice: k,
    discounts: E,
    flightDiscounts: N,
    isTikcetPirceEqual1: V
  }
};
var t = require("../math"),
  i = require("./config"),
  r = require("../util"),
  n = function(e, t, i, n, u, c, o, s) {
    if (!s || !["TT", "TTT"].includes(i) || "T" !== t || !n) return String(e);
    if (1 != e && 4 != e) return String(e);
    var d = (0, r.getAgeNumberNew)(u.birthday, c);
    return Number.isNaN(Number(d)) || 60 > d || null === a(e, o) ? String(e) : e + "__senior"
  },
  u = function(e) {
    var t = String(e),
      i = t.indexOf("__senior") > -1;
    return {
      baseType: i ? t.replace("__senior", "") : t,
      isSeniorDiscount: i
    }
  },
  c = function(e) {
    var t = u(e),
      i = t.baseType,
      r = t.isSeniorDiscount,
      n = Number(i);
    return Number.isNaN(n) ? 999 : 10 * n + (r ? 1 : 0)
  },
  a = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      i = function(e) {
        return null != e && "" !== e && !Number.isNaN(Number(e))
      };
    if (1 == e && i(t.elderlyPrice)) return Number(t.elderlyPrice);
    if (4 == e) {
      if (i(t.elderlyArmyManPrice)) return Number(t.elderlyArmyManPrice);
      if (i(t.armyManPrice)) return Number(t.armyManPrice)
    }
    return null
  },
  o = (exports.computeNormalizePrice = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = e.priceData || [],
      i = e.routePriceData || [],
      r = e.discounts || [],
      n = {
        totalTicketPrice: 0,
        plugingPrice: 0,
        discount: 0
      };
    return t.forEach((function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      e.data && e.data.length && e.data.forEach((function(e) {
        var t = e.count || 1,
          i = Number(e.price || 0);
        if (1 !== e.type)
          if (2 !== e._isMonthCardType) {
            if (e.reduce) {
              var r = i * t;
              return n.discount += r, void(n.totalTicketPrice -= r)
            }
            if (e.selected) {
              var u = i * t;
              n.plugingPrice += u
            }
          } else {
            var c = Number(e.realPrice || 0),
              a = c * t;
            n.plugingPrice += a;
            var o = (i - c) * t;
            n.discount += o
          }
        else {
          var s = i * t;
          n.totalTicketPrice += s
        }
      }))
    })), i.forEach((function(e) {
      var t = e.count || 1,
        i = Number(e.price || 0);
      if (1 !== e._isMonthCardType) {
        if (e.reduce) {
          var r = i * t;
          return n.discount += r, void(n.totalTicketPrice -= r)
        }
        if (e.selected) {
          var u = i * t;
          n.plugingPrice += u
        }
      } else {
        var c = Number(e.realPrice || 0),
          a = c * t;
        n.plugingPrice += a;
        var o = (i - c) * t;
        n.discount += o
      }
    })), r.forEach((function(e) {
      var t = e.count || 1,
        i = Number(e.price || 0) * t;
      n.discount += i, n.totalTicketPrice -= i
    })), n.totalTicketPrice = Number(Number(n.totalTicketPrice).toFixed(2)), n.plugingPrice = Number(Number(n.plugingPrice).toFixed(2)), n.discount = Number(Number(n.discount).toFixed(2)), n
  }, function(i, r, n, u, c) {
    var a = i.filter((function(e) {
        return c && c.includes(e.skuCode)
      })),
      o = a.reduce((function(e, i) {
        return e + (0, t.multiply)(i.salePrice * ("9007" == i.categoryType ? i.passengerQuantities.length : i.num), (0, t.subtract)(1, u))
      }), 0),
      l = a.filter((function(e) {
        return "9049" == e.categoryType && e.extendInfo.subSkuInfos.some((function(e) {
          return "9504" == e.cateCode
        }))
      })),
      p = a.filter((function(e) {
        return "9049" == e.categoryType && e.extendInfo.subSkuInfos.some((function(e) {
          return "9507" == e.cateCode
        }))
      })),
      f = a.filter((function(e) {
        return -1 == e.routeIndex
      })) || [];
    if (r && o > r) {
      var y = s([].concat(e(l), e(p), e(f)), r, o, u).filter((function(e) {
        return e.routeIndex == n.routeIndex
      }));
      return d(y)
    }
  }),
  s = function(e, i, r, n) {
    var u = 0,
      c = [];
    return e.map((function(a, o) {
      var s = (0, t.multiply)(a.salePrice, (0, t.subtract)(1, n)) * (i / r);
      s = Number(s.toFixed(2));
      var d = "",
        l = new Array("9007" == a.categoryType ? a.passengerQuantities.length : a.num).fill(1);
      "9049" == a.categoryType && a.extendInfo.subSkuInfos.some((function(e) {
        return "9504" == e.cateCode
      })) ? d = "_td" : "9049" == a.categoryType && a.extendInfo.subSkuInfos.some((function(e) {
        return "9507" == e.cateCode
      })) ? d = "_cp" : -1 == a.routeIndex && (d = "_dd"), l.map((function(t, r) {
        (u > i || o == e.length - 1 && r == l.length - 1) && (s = Number((i - u).toFixed(2))), u += s, s && d && c.push({
          routeIndex: a.routeIndex,
          price: s,
          type: d
        })
      }))
    })), c
  },
  d = function(e) {
    var t = {},
      i = [];
    for (var r in e.map((function(e) {
        t[e.price] ? t[e.price] += 1 : t[e.price] = 1
      })), t) i.push({
      price: r,
      count: t[r]
    });
    return i
  },
  l = function(e, t, i, n) {
    var u = "";
    if ("T" === t || "B" === t) u = 1 == e.buyType ? 1 : e.pType;
    else if ("F" === t || "I" === t)
      if ("FF" == i && e.tags && (e.tags.indexOf(0) > -1 || e.tags.indexOf("0") > -1)) u = "student";
      else if (2 == e.buyType) {
      var c = new Date(e.birthday.replace(/-/g, "/")),
        a = c.getFullYear(),
        o = c.getMonth(),
        s = c.getDate();
      u = new Date(a + 2 + "/" + (o + 1) + "/" + s).getTime() > Date.now() ? "baby" : e.buyType
    } else u = "FF" == i && 3 == e.buyType ? "baby" : e.buyType;
    if (["TF", "FT", "TI", "IT"].includes(i)) {
      var d = (0, r.getAgeNumberNew)(e.birthday, n);
      "F" == t || "I" == t ? d >= 2 && 12 > d ? u = 2 : d >= 12 && (u = 1) : "T" == t && d >= 2 && 14 >= d && (u = 2)
    }
    return u
  },
  p = function(e) {
    var t = getApp().globalData.hx_commonConfig_cache_hxPredictPriceType || [];
    return !!(t && t.length && e) && t.indexOf(e) > -1
  },
  f = function(n) {
    var c = n.type,
      o = n.routeType,
      s = n.seating,
      d = n.tempInfos,
      p = n.stageNo,
      f = n.pObj,
      m = n.trafficType,
      h = n.transferType,
      g = n.passengers,
      b = n.fromDateTime,
      v = n.TFdeductInfo,
      P = (n.stuIsPredict, n.chdIsPredict),
      I = (n.armyIsPredict, n.oldFlag),
      N = n.shouldUseSeniorDiscountPrice,
      x = u(c),
      C = x.baseType,
      F = x.isSeniorDiscount,
      D = "baby" == C ? "婴儿" : "student" == C ? "成人" : i.passengerTypes[C],
      S = (s || {}).seats || 0,
      A = D,
      _ = 0,
      k = 0,
      M = 0,
      w = [],
      E = [],
      O = 0,
      R = f[c];
    if ("T" === o || "B" === o) D += "票", _ = s.downPrice ? Number(s.downPrice) : Number(s.price), 2 == C && P && s.chdPrice && (_ = s.chdPrice), M = k = (0, t.add)(k, (0, t.multiply)(_, R));
    else if ("F" === o) {
      D += "票" + ("student" == C ? "(学生价)" : "");
      var B = (["TF", "FT"].includes(m) ? d[0] : d.find((function(e) {
        return e.routeNo === p
      }))).cabin;
      1 == C ? _ = B.clientManPrice : 2 == C ? _ = B.clientChildPrice : "baby" == C ? _ = B.clientBabyPrice : "student" == C && (_ = B.clientManPrice - B.mra);
      var j = y(C, B, R, v, s),
        U = j.details,
        q = j.detailsPrice,
        X = j.otherDetails,
        H = j.otherDetailsPirce;
      w.push.apply(w, e(U)), E.push.apply(E, e(X)), M = k = (0, t.add)(k, q), _ = (0, t.division)(q, R), O = (0, t.division)(H, R)
    } else if ("I" === o) {
      D += "票";
      var Q = (["TF", "FT"].includes(m) ? d[0] : d.find((function(e) {
        return e.routeNo === p
      }))).cabin || {};
      1 == C ? _ = Q.clientManPrice : 2 == C ? _ = Q.clientChildPrice : "baby" == C && (_ = Q.clientBabyPrice);
      var Y = T(C, Q, R, v, o),
        z = Y.details,
        V = Y.detailsPrice;
      w.push.apply(w, e(z)), M = k = (0, t.add)(k, V), _ = (0, t.division)(V, R)
    }
    var L = "",
      W = "";
    if (N && F && "T" === o && I) {
      var G = a(C, s);
      null !== G && (_ = G, M = (0, t.multiply)(_, R), L = "享长者购票9折优惠")
    } else if (!N && "T" === o && I) {
      var J = function(e) {
        var t = e.passengers,
          i = void 0 === t ? [] : t,
          n = e.baseType,
          u = e.routeType,
          c = e.transferType,
          a = e.oldFlag,
          o = e.fromDateTime;
        if (!["TT", "TTT"].includes(c) || "T" !== u || !a) return [];
        if (1 != n && 4 != n) return [];
        var s = {},
          d = [];
        return i.forEach((function(e) {
          var t = l(e, u, c, o),
            i = (0, r.getAgeNumberNew)(e.birthday, o),
            a = e.name || e.passengerName || "";
          t == n && !Number.isNaN(Number(i)) && i >= 60 && a && !s[a] && (s[a] = !0, d.push(a))
        })), d
      }({
        passengers: g,
        baseType: C,
        routeType: o,
        transferType: h,
        oldFlag: I,
        fromDateTime: b
      });
      J.length && (W = "*" + J.join("、") + "暂收成人价格，如有差价出票成功后退还")
    }
    var K = !1;
    ["TF", "FT", "TI", "IT"].includes(h) && g.map((function(e) {
      var t = (0, r.getAgeNumberNew)(e.birthday, b);
      K = "F" == o && t >= 12 && 14 >= t
    }));
    var Z = {
      type: 1,
      pType: "baby" == C ? 2 : C,
      title: D,
      shortTit: A,
      price: _,
      displayDeduct: L,
      tips: W,
      showSleeperTip: i.sleeperTypes.indexOf(s.seatName) > -1,
      count: R,
      routeType: o,
      fAdult: K,
      detail: w,
      otherDetail: E,
      otherPrice: O,
      seats: S
    };
    return 2 == C && P && s.chdPrice && (Z.isPredictChdPrice = P, Z.price = s.chdPrice), {
      pItem: Z,
      psgItemPrice: k,
      displayPsgItemPrice: M
    }
  },
  y = function(e, i, r, n, u) {
    var c = [],
      a = [],
      o = (u || {}).deductInfo,
      s = 0,
      d = 0,
      l = 0,
      p = 0,
      f = 0;
    "1" === e ? (d = i.clientManPrice, l = i.airPortTax, p = i.airOilTax) : "2" === e ? (d = i.clientChildPrice, l = i.childAirPortTax, p = i.childAirOilTax) : "baby" === e ? (d = i.clientBabyPrice, l = i.infantAirPortTax, p = i.infantAirOilTax) : "student" === e && (d = i.clientManPrice - i.mra, l = i.airPortTax, p = i.airOilTax), c.push({
      title: "机票价格",
      price: d,
      TFdeductInfo: n,
      FFdeductInfo: "1" === e || "student" === e ? o : {},
      count: r
    }), s = (0, t.add)(s, (0, t.multiply)(d, r));
    var y = {
      title: "机建",
      price: l,
      count: r
    };
    c.push(y), a.push(y), s = (0, t.add)(s, (0, t.multiply)(l, r)), f = (0, t.add)(f, (0, t.multiply)(l, r));
    var T = {
      title: "燃油",
      price: p,
      count: r
    };
    return c.push(T), a.push(T), {
      details: c,
      detailsPrice: s = (0, t.add)(s, (0, t.multiply)(p, r)),
      otherDetails: a,
      otherDetailsPirce: f = (0, t.add)(f, (0, t.multiply)(p, r))
    }
  },
  T = function(e, i, r, n, u) {
    var c = [],
      a = 0,
      o = 0,
      s = 0;
    return "1" === e ? (o = i.clientManPrice, s = i.airTaxPirce || 0) : "2" === e ? (o = i.clientChildPrice, s = i.chdAirTaxPirce || 0) : "baby" === e && (o = i.clientBabyPrice, s = i.infAirTaxPirce || 0), c.push({
      title: "机票价格",
      price: Number(o),
      TFdeductInfo: n,
      count: r
    }), a = (0, t.add)(a, (0, t.multiply)(o, r)), c.push({
      title: "税费",
      price: Number(s),
      count: r
    }), {
      details: c,
      detailsPrice: a = (0, t.add)(a, (0, t.multiply)(s, r))
    }
  };