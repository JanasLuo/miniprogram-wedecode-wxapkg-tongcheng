var e = require("../../../@babel/runtime/helpers/typeof");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return JSON.parse(JSON.stringify(e))
}

function n(e) {
  var t = void 0;
  if ("object" == (void 0 === e ? "undefined" : c(e)))
    for (var r in t = U(e) ? [] : {}, e) t[r] = z(e[r]) ? n(e[r]) : e[r];
  else t = e;
  return t
}

function o(e, t) {
  var r = new RegExp("(^|&)" + e + "=([^&]*)(&|$)", "i");
  if (t.split("?") && t.split("?")[1]) {
    var n = t.split("?")[1].match(r);
    return null != n ? decodeURIComponent(n[2]) : null
  }
  return null
}

function i(e) {
  var t = {};
  return e.replace(/(?:[?&]+)([^&]+)=([^&]+)/g, (function(e, r, n) {
    t[decodeURIComponent(r)] = decodeURIComponent(n)
  })), t
}

function a(e) {
  for (var t = [{
      score: 4.9,
      desc: "超级棒"
    }, {
      score: 4.7,
      desc: "棒极啦"
    }, {
      score: 4.5,
      desc: "非常好"
    }, {
      score: 4.2,
      desc: "挺好哒"
    }, {
      score: 3.8,
      desc: "还不错"
    }, {
      score: 3.5,
      desc: "还可以"
    }, {
      score: 0,
      desc: "一般般"
    }], r = 0; r < t.length; r++) {
    var n = t[r];
    if (e >= n.score) return n.desc
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.removeDuplicates = exports.newSetImageSize = exports.goodRtDesc = exports.formatUrl = exports.getUrlParam = exports.deepClone = exports.clone = exports.isArray = exports.isString = exports.isObject = exports.requestDataBefore = exports.checkMail = exports.checkIdCard = exports.checkUserName = exports.checkPhone = exports.getCardTypeItemById = exports.getCardTypeList = exports.getCardNum = exports.getCardName = exports.floatObj = exports.getFullAge = exports.getDecimal = exports.setImageSize = exports.trim = exports.showToast = exports.getWeekDay = exports.setGlobalSceneryCityInfo = exports.hotelStarNameWidth = void 0;
var s = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  c = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  u = (t(require("../../../util/util")), require("../../../util/md5")),
  d = t(require("./config")),
  l = t(require("./api")),
  p = d.default.encryptionConfig[0],
  f = getApp(),
  m = [{
    id: 1,
    name: "身份证"
  }, {
    id: 2,
    name: "护照"
  }, {
    id: 6,
    name: "港澳通行证"
  }, {
    id: 7,
    name: "台胞证"
  }],
  x = {
    1: {
      index: 0,
      id: 1,
      name: "身份证",
      typeId: "6050201"
    },
    2: {
      index: 1,
      id: 2,
      name: "护照",
      typeId: "6050202"
    },
    3: {
      index: 2,
      id: 3,
      name: "驾照",
      typeId: ""
    },
    4: {
      index: 3,
      id: 4,
      name: "军人证",
      typeId: ""
    },
    5: {
      index: 4,
      id: 5,
      name: "回乡证",
      typeId: "6050209"
    },
    6: {
      index: 5,
      id: 6,
      name: "港澳通行证",
      typeId: "6050204"
    },
    7: {
      index: 6,
      id: 7,
      name: "台胞证",
      typeId: "6050203"
    },
    8: {
      index: 7,
      id: 8,
      name: "其他",
      typeId: ""
    },
    9: {
      index: 8,
      id: 9,
      name: "台湾通行证",
      typeId: ""
    },
    10: {
      index: 9,
      id: 10,
      name: "国际海员证",
      typeId: ""
    },
    11: {
      index: 10,
      id: 11,
      name: "出生证",
      typeId: ""
    },
    12: {
      index: 11,
      id: 12,
      name: "户口簿",
      typeId: ""
    },
    20: {
      index: 12,
      id: 20,
      name: "永居证",
      typeId: "6050210"
    }
  },
  g = function(e) {
    return !!e && e.replace(/^\s+|\s+$/gm, "")
  },
  h = function(e) {
    wx.showToast({
      title: e,
      icon: "none"
    })
  },
  y = function(e, t) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "00";
    if (!e) return null;
    if (0 == e.indexOf("//") && (e = "https:" + e), -1 != e.indexOf("http:") && -1 == e.indexOf("file.wanchengly.com") && (e = e.replace("http:", "https:")), "elong" == r) return e.replace(/ori/, t);
    var n = "_600x300_00";
    "-1" == r && (n = ""), t && -1 === t.indexOf("_") && (t = "_" + t + "_" + r);
    var o = /_[0-9]{2,3}x[0-9]{2,3}_[0-9]?[0-9]/,
      i = /_[0-9]{2,3}x[0-9]{2,3}_[0-9]?[0-9]$/;
    if ("-1" == r && o.test(e)) return e.replace(o, "");
    if (o.test(e) && i.test(t)) return e.replace(o, t);
    if (o.test(e) || e.indexOf("upload.17u.com") > -1 || e.indexOf("file.40017.cn") > -1 || e.indexOf("file.wanchengly.com") > -1) return e;
    if (!o.test(e) && (e.indexOf("pic5.40017.cn") >= 0 || e.indexOf("pic4.40017.cn") >= 0)) {
      var a = e.split(".");
      if (a.length > 1 && (a[a.length - 2] = a[a.length - 2] + (t || n), e = a.join(".")), f.wlGlobalData.isSupportWebp) {
        var s = a[a.length - 1].toLowerCase();
        ("png" === s || "jpg" === s || "jpeg" === s) && (e += ".webp")
      }
    }
    return e
  },
  v = function(e, t) {
    return e = (e = (e = Number(e)).toFixed(t)).replace(/(\d*)(\.)(\d*)/, (function(e, t, r, n) {
      return "00" === n ? t : (/\d0/.test(n) && (n = n[0]), t + "." + n)
    })), Number(e)
  },
  b = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "day";
    if (!e) return -1;
    var n = void 0,
      o = (e = e.replace(/-/g, "/")).split("/"),
      i = o[0],
      a = o[1],
      s = o[2],
      c = "",
      u = "",
      d = "";
    if (t) {
      var l = (t = t.replace(/-/g, "/")).split("/");
      c = parseInt(l[0]), u = parseInt(l[1]), d = parseInt(l[2])
    } else {
      var p = new Date;
      c = p.getFullYear(), u = p.getMonth() + 1, d = p.getDate()
    }
    if (c == i) n = 0;
    else {
      var f = c - i;
      if (f > 0) {
        if ("year" == r) return f;
        if (u == a) {
          var m = d - s;
          n = 0 > m ? f - 1 : f
        } else {
          var x = u - a;
          n = 0 > x ? f - 1 : f
        }
      } else n = -1
    }
    return n
  },
  I = function(e) {
    var t = new Date(e.replace(/-/g, "/"));
    return "日一二三四五六".charAt(t.getDay())
  },
  O = function() {
    function e(e) {
      var t = {
        times: 1,
        num: 0
      };
      if (function(e) {
          return Math.floor(e) === e
        }(e)) return t.num = e, t;
      var r = e + "",
        n = r.indexOf("."),
        o = r.substr(n + 1).length,
        i = Math.pow(10, o),
        a = Number(e.toString().replace(".", ""));
      return t.times = i, t.num = a, t
    }

    function t(t, r, n, o) {
      var i = e(t),
        a = e(r),
        s = i.num,
        c = a.num,
        u = i.times,
        d = a.times,
        l = u > d ? u : d;
      switch (o) {
        case "add":
          return (u === d ? s + c : u > d ? s + c * (u / d) : s * (d / u) + c) / l;
        case "subtract":
          return (u === d ? s - c : u > d ? s - c * (u / d) : s * (d / u) - c) / l;
        case "multiply":
          return s * c / (u * d);
        case "divide":
          return s / c * (d / u)
      }
    }
    return {
      add: function(e, r, n) {
        return t(e, r, 0, "add")
      },
      subtract: function(e, r, n) {
        return t(e, r, 0, "subtract")
      },
      multiply: function(e, r, n) {
        return t(e, r, 0, "multiply")
      },
      divide: function(e, r, n) {
        return t(e, r, 0, "divide")
      }
    }
  }(),
  S = function(e) {
    var t = x[e];
    return t ? t.name : ""
  },
  w = function(e) {
    var t = x[e];
    return t ? t.typeId : ""
  },
  C = function() {
    return m
  },
  D = function(e) {
    return x[e]
  },
  _ = {
    phone: /^(13[0-9]|14[1345678]|15[0-9]|16[6]|17[0135678]|18[0-9]|19[89])[0-9]{8}$/,
    mail: /^[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)*@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/,
    idcard: /^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/,
    idcard15: /^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$/,
    username: /^[\u4e00-\u9fa5\sa-zA-Z]{2,100}$/,
    enterprisename: /^[\u4e00-\u9fa5\sa-zA-Z（）()]{2,}$/,
    flight: /^([a-zA-z]|\d){4,7}$/,
    loginpwd: /(?!^[0-9]+$)(?!^[A-z]+$)(?!^[^A-z0-9]+$)^.{6,20}$/
  },
  N = function(e) {
    return _.phone.test(e)
  },
  j = function(e) {
    return _.username.test(e)
  },
  $ = function(e) {
    return 15 == e.length ? /^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$/.test(e) : 18 == e.length ? function(e) {
      var t = !0;
      if (e = g(e))
        if (15 != e.length || /^\d{8}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])\d{3}$/i.test(e))
          if (15 == e.length || /^\d{6}(18|19|20)\d{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])\d{3}(\d|X)$/i.test(e))
            if ({
                11: "北京",
                12: "天津",
                13: "河北",
                14: "山西",
                15: "内蒙古",
                21: "辽宁",
                22: "吉林",
                23: "黑龙江 ",
                31: "上海",
                32: "江苏",
                33: "浙江",
                34: "安徽",
                35: "福建",
                36: "江西",
                37: "山东",
                41: "河南",
                42: "湖北 ",
                43: "湖南",
                44: "广东",
                45: "广西",
                46: "海南",
                50: "重庆",
                51: "四川",
                52: "贵州",
                53: "云南",
                54: "西藏 ",
                61: "陕西",
                62: "甘肃",
                63: "青海",
                64: "宁夏",
                65: "新疆",
                71: "台湾",
                81: "香港",
                82: "澳门",
                91: "国外 "
              } [e.substr(0, 2)]) {
              if (18 == e.length) {
                e = e.split("");
                for (var r = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2], n = [1, 0, "X", 9, 8, 7, 6, 5, 4, 3, 2], o = 0, i = 0; 17 > i; i++) o += e[i] * r[i];
                n[o % 11] != e[17].toUpperCase() && (t = !1)
              }
            } else t = !1;
      else t = !1;
      else t = !1;
      else t = !1;
      return t
    }(e) : void 0
  },
  A = function(e) {
    return _.mail.test(e)
  },
  k = function(e) {
    return "[object String]" === Object.prototype.toString.call(e)
  },
  z = function(e) {
    return "[object Object]" == Object.prototype.toString.call(e)
  },
  U = function(e) {
    return "[object Array]" == Object.prototype.toString.call(e)
  },
  M = function(e) {
    var t = e.data,
      r = e.url,
      n = e.header,
      o = e.method,
      i = e.timeout,
      a = e.success,
      c = e.fail,
      d = (new Date).getTime(),
      f = t.UnionId || Math.floor(1e3 * Math.random()),
      m = r.split("/"),
      x = m[m.length - 1],
      g = s({}, t, {
        account: p.account,
        timestamp: d,
        GUID: f,
        sign: (0, u.md5)(p.account + p.key + x + d + f)
      });
    l.default.request({
      url: r,
      header: n || {},
      method: o,
      data: g,
      timeout: i,
      success: function(e) {
        "function" == typeof a && a(e)
      },
      fail: function(e) {
        "function" == typeof cb && c("err")
      }
    })
  },
  T = function(e) {
    var t = e.cityId,
      r = void 0 === t ? "" : t,
      n = e.cityName,
      o = {
        cityId: r,
        cityName: void 0 === n ? "" : n
      };
    f.wlGlobalData ? f.wlGlobalData.sceneryCityInfo = o : f.wlGlobalData = {
      sceneryCityInfo: o
    }
  },
  W = function(e, t) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "00";
    if (!e) return null;
    if (0 == e.indexOf("//") && (e = "https:" + e), -1 != e.indexOf("http:") && -1 == e.indexOf("file.wanchengly.com") && (e = e.replace("http:", "https:")), "elong" == r) return e.replace(/ori/, t);
    var n = "_600x300_00";
    "-1" == r && (n = ""), t && -1 === t.indexOf("_") && (t = "_" + t + "_" + r);
    var o = /_[0-9]{2,3}x[0-9]{2,3}_[0-9]?[0-9]/,
      i = /_[0-9]{2,3}x[0-9]{2,3}_[0-9]?[0-9]$/;
    if ("-1" == r && o.test(e)) return e.replace(o, "");
    if (o.test(e) && i.test(t)) return e.replace(o, t);
    if (o.test(e) || e.indexOf("upload.17u.com") > -1 || e.indexOf("file.40017.cn") > -1 || e.indexOf("file.wanchengly.com") > -1) return e;
    if (!o.test(e) && (e.indexOf("pic5.40017.cn") >= 0 || e.indexOf("pic4.40017.cn") >= 0 || e.indexOf("elongstatic.com") >= 0)) {
      var a = e.split(".");
      if (a.length > 1 && (a[a.length - 2] = a[a.length - 2] + (t || n), e = a.join(".")), f.wlGlobalData.isSupportWebp) {
        var s = a[a.length - 1].toLowerCase();
        ("png" === s || "jpg" === s || "jpeg" === s) && (e += ".webp")
      }
    }
    return e
  },
  q = function(e, t, r, n) {
    var o = new Map;
    return e.forEach((function(e) {
      var i = e[t];
      if (o.has(i)) {
        if (r) {
          var a = o.get(i)[r],
            s = e[r];
          a !== n && s === n && o.set(i, e)
        }
      } else o.set(i, e)
    })), Array.from(o.values())
  },
  G = function(e) {
    var t = /^[\u4e00-\u9fa5]{4}$/.test(e.starName),
      r = /^[\u4e00-\u9fa5]{3}$/.test(e.starName),
      n = /^[\u4e00-\u9fa5]{2}$/.test(e.starName),
      o = !(/^[\u4e00-\u9fa5]{1}$/.test(e.starName) || n || r || t);
    return {
      notFixedWidth: o,
      tagWidth: !o && {
        1: 32,
        2: 52,
        3: 72,
        4: 92
      } [e.starName.length] || 0
    }
  };
exports.hotelStarNameWidth = G, exports.setGlobalSceneryCityInfo = T, exports.getWeekDay = I, exports.showToast = h, exports.trim = g, exports.setImageSize = y, exports.getDecimal = v, exports.getFullAge = b, exports.floatObj = O, exports.getCardName = S, exports.getCardNum = w, exports.getCardTypeList = C, exports.getCardTypeItemById = D, exports.checkPhone = N, exports.checkUserName = j, exports.checkIdCard = $, exports.checkMail = A, exports.requestDataBefore = M, exports.isObject = z, exports.isString = k, exports.isArray = U, exports.clone = r, exports.deepClone = n, exports.getUrlParam = o, exports.formatUrl = i, exports.goodRtDesc = a, exports.newSetImageSize = W, exports.removeDuplicates = q, exports.default = {
  hotelStarNameWidth: G,
  setGlobalSceneryCityInfo: T,
  getWeekDay: I,
  showToast: h,
  trim: g,
  setImageSize: y,
  getDecimal: v,
  getFullAge: b,
  floatObj: O,
  getCardName: S,
  getCardNum: w,
  getCardTypeList: C,
  getCardTypeItemById: D,
  checkPhone: N,
  checkUserName: j,
  checkIdCard: $,
  checkMail: A,
  requestDataBefore: M,
  isObject: z,
  isString: k,
  isArray: U,
  clone: r,
  deepClone: n,
  getUrlParam: o,
  formatUrl: i,
  goodRtDesc: a,
  newSetImageSize: W,
  removeDuplicates: q
};