function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e) {
  var t = e.url,
    r = e.params,
    a = e.type,
    n = (0, o.getCurrentPageData)();
  i.default.putData({
    event_id: a,
    event_name: a,
    target: t,
    extend_info: {
      data: n,
      params: r
    }
  })
}
require("../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
    }
    return e
  },
  a = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        a = !0,
        n = !1,
        i = void 0;
      try {
        for (var o, u = e[Symbol.iterator](); !(a = (o = u.next()).done) && (r.push(o.value), !t || r.length !== t); a = !0);
      } catch (e) {
        n = !0, i = e
      } finally {
        try {
          !a && u.return && u.return()
        } finally {
          if (n) throw i
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var a = t[r];
        a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, a.key, a)
      }
    }
    return function(t, r, a) {
      return r && e(t.prototype, r), a && e(t, a), t
    }
  }(),
  i = e(require("./Tracer")),
  o = require("./proxy"),
  u = require("./util"),
  l = e(require("./config")),
  c = function() {
    function e() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, e)
    }
    return n(e, null, [{
      key: "isMpPageNow",
      value: function() {
        var t = e.getCurrentRoutePath.call(this);
        return /^page\/top/.test(t)
      }
    }, {
      key: "isFirstPage",
      value: function() {}
    }, {
      key: "getWhichPage",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          t = getCurrentPages() || [];
        return t[t.length - 1 + e] || {}
      }
    }, {
      key: "getLastPage",
      value: function() {
        return e.getWhichPage(-1)
      }
    }, {
      key: "getCurrentPage",
      value: function() {
        return e.getWhichPage()
      }
    }, {
      key: "getCurrentUrl",
      value: function() {
        return this.route ? this.route + "?" + (0, u.objToStringUrl)(this.options) : e.getCurrentRoutePath() + "?" + (0, u.objToStringUrl)(e.getOptions())
      }
    }, {
      key: "getCurrentRoutePath",
      value: function() {
        return this.route ? this.route : e.getCurrentPage().route || ""
      }
    }, {
      key: "getOptions",
      value: function() {
        if (this.options) return this.options;
        var e = getCurrentPages() || [];
        return (e[e.length - 1] || {}).options || {}
      }
    }, {
      key: "getCurrentPageConfig",
      value: function() {
        return e._pageConfig[e.getCurrentRoutePath.call(this)] || {}
      }
    }, {
      key: "getCurrentPageId",
      value: function() {
        return e.getCurrentPageConfig().id || ""
      }
    }, {
      key: "getCurrentPageCh",
      value: function() {
        return e.getCurrentPageConfig().ch || ""
      }
    }, {
      key: "formatCh",
      value: function(t) {
        return t || e.getCurrentPageCh.call(this) || e.defaultCh
      }
    }, {
      key: "readCh",
      value: function() {
        var t = e.getOptions.call(this);
        return e.formatCh.call(this, t.ch)
      }
    }, {
      key: "getNewCh",
      value: function(t) {
        t = e.formatCh.call(this, t);
        var r = e.getOptions.call(this);
        if (!t) return r.ch || "";
        var a = function(e) {
            return Array.isArray(e) ? e : Array.from(e)
          }(String(r.ch || "").split(",")),
          n = a[0],
          i = a.slice(1);
        return i.push(t), i.length > 2 && i.shift(), [n].concat(function(e) {
          if (Array.isArray(e)) {
            for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
            return r
          }
          return Array.from(e)
        }(i)).filter((function(e) {
          return e
        })).join(",")
      }
    }, {
      key: "getIf",
      value: function() {
        return e.getOptions.call(this).if || e.defaultIf
      }
    }, {
      key: "getOf",
      value: function() {
        return e.getOptions.call(this).of || e.defaultOf
      }
    }, {
      key: "getRefid",
      value: function() {
        var t = e.getOptions.call(this);
        return t.refid || t.wxrefid || t.refId || getApp().globalData.wxrefid || l.default.defaultRefid || ""
      }
    }, {
      key: "_getTraceRefid",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return t.refid || t.wxrefid || t.refId || e.getRefid.call(this)
      }
    }, {
      key: "_fillTraceParams",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          a = arguments[2],
          n = e._getTraceRefid.call(this, r);
        return t.ch = a, t.if = r.if || e.getIf.call(this), t.of = r.of || e.getOf.call(this), t.refid = n, t.wxrefid = n, t
      }
    }, {
      key: "_formatUrl",
      value: function(t) {
        var n = t.url,
          i = t.params,
          o = void 0 === i ? {} : i,
          l = n.split("?"),
          c = a(l, 2),
          s = c[0],
          f = c[1],
          g = (0, u.stringUrlToObj)(f),
          h = g.ch || e.getNewCh.call(this, o.ch),
          p = g.src || g.url;
        if (s && s.includes("page/home/webview") && p && ["scenery_2", "ticketfun"].some((function(e) {
            return p.includes(e)
          }))) {
          [encodeURIComponent("https://"), encodeURIComponent("http://")].some((function(e) {
            return p.includes(e)
          })) && (p = decodeURIComponent(p));
          var d = p.split("?"),
            v = a(d, 2),
            y = v[0],
            m = v[1],
            C = {};
          m && (C = (0, u.stringUrlToObj)(m)), e._fillTraceParams.call(this, C, C, h), getApp().wlGlobalData.outtrack && (C.outtrack = getApp().wlGlobalData.outtrack);
          var b = (0, u.objToStringUrl)(C);
          p = encodeURIComponent(y + "?" + b), g.src ? g.src = p : g.url = p
        }
        o = r({}, o, g), e._fillTraceParams.call(this, o, g, h);
        var k = (0, u.objToStringUrl)(o);
        return s.includes("?") ? "" + s + k : s + "?" + k
      }
    }, {
      key: "back",
      value: function() {
        var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = e.getWhichPage(-Math.abs(r.delta || 1)),
          n = (0, o.getCurrentPageData)(),
          l = r.fail;
        t({
          url: a.route + "?" + (0, u.objToStringUrl)(a.options),
          params: a.options,
          type: "back"
        }), wx.navigateBack(Object.assign({}, r, {
          fail: function(t) {
            var r = t.toString();
            i.default.putData({
              event_id: "backError",
              event_name: "backError",
              log_level: "error",
              error_msg: r,
              target: r,
              extend_info: {
                data: n,
                error: r
              }
            }), "function" == typeof l && l.call(this, t), e.reLaunch({
              url: "/page/home/shadow/index?tab=24"
            })
          }
        }))
      }
    }, {
      key: "go",
      value: function(r) {
        var a = r.url,
          n = r.params,
          i = void 0 === n ? {} : n,
          o = r.success,
          u = void 0 === o ? function() {} : o,
          l = r.complete,
          c = void 0 === l ? function() {} : l,
          s = r.events,
          f = void 0 === s ? {} : s;
        t({
          url: a = e._formatUrl.call(this, {
            url: a,
            params: i
          }),
          params: i,
          type: "go"
        }), wx.navigateTo({
          url: a,
          success: u,
          complete: c,
          events: f
        })
      }
    }, {
      key: "redirectTo",
      value: function(r) {
        var a = r.url,
          n = r.params,
          i = void 0 === n ? {} : n,
          o = r.success,
          u = void 0 === o ? function() {} : o,
          l = r.complete,
          c = void 0 === l ? function() {} : l;
        t({
          url: a = e._formatUrl.call(this, {
            url: a,
            params: i
          }),
          params: i,
          type: "redirectTo"
        }), wx.redirectTo({
          url: a,
          success: u,
          complete: c
        })
      }
    }, {
      key: "switchTab",
      value: function(r) {
        var a = r.url,
          n = r.params,
          i = void 0 === n ? {} : n,
          o = r.success,
          u = void 0 === o ? function() {} : o,
          l = r.complete,
          c = void 0 === l ? function() {} : l;
        t({
          url: a = e._formatUrl.call(this, {
            url: a,
            params: i
          }),
          params: i,
          type: "switchTab"
        }), wx.switchTab({
          url: a,
          success: u,
          complete: c
        })
      }
    }, {
      key: "reLaunch",
      value: function(r) {
        var a = r.url,
          n = r.params,
          i = void 0 === n ? {} : n,
          o = r.success,
          u = void 0 === o ? function() {} : o,
          l = r.complete,
          c = void 0 === l ? function() {} : l;
        t({
          url: a = e._formatUrl.call(this, {
            url: a,
            params: i
          }),
          params: i,
          type: "reLaunch"
        }), wx.reLaunch({
          url: a,
          success: u,
          complete: c
        })
      }
    }]), e
  }();
c.defaultIf = "22222222", c.defaultCh = "500", c.defaultOf = "10000000", c._pageConfig = {
  "page/home/index/index": {
    id: "12422",
    ch: "",
    name: "首页"
  },
  "page/top/pages/scenery/search/search": {
    id: "12642",
    ch: "47",
    name: "搜索页"
  },
  "page/top/pages/scenery/list/list": {
    id: "12541",
    ch: "48",
    name: "列表页"
  },
  "page/top/pages/scenery/detail/detail": {
    id: "12542",
    ch: "49",
    name: "详情页"
  },
  "page/top/pages/scenery/order/order": {
    id: "12543",
    ch: "",
    name: "下单页"
  },
  "page/top/pages/scenery/orderDetail/orderDetail": {
    id: "12544",
    ch: "52",
    name: "订单详情页"
  }
}, exports.default = c;