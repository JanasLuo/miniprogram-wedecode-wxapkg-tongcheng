function t() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
    e = arguments[1],
    n = arguments[2],
    r = arguments[3],
    i = arguments[4],
    s = getCurrentPages(),
    c = "nopage";
  return s.length && (c = s[s.length - 1].route || "nopage"), l ? ((0, o.ev)(c, 2e3, "订阅消息授权连续调用"), new Promise((function(t, e) {}))) : (l = !0, clearTimeout(f), f = setTimeout((function() {
    l && (l = !1)
  }), 2e3), a.tmplIdsLen = t.length, new Promise((function(s, a) {
    if (wx.requestSubscribeMessage) {
      var f = u[c] || {};
      f.start && f.start(), wx.requestSubscribeMessage({
        tmplIds: t,
        success: function(u) {
          var a = {};
          t.forEach((function(t, e) {
            a[t] = "accept" == u[t] ? 1 : 2
          })), r(a), f.success && f.success(u);
          var l = i();
          (0, o.ev)(c, 2e3, "订阅消息授权", "^状态:成功^调用账户:" + l + "^模板类型:[" + e + "]^模板ID:" + JSON.stringify(t) + "^调用类型:" + n + "^res:" + JSON.stringify(u)), "function" == typeof s && s(u), console.log(u, "success")
        },
        fail: function(r) {
          f.fail && f.fail(r), console.log(r, "fail");
          var s = i();
          (0, o.ev)(c, 2e3, "订阅消息授权", "^状态:失败^调用账户:" + s + "^模板类型:[" + e + "]^模板ID:" + JSON.stringify(t) + "^调用类型:" + n + "^失败原因：" + JSON.stringify(r)), "function" == typeof a && a(r)
        },
        complete: function(t) {
          l = !1, f.complete && f.complete(t)
        }
      })
    } else l = !1, "function" == typeof a && a({
      msg: "不支持订阅消息"
    })
  })))
}

function e() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    e = arguments[1];
  c.getUnionid((function(n, r) {
    s.requestData({
      data: {
        uid: n,
        oid: r,
        act: e,
        tpl: t
      },
      method: "POST",
      url: "https://wx.17u.cn/wxpns/collector/subscribe",
      header: {
        "content-type": "application/json"
      },
      success: function(t) {},
      fail: function(t) {}
    })
  }), (function() {}), !1, !0)
}

function n() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    e = arguments[1];
  return e && Array.isArray(e) && 0 !== e.length ? void c.getUnionid((function(n, r) {
    var i = e.map((function(e) {
      var n = {};
      return e.tmplIds && Array.isArray(e.tmplIds) && e.tmplIds.forEach((function(e) {
        t.hasOwnProperty(e) && (n[e] = t[e])
      })), {
        act: e.account,
        tpl: n
      }
    }));
    s.requestData({
      data: {
        uid: n,
        oid: r,
        accTpls: i
      },
      method: "POST",
      url: "https://wx.17u.cn/wxpns/collector/multsubscribe",
      header: {
        "content-type": "application/json"
      },
      success: function(t) {},
      fail: function(t) {}
    })
  }), (function() {}), !1, !0) : void console.warn("reportMultiAccount: accTpls参数无效")
}
var r, i = require("../../../util/regenerator-runtime"),
  o = ((r = i) && r.__esModule, require("../../../util/common.js")),
  s = require("../../../util/util.js"),
  c = require("../../../util/userInfo.js"),
  u = {},
  a = {},
  l = !1,
  f = "",
  p = 0,
  m = "3.12.1";
module.exports = {
  Subscription: function() {
    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      r = arguments[1],
      i = arguments[2],
      o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "按钮";
    return t(n, i, o, (function(t) {
      return e(t, r)
    }), (function() {
      return r
    }))
  },
  SubscriptionMultiAccount: function(e, r) {
    var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "按钮";
    if (!e || !Array.isArray(e) || 0 === e.length) return Promise.reject({
      msg: "accTpls参数无效"
    });
    var o = [];
    return e.forEach((function(t) {
      t.tmplIds && Array.isArray(t.tmplIds) && t.tmplIds.forEach((function(t) {
        -1 === o.indexOf(t) && o.push(t)
      }))
    })), 0 === o.length ? Promise.reject({
      msg: "accTpls中未找到有效的模板ID"
    }) : t(o, r, i, (function(t) {
      return n(t, e)
    }), (function() {
      return e ? JSON.stringify(e.map((function(t) {
        return t.account
      }))) : ""
    }))
  },
  canSubscribe: function() {
    if (p > 0) return p;
    if (wx.requestSubscribeMessage) {
      var t = wx.getSystemInfoSync();
      return p = (p = /iOS/.test(t.system) ? (0, o.compareVersion)("7.0.6", t.version) >= 0 : /Android/.test(t.system) ? (0, o.compareVersion)("7.0.7", t.version) >= 0 : !/HarmonyOS/.test(t.system)) ? 3 : 2
    }
    return p = 1
  },
  isSupportSubscribeMax5: function() {
    try {
      var t = wx.getSystemInfoSync(),
        e = t.platform || "";
      if ("ios" !== e && "android" !== e) return !1;
      var n = t.SDKVersion || "";
      return wx.tcUtil.compareVersion(n, m) >= 0
    } catch (t) {
      return !1
    }
  },
  SubscriptionCallBack: u,
  tmplIdsInfo: a
};