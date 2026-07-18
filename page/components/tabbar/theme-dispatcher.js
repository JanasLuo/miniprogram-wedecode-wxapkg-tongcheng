var n = require("../../../@babel/runtime/helpers/typeof");

function t(n) {
  if (!(C > 0)) {
    C++;
    try {
      (0, h.ev)("page/home/index/index", 2e3, "主题皮肤", "^皮肤:" + (n ? "有" : "无") + "^皮肤ID:" + (n ? n.skinId : "") + "^", "微信同程入口-公共-小程序", "曝光")
    } catch (n) {}
  }
}

function e(n, t) {
  var e = "应用";
  n && n.skinId ? n && t && n.skinId != t.skinId && (e = "更换") : e = "取下";
  try {
    (0, h.ev)("page/home/index/index", 2e3, "主题皮肤", "^动作:" + e + "^皮肤ID:" + (n ? n.skinId : "") + "^", "微信同程入口-公共-小程序", "切换")
  } catch (n) {}
}

function r() {
  var n = new Date;
  return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0")
}

function i(n) {
  try {
    return wx.getStorageSync(n)
  } catch (n) {
    return null
  }
}

function o(n, t) {
  try {
    wx.setStorageSync(n, t)
  } catch (n) {}
}

function a(n) {
  try {
    wx.removeStorageSync(n)
  } catch (n) {}
}

function u(n) {
  O.forEach((function(t) {
    try {
      t(n)
    } catch (n) {}
  }))
}

function c(n) {
  var t = String(n || "").split("."),
    e = parseInt(t[0], 10) || 0,
    r = parseInt(t[1], 10) || 0,
    i = parseInt(t[2], 10) || 0;
  return Number(String(e) + String(r).padStart(2, "0") + String(i).padStart(2, "0"))
}

function l() {
  if (null !== x) return x;
  var n = i(m);
  return n && "object" === (void 0 === n ? "undefined" : p(n)) ? x = n : null
}

function f(n) {
  n && "object" === (void 0 === n ? "undefined" : p(n)) && (e(n, x), x = n, o(m, n), u(n))
}

function s() {
  var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
  x = null, a(m), u(null), 0 == n && e(null, x)
}

function d() {
  var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
  return g(n, t).then((function(n) {
    return n ? (f(n), n) : (s(1), null)
  }))
}

function S(n) {
  var t = function(n) {
      for (var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", e = String(n || "").replace(/\s/g, ""), r = [], i = 0; i < e.length;) {
        var o = t.indexOf(e.charAt(i++)),
          a = t.indexOf(e.charAt(i++)),
          u = e.charAt(i++),
          c = e.charAt(i++),
          l = t.indexOf(u),
          f = t.indexOf(c);
        if (0 > o || 0 > a) break;
        r.push(o << 2 | a >> 4), "=" !== u && l >= 0 && r.push((15 & a) << 4 | l >> 2), "=" !== c && f >= 0 && r.push((3 & l) << 6 | f)
      }
      for (var s = "", d = "", S = 0; S < r.length; S++) s += String.fromCharCode(r[S]), d += "%" + ("0" + r[S].toString(16)).slice(-2);
      try {
        return decodeURIComponent(d)
      } catch (n) {
        return s
      }
    }(n.wxSkinConfigStr.replace(I, "")),
    e = JSON.parse(t);
  return e.skinId = n.skinId || "", e
}

function g(n, t) {
  return new Promise((function(e, r) {
    k((function(i, o, a, u) {
      var l = n ? {
        skinId: n,
        orderNo: t
      } : {};
      y({
        url: b,
        header: {
          "Content-Type": "application/json",
          platform: 3,
          secToken: u || "",
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: "POST",
        data: Object.assign({
          deviceId: getApp().fp,
          versionNumber: c(getApp().appVersion)
        }, l),
        success: function(n) {
          var t = n.data,
            i = t && t.data;
          if (function(n, t) {
              return n && 200 === n.code && t
            }(t, i))
            if (i.wxSkinConfigStr) try {
              e(S(i))
            } catch (n) {
              r(n)
            } else e(null);
            else r(new Error(t && t.msg || "fetch skin failed"))
        },
        fail: r
      })
    }), r)
  }))
}
var p = "function" == typeof Symbol && "symbol" == n(Symbol.iterator) ? function(t) {
    return n(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : n(t)
  },
  h = require("../../../util/common"),
  k = require("../../../util/userInfo").getUnionid,
  y = require("../../../util/util").requestData,
  m = "tcel_current_skin",
  v = "tcel_skin_last_visit_date",
  I = "3sldJxRNDasd43qa",
  b = "https://wx.17u.cn/membercenteruserapi/member/skin/querySkinDetail",
  x = null,
  w = null,
  C = 0,
  O = [];
module.exports = {
  getCurrentSkin: function() {
    var n = l();
    return i(v) !== r() ? w || (w = d().then((function(n) {
      return o(v, r()), t(n), n
    })).catch((function(n) {
      return console.warn("getCurrentSkin loadSkinById failed:", n), t(null), null
    })).finally((function() {
      w = null
    }))) : t(n), n
  },
  setSkin: f,
  clearSkin: s,
  handleSkinImageError: function(n) {
    var t = n && n.currentTarget && n.currentTarget.dataset && n.currentTarget.dataset.skinSrc;
    (function(n) {
      var t = l();
      return !(!t || !n) && Object.keys(t).some((function(e) {
        return t[e] === n
      }))
    })(t) && (console.warn("skin image load failed, fallback to default skin:", t, n && n.detail), a(v), s(1))
  },
  loadSkinById: d,
  loadSkinByCfg: function(n, t) {
    return t && n && "object" === (void 0 === n ? "undefined" : p(n)) && (n.skinId = t), f(n), Promise.resolve(n)
  },
  onSkinChange: function(n) {
    O.push(n)
  },
  offSkinChange: function(n) {
    var t = O.indexOf(n); - 1 !== t && O.splice(t, 1)
  }
};