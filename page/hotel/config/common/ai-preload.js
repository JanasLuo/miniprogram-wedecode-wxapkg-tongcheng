function e(e, r) {
  var n = t().$api,
    a = +(r ? +r.isOutLand : t().getRegionType()) || 0,
    i = getApp().globalData,
    o = i.scene;
  return ![
    ["walletEntry", i.wallet],
    ["scene", o],
    ["isOutLand", a],
    ["userLevel", n.getCache("el-ul")],
    ["appfrom", +t().getAppfrom()],
    ["ch", n.getCookie("ch")],
    ["of", n.getCookie("outerFrom")],
    ["if", n.getCookie("innerFrom")]
  ].some((function(r) {
    var t = r[0],
      n = r[1];
    return function(e, r, t) {
      return Array.isArray(e) && e.length && t && !e.includes(r)
    }(e[t], n, t)
  }))
}

function r(r, a) {
  var i = t(),
    o = i.$api,
    l = i.$utils,
    u = n(),
    c = u.enable,
    s = u.pageConfig;
  if (c && s) {
    for (var g = n().pageConfig[r], f = g.canPreloadExt, d = void 0 === f ? [] : f, h = g.rule, p = l.cloneJson(h), C = {}, m = o.getCookie("tunionid"), A = 0; A < d.length; A++) {
      var v = d[A],
        L = v.reg,
        _ = v.canPreload;
      if (Array.isArray(L.userList)) {
        if (L.userList.includes(m)) {
          C = _, p.inWhiteList = !0;
          break
        }
      } else if (Object.keys(L).length > 0 && e(L, a)) {
        C = _;
        break
      }
    }
    return p.canPreload = Object.assign(p.canPreload || {}, C), p
  }
}

function t() {
  return wx.tn.getShadowInstance()
}

function n() {
  return t().$api.getCache("HOT_CONFIG_AI_PRELOAD_RULE") || {}
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), module.exports = {
  getRule: n,
  calcRule: r,
  getAbGroup: function(e) {
    var r = "DetailToBooking" === e ? "AI_PRELOAD_GROUP_DETAIL" : "";
    return t().$api.getCache(r)
  },
  getCacheTime: function(e, n) {
    var a = r(e, {
      isOutLand: n
    });
    return t().$utils.get(a, "cacheTime")
  },
  checkPermission: function(a, i) {
    try {
      var o = t(),
        l = o.$utils,
        u = o.$api,
        c = "el-preload-rule";
      if ("0" === u.getCache(c) || "0" === u.getCache(c + "." + a)) return;
      if (!l.isSdkPass("2.19.2") || !wx.getFileSystemManager) return;
      if (u.getCache("wx_preload_limit_mode")) return;
      var s = n(),
        g = s.enable,
        f = s.pageConfig;
      if (!(g && f && f[a] && f[a].enable && f[a].rule)) return;
      return e(r(a, i), i)
    } catch (e) {
      console.error("@@@ checkRule.elPreloadRule.error", e)
    }
  },
  getCalendarTimeLimit: function(e) {
    var r = 30;
    try {
      var n = t(),
        a = n.$utils,
        i = n.$api.getCache("HOT_CONFIG_CALENDAR_DATE_LIMIT");
      (r = +e > 0 ? a.get(i, "outland.liveDays") : a.get(i, "inland.liveDays")) || (r = 30)
    } catch (e) {
      console.error("@@@ getCalendarTimeLimit.error", e)
    }
    return r
  }
};