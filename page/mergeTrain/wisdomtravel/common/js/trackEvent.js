Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
    }
    return e
  },
  r = function(e, r) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, r) {
      var t = [],
        n = !0,
        a = !1,
        i = void 0;
      try {
        for (var o, l = e[Symbol.iterator](); !(n = (o = l.next()).done) && (t.push(o.value), !r || t.length !== r); n = !0);
      } catch (e) {
        a = !0, i = e
      } finally {
        try {
          !n && l.return && l.return()
        } finally {
          if (a) throw i
        }
      }
      return t
    }(e, r);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  };
exports.getTrafficType = function(e, t) {
  if (4 === (e = e || []).length) {
    var n = e[0] || {},
      a = e[2] || {};
    if (n.seating && a.seating && 4 == n.seating.flag && 4 == a.seating.flag) return "TT_TT"
  }
  if ("TT" === t && e.length > 1) {
    var i = r(e, 3),
      o = i[0],
      l = i[1],
      f = i[2],
      u = o.seating || {},
      s = l.seating || {},
      g = (f || {}).seating;
    if (o.trainCode && o.trainCode == l.trainCode && !f) return "T_T";
    var v = "";
    return "2" == u.flag || "3" == u.flag ? v = "T+" : "4" == u.flag ? (v = "TT_", g && (s = g)) : v = "T", v + ("2" == s.flag || "3" == s.flag ? "T+" : "4" == s.flag ? "_TT" : "T")
  }
  return t
}, exports.setTrackPoint = function(r, n, a, i) {
  var o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
    l = function(e) {
      var r = e || {},
        t = r.skuCode,
        n = r.spuCode,
        a = r.salePrice,
        i = r.categoryType;
      return {
        skuCode: t,
        spuCode: n,
        salePrice: a,
        categoryType: i,
        shelfCode: r.shelfCode,
        isTreeTrain: r.isTreeTrain
      }
    },
    f = e({}, l(a), i);
  t.pushEvent(r, f, n, o)
}, exports.getSegmentType = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
    r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!e.length) return "";
  var t = e.every((function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return "T" === e.routeType
  }));
  if (!t) return "火X";
  var n = r.firstSeat,
    a = r.secondSeat,
    i = r.thirdSeat,
    o = e.filter((function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return "2" === e.saleFlag
    })).length;
  if (o > 0) return "抢票";
  if (0 == n.seats || 0 == a.seats || i && 0 == i.seats) return "抢票";
  var l = [n, a, i].filter((function(e) {
    return !!e && void 0 !== e.seatCode
  }));
  if (!l.length) return "";
  var f = l.filter((function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return 4 === e.flag
  })).length;
  return 2 === l.length && 2 === f ? "四程" : 3 === l.length || 2 === l.length && 1 === f ? "三程" : 2 !== l.length || f ? "" : "两程"
};
var t = require("../../../../mergeTraincommon/script/tUtil.js");