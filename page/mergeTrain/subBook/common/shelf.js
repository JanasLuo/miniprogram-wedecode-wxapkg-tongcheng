var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function r() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    r = e.reqSource,
    t = e.shelfType,
    n = e.sceneCodes,
    a = e.trainInfo,
    i = void 0 === a ? {} : a,
    s = e.seatInfo,
    d = void 0 === s ? {} : s,
    p = e.passengers,
    l = void 0 === p ? [] : p,
    f = e.checkedProducts,
    m = void 0 === f ? [] : f,
    h = e.login12306,
    S = e.acceptNoSeat,
    v = void 0 === S ? 0 : S,
    g = e.contactNumber,
    C = void 0 === g ? "" : g,
    y = e.paramExt,
    E = i || {},
    T = E.limiter,
    b = void 0 === T ? {} : T,
    P = [],
    N = d && d.seatPrices || {};
  Object.keys(N).forEach((function(e) {
    var r = N[e];
    P.push({
      cabinCode: e,
      seats: r.num,
      price: r.price
    })
  }));
  var _ = [{
      cabinClass: d.seatClassCode || "",
      cabinPrices: P,
      freeXp: d.berthSelectable || !1
    }],
    D = (getApp().globalData || {}).locationInfo || {},
    x = D.nameShort || D.ShortName || D.Name || "";
  return {
    businessScope: c.SHELF_PARAM.BUSINESS_SCOPE,
    reqSource: r || c.SHELF_PARAM.DEFAULT_REQ_SOURCE,
    shelfType: t,
    sceneCodes: n,
    saleState: b.saleState || "",
    checkedProducts: m,
    passengers: (l || []).map((function(e) {
      return {
        passengerType: e.buyType || e.pType,
        birthday: e.birthday,
        idType: e.cardType,
        idCard: e.cardNo
      }
    })),
    tripSegments: [{
      segmentIndex: 1,
      depStationCode: i.depStationCode || "",
      depTime: u.formatDate((i.depDate || "") + " " + (i.depTime || "") + ":00", "YYYY-MM-DD hh:mm:ss"),
      arrStationCode: i.arrStationCode || "",
      arrTime: u.formatDate((i.arrDate || "") + " " + (i.arrTime || "") + ":00", "YYYY-MM-DD hh:mm:ss"),
      runtime: i.runTimeMin || 0,
      segmentExt: {
        trainNo: i.trainCode || "",
        trainType: i.type || ""
      },
      cabins: _,
      trainId: i.id || "",
      carryNo: i.trainCode || ""
    }],
    paramExt: o({}, y || {}, {
      locLon: D.longitude || "",
      locLat: D.latitude || "",
      locCityName: x,
      orderType: c.SHELF_PARAM.ORDER_TYPE_NORMAL,
      refid: "",
      login12306: h,
      acceptNoSeat: v,
      contactNumber: C,
      searchScene: c.SHELF_PARAM.SEARCH_SCENE
    })
  }
}

function t(e) {
  var r = [];
  return e && e.success && e.shelfDetails ? (e.shelfDetails.forEach((function(e) {
    (e.productCategories || []).forEach((function(t) {
      (t.products || []).forEach((function(r) {
        r.selectCount = 0, r.shelfCode = e.shelfCode, r._sceneCodes = e.sceneCodes
      })), r.push(t)
    }))
  })), r) : r
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getShelfInfo = void 0;
var n, o = Object.assign || function(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = arguments[r];
    for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
  }
  return e
};
exports.getShelfInfo = (n = function(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(o, a) {
        try {
          var i = r[o](a),
            s = i.value
        } catch (e) {
          return void t(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}(e().mark((function n() {
  var o, c, u, d, p, l, f, m, h, S, v, g, C, y, E, T = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        return o = s.tEnum.shelfSceneCode, c = T.trainInfo, u = T.seatInfo, d = T.checkedProducts, p = void 0 === d ? [] : d, l = T.passengers, f = void 0 === l ? [] : l, m = T.phone, h = void 0 === m ? "" : m, S = T.shelfType, v = void 0 === S ? s.tEnum.ShelfType.page : S, g = T.sceneCodes, C = void 0 === g ? [o.NORMAL] : g, y = r({
          shelfType: v,
          trainInfo: c,
          seatInfo: u,
          passengers: f,
          checkedProducts: p,
          login12306: !0,
          acceptNoSeat: 1,
          contactNumber: h,
          sceneCodes: C
        }), e.next = 5, i.default.apiPost(a.apiList.shelfSearch, y);
      case 5:
        return E = e.sent, e.abrupt("return", t(E));
      case 7:
      case "end":
        return e.stop()
    }
  }), n, this)
}))), function() {
  return n.apply(this, arguments)
});
exports.createShelfParam = r, exports.normalizeShelfDetails = t;
var a = require("../../../mergeTraincommon/new/script/api.js"),
  i = function(e) {
    return e && e.__esModule ? e : {
      default: e
    }
  }(require("../../../mergeTraincommon/new/script/reqService.js")),
  s = require("../../../mergeTraincommon/new/script/base"),
  c = require("../utils/enums"),
  u = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/script/tUtil.js"));