var e = require("../../../@babel/runtime/helpers/typeof");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}

function a(e) {
  var t = e.getFullYear(),
    r = e.getMonth() + 1,
    a = e.getDate(),
    n = e.getHours(),
    o = e.getMinutes(),
    i = e.getSeconds();
  return [t, r, a].map(l).join("/") + " " + [n, o, i].map(l).join(":")
}

function n(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd";
  "string" == typeof e && (e = this.parseDate(e));
  var r = {
      "M+": e.getMonth() + 1,
      "d+": e.getDate(),
      "h+": e.getHours(),
      "m+": e.getMinutes(),
      "s+": e.getSeconds(),
      "q+": Math.floor((e.getMonth() + 3) / 3),
      S: e.getMilliseconds()
    },
    a = [
      ["日", "一", "二", "三", "四", "五", "六"],
      ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
      ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"]
    ];
  for (var n in /(y+)/.test(t) && (t = t.replace(RegExp.$1, (e.getFullYear() + "").substr(4 - RegExp.$1.length))), /(w+)/.test(t) && (t = t.replace(RegExp.$1, a[RegExp.$1.length - 1][e.getDay()])), r) new RegExp("(" + n + ")").test(t) && (t = t.replace(RegExp.$1, 1 == RegExp.$1.length ? r[n] : ("00" + r[n]).substr(("" + r[n]).length)));
  return t
}

function o(e) {
  return e.split(" ")[0].replace(/-/g, ".")
}

function i(e) {
  return e = e && e.replace(/-/g, "/"), [(e = new Date(e)).getMonth() + 1, e.getDate()].map(l).join("-")
}

function s(e, t) {
  (null == t || "" == t) && (t = 1), e = e && e.replace(/-/g, "/"), (e = new Date(e)).setDate(e.getDate() + t);
  var r = e.getMonth() + 1,
    a = e.getDate();
  return 3 == ("'" + r + "'").length && (r = "0" + r), 3 == ("'" + a + "'").length && (a = "0" + a), e.getFullYear() + "-" + r + "-" + a
}

function l(e) {
  return (e = e.toString())[1] ? e : "0" + e
}

function c(e) {
  if ("" == e) return !1;
  if (15 != e.length) {
    if (18 == e.length) {
      for (var t = new Array("7", "9", "10", "5", "8", "4", "2", "1", "6", "3", "7", "9", "10", "5", "8", "4", "2"), r = new Array("1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"), a = (e = e.toUpperCase()).substr(0, 17), n = e.substr(17), o = 0, i = 0; 17 > i; i++) {
        if (a.charAt(i) < "0" || a.charAt(i) > "9") return !1;
        o += parseInt(a.charAt(i)) * parseInt(t[i])
      }
      return r[parseInt(o) % 11] == n
    }
    return !1
  }
  for (i = 0; i < e.length; i++)
    if (e.charAt(i) < "0" || e.charAt(i) > "9") return !1;
  var s = e.substr(6, 2),
    l = e.substr(8, 2),
    c = e.substr(10, 2);
  return e.substr(14), !("01" > s || s > "90") && (!("01" > l || l > "12") && (!("01" > c || c > "31") && void 0))
}

function u(e) {
  return /^[A-Za-z\d]+$/.test(e)
}

function d(e, t) {
  return t && (t = t.replace(/d/g, "D").replace(/w/g, "d").replace("d", "dd").replace(/h/g, "H")), wx.tcDate(e).format(t)
}

function p(e) {
  return new Date(e.replace(/-/g, "/")).getTime()
}

function f(e) {
  var t = e.split(" ")[0].replace(/-/g, "/"),
    r = +new Date(t),
    a = +new Date,
    n = {};
  return n.time = e.split(" ")[1].toString().split(":")[0] + ":" + e.split(" ")[1].toString().split(":")[1], n.txt = r - a > 1728e5 ? new Date(t).getMonth() + 1 + "月" + new Date(t).getDate() + "日" : r - a > 864e5 ? "后天" : r - a > 0 ? "明天" : "今天", n
}

function g(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
    r = ["日", "一", "二", "三", "四", "五", "六"],
    a = e && e.replace(/-/g, "/") || "",
    n = d(new Date, "yyyy-MM-dd"),
    o = s(n, 1),
    i = s(n, 2);
  return 1 != t ? "周" + r[new Date(a).getDay()] : n === e ? "今天" : o === e ? "明天" : i === e ? "后天" : "周" + r[new Date(a).getDay()]
}

function x(e) {
  var t = Math.floor(e / 1e3 / 60 / 60 / 24),
    r = Math.floor(e / 1e3 / 60 / 60 % 24),
    a = Math.floor(e / 1e3 / 60 % 60),
    n = Math.floor(e / 1e3 % 60);
  return {
    dd: t,
    hh: l(r),
    mm: l(a),
    ss: l(n)
  }
}

function m(e) {
  return wx.tcDate(e).$d
}

function h(e) {
  var t = "";
  switch (e) {
    case 21102:
    case 21108:
    case 21110:
    case 21111:
    case 21112:
      t = "减";
      break;
    case 2100245:
      t = "砍";
      break;
    case 2100512:
    case 2100511:
      t = "PLUS";
      break;
    case 21006:
      t = "红包";
      break;
    case 21009:
      t = "券";
      break;
    case 2100416:
    case 2100412:
    case 2100417:
      t = "";
      break;
    case 2100425:
      t = "抵用券";
      break;
    default:
      t = ""
  }
  return t
}

function y() {
  return new Promise((function(e, t) {
    U.default.getUnionid((function(t, r, a, n) {
      e({
        unionId: t,
        openId: r,
        memberId: a,
        sectoken: n
      })
    }), (function() {
      e({})
    }), !1)
  }))
}

function D(e, t) {
  e = e && e.replace(/-/g, "/"), (e = new Date(e)).setMonth(e.getMonth() + t);
  var r = e.getFullYear(),
    a = e.getMonth() + 1,
    n = e.getDate();
  return 10 > a && (a = "0" + a), 10 > n && (n = "0" + n), r + "-" + a + "-" + n
}

function v(e, t) {
  var r = t.type,
    a = t.cost_time,
    n = R.default.getCurrentPageConfig().name + "-" + this.data.site + "-" + this.data.name + "-" + this.data.index,
    o = (0, j.getCurrentPageData)();
  F.default.putData({
    event_id: "handleImageError",
    event_name: r + "Error",
    target: this.data.src,
    log_level: "error",
    cost_time: a,
    error_msg: e.detail.errMsg,
    extend_info: {
      data: o,
      error: e.detail.errMsg,
      detail: n
    }
  }), L.default.ev({
    category: "",
    action: R.default.getCurrentPageId(),
    label: r + "Error",
    value: "^图片加载异常^位置:" + n + "^图片地址:" + this.data.src + "^图片地址:" + this.data.src + "^错误原因:" + e.detail.errMsg
  })
}

function w(e, t) {
  function r(e) {
    return "number" == typeof e && e > 0
  }
  var a = t.type,
    n = void 0 === a ? "image" : a,
    o = t.cost_time,
    i = void 0 === o ? 0 : o,
    s = t.needReportCostTime,
    l = void 0 !== s && s,
    c = R.default.getCurrentPageConfig().name + "-" + this.data.site + "-" + this.data.name + "-" + this.data.index;
  if ("video" !== n) {
    var u = e.detail,
      d = u.height,
      p = u.width;
    if (r(d) && r(p)) l && F.default.putData({
      event_id: "handleImageLoaded",
      event_name: n + "Load",
      target: this.data.src,
      cost_time: i,
      error_msg: n + "Load",
      extend_info: _({}, e.detail, {
        detail: c
      })
    });
    else {
      var f = (0, j.getCurrentPageData)();
      F.default.putData({
        event_id: "handleImageLoaded",
        event_name: n + "Load",
        target: this.data.src,
        log_level: "error",
        cost_time: i,
        error_msg: n + "Load",
        extend_info: _({
          data: f
        }, e.detail, {
          detail: c
        })
      }), L.default.ev({
        category: "",
        action: R.default.getCurrentPageId(),
        label: n + "Error",
        value: "^图片加载异常^位置:" + c + "^图片地址:" + this.data.src + "^错误原因:" + JSON.stringify(e.detail)
      })
    }
  }
}

function b() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    t = {};
  return e ? (e.split("&").forEach((function(e) {
    var r = e.split("=");
    r[1] && (t[r[0]] = r[1])
  })), t) : t
}

function M() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = "";
  return Object.keys(e).forEach((function(r, a) {
    t += (0 == a ? "" : "&") + r + "=" + e[r]
  })), t
}

function I() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    r = e.split("?"),
    a = O(r, 2),
    n = a[0],
    o = void 0 === n ? "" : n,
    i = a[1],
    s = void 0 === i ? "" : i,
    l = b(s);
  return o + "?" + M(l = _({}, l, t))
}

function S(e) {
  var t = new Date;
  t.setHours(0, 0, 0, 0);
  var r = new Date(e) - t.getTime();
  return Math.floor(r / 864e5)
}

function P(e) {
  var t = R.default.getOptions();
  return t && "13803" === t.fromtype ? e + "&fromtype=13803" : e
}

function A(e, t) {
  var r = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(r, t)
}

function k(e, t, r, a) {
  var n = (r - e) * Math.PI / 180,
    o = (a - t) * Math.PI / 180,
    i = Math.sin(n / 2) * Math.sin(n / 2) + Math.cos(e * Math.PI / 180) * Math.cos(r * Math.PI / 180) * Math.sin(o / 2) * Math.sin(o / 2);
  return 12742 * Math.atan2(Math.sqrt(i), Math.sqrt(1 - i))
}

function T() {
  return 2000758544 == R.default.getRefid()
}

function C(e, t) {
  if (e && t) {
    var r = !1,
      a = !0,
      n = !1,
      o = void 0;
    try {
      for (var i, s = e[Symbol.iterator](); !(a = (i = s.next()).done); a = !0) {
        var l = i.value;
        if (t.includes(l)) {
          r = !0;
          break
        }
      }
    } catch (e) {
      n = !0, o = e
    } finally {
      try {
        !a && s.return && s.return()
      } finally {
        if (n) throw o
      }
    }
    return r
  }
}
require("../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.isMixed = exports.calculateRawDistance = exports.dynamicRegexTest = exports.renderGZHLink = exports.isSame = exports.getIntersectionList = exports.trimAll = exports.trimStartEnd = exports.diffDays = exports.getWeekDay = exports.keepNum = exports.formatUnionCalendarDate = exports.formatCalendarDate = exports.formatPriceCalendarDate = exports.getWebpSupport = exports.renderUuid = exports.getDayDiff = exports.formatObj = exports.handleImageLoaded = exports.stringUrlToObj = exports.objToStringUrl = exports.handleImageError = exports.addMonth = exports.getUnionid = exports.getDateformat = exports.getCardId = exports.sortName = exports.parseDate = exports.qgTimeFormat = exports.weekDayFormat = exports.weekFormat = exports.formatgetTime = exports.format = exports.isEnOrNum = exports.validIdCard = exports.showTime = exports.addDate = exports.formatDate = exports.formatTime = exports.appendParams = exports.isAgent = void 0;
var E = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  _ = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
    }
    return e
  },
  O = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        a = !0,
        n = !1,
        o = void 0;
      try {
        for (var i, s = e[Symbol.iterator](); !(a = (i = s.next()).done) && (r.push(i.value), !t || r.length !== t); a = !0);
      } catch (e) {
        n = !0, o = e
      } finally {
        try {
          !a && s.return && s.return()
        } finally {
          if (n) throw o
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  U = t(require("../../../util/userInfo")),
  j = require("./proxy"),
  F = t(require("./Tracer")),
  L = t(require("./track")),
  R = t(require("./navigation")),
  q = (getApp(), function() {
    try {
      var e = (wx.getSystemInfoSync().system || "").split(" "),
        t = O(e, 2),
        r = t[0],
        a = t[1];
      return "ANDROID" === r.toUpperCase() || "IOS" === r.toUpperCase() && N(a, "14.0.0") >= 0
    } catch (e) {
      return !1
    }
  }),
  N = function(e, t) {
    e = e.split("."), t = t.split(".");
    for (var r = Math.max(e.length, t.length); e.length < r;) e.push("0");
    for (; t.length < r;) t.push("0");
    for (var a = 0; r > a; a++) {
      var n = parseInt(e[a]),
        o = parseInt(t[a]);
      if (n > o) return 1;
      if (o > n) return -1
    }
    return 0
  },
  $ = {
    6050201: {
      id: 1
    },
    6050202: {
      id: 2
    },
    6050203: {
      id: 7
    },
    6050204: {
      id: 6
    },
    6050209: {
      id: 5
    },
    6050210: {
      id: 20
    }
  },
  H = function(e) {
    var t = $[e];
    return t ? t.id : ""
  },
  B = function(e) {
    var t = [];
    for (var r in e) t.push(r + "=" + e[r]);
    return t.length ? t.join("&") : ""
  },
  W = function(e, t) {
    var r = new Date(e) - new Date(t);
    return Math.floor(r / 864e5)
  },
  Y = function() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(e) {
      var t = 16 * Math.random() | 0;
      return ("x" == e ? t : 3 & t | 8).toString(16)
    }))
  },
  Z = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
      r = _({}, e, {
        buildDate: "",
        showDate: "",
        weekend: "",
        price: null,
        precastType: e && e.precastType ? e.precastType : 0,
        allStandByDay: e && e.allStandByDay ? e.allStandByDay : 0,
        lowestPriceMark: e && e.lowestPriceMark ? e.lowestPriceMark : 0,
        uncertainTravelDay: e && e.uncertainTravelDay ? e.uncertainTravelDay : 0
      });
    return r.cachePrecastType || (r.cachePrecastType = r.precastType), r.cacheAllStandByDay || (r.cacheAllStandByDay = r.allStandByDay), r.buildDate = e && e.day ? e.day : "", e && (e.focusAmount || 0 === e.focusAmount) ? 0 === e.focusAmount && 1 === e.isFree ? r.price = "免费" : r.price = parseFloat(e.focusAmount.toString()) : e && (e.AmountAdvice || 0 === e.AmountAdvice) ? 0 === e.AmountAdvice && 1 === e.isFree ? r.price = "免费" : r.price = parseFloat(e.AmountAdvice.toString()) : e && (e.lowestPrice || 0 === e.lowestPrice) ? r.price = parseFloat(e.lowestPrice.toString()) : r.price = null, r.showDate = i(r.buildDate), r.weekend = g(r.buildDate, t), r.endDate && (r.showEndDate = i(r.endDate)), r
  },
  G = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
      r = _({}, e, {
        buildDate: "",
        showDate: "",
        weekend: "",
        selectPriceInfo: e && e.selectPriceInfo ? e.selectPriceInfo : {},
        sceneDetailVoList: e && e.sceneDetailVoList ? e.sceneDetailVoList : [],
        price: null,
        precastType: e && e.selectPriceInfo && e.selectPriceInfo.precastPrice ? e.selectPriceInfo.precastPrice : 0,
        priceStockDescShow: e && e.selectPriceInfo && e.selectPriceInfo.priceStockDescShow ? e.selectPriceInfo.priceStockDescShow : 0
      });
    return r.buildDate = e && e.day ? e.day : e && e.selectPriceInfo && e.selectPriceInfo.date ? e.selectPriceInfo.date : "", r.showDate = i(r.buildDate), r.weekend = g(r.buildDate, t), r
  },
  V = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
    return _({}, e, {
      buildDate: e.day,
      showDate: i(e.day),
      weekend: g(e.day, t)
    })
  },
  z = function(e) {
    return e.replace(/\D/g, "")
  },
  J = function(e) {
    var t = e && e.replace(/-/g, "/") || "";
    return "周" + ["日", "一", "二", "三", "四", "五", "六"][new Date(t).getDay()]
  },
  X = function(e) {
    return e.replace(/(^\s*)|(\s*$)/g, "")
  },
  K = function(e) {
    return e && X(e.replace(/\s/g, ""))
  };
exports.isAgent = T, exports.appendParams = I, exports.formatTime = a, exports.formatDate = n, exports.addDate = s, exports.showTime = i, exports.validIdCard = c, exports.isEnOrNum = u, exports.format = d, exports.formatgetTime = p, exports.weekFormat = f, exports.weekDayFormat = g, exports.qgTimeFormat = x, exports.parseDate = m, exports.sortName = h, exports.getCardId = H, exports.getDateformat = o, exports.getUnionid = y, exports.addMonth = D, exports.handleImageError = v, exports.objToStringUrl = M, exports.stringUrlToObj = b, exports.handleImageLoaded = w, exports.formatObj = B, exports.getDayDiff = S, exports.renderUuid = Y, exports.getWebpSupport = q, exports.formatPriceCalendarDate = Z, exports.formatCalendarDate = G, exports.formatUnionCalendarDate = V, exports.keepNum = z, exports.getWeekDay = J, exports.diffDays = W, exports.trimStartEnd = X, exports.trimAll = K, exports.getIntersectionList = function() {
  for (var e = arguments.length, t = Array(e), a = 0; e > a; a++) t[a] = arguments[a];
  if (!t.length || t.some((function(e) {
      return !Array.isArray(e) || 0 === e.length
    }))) return [];
  for (var n = t[0], o = function(e) {
      var r = new Set(t[e]);
      return 0 === (n = n.filter((function(e) {
        return r.has(e)
      }))).length ? {
        v: []
      } : void 0
    }, i = 1; i < t.length; i++) {
    var s = o(i);
    if ("object" === (void 0 === s ? "undefined" : E(s))) return s.v
  }
  return [].concat(r(new Set(n)))
}, exports.isSame = function(e, t) {
  var r = e && "number" == typeof e.length && "string" != typeof e ? e : [e];
  if (!(r && r.length && t && t.length)) return !1;
  for (var a = 0; a < r.length; a++)
    if (-1 !== t.indexOf(r[a])) return !0;
  return !1
}, exports.renderGZHLink = P, exports.dynamicRegexTest = A, exports.calculateRawDistance = k, exports.isMixed = C, exports.default = {
  isAgent: T,
  appendParams: I,
  formatTime: a,
  formatDate: n,
  addDate: s,
  showTime: i,
  validIdCard: c,
  isEnOrNum: u,
  format: d,
  formatgetTime: p,
  weekFormat: f,
  weekDayFormat: g,
  qgTimeFormat: x,
  parseDate: m,
  sortName: h,
  getCardId: H,
  getDateformat: o,
  getUnionid: y,
  addMonth: D,
  handleImageError: v,
  objToStringUrl: M,
  stringUrlToObj: b,
  handleImageLoaded: w,
  formatObj: B,
  getDayDiff: S,
  renderUuid: Y,
  getWebpSupport: q,
  formatPriceCalendarDate: Z,
  formatCalendarDate: G,
  formatUnionCalendarDate: V,
  keepNum: z,
  getWeekDay: J,
  diffDays: W,
  trimStartEnd: X,
  trimAll: K,
  renderGZHLink: P,
  dynamicRegexTest: A,
  calculateRawDistance: k,
  isMixed: C
};