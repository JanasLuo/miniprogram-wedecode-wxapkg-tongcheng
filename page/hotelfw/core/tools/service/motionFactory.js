var n = require("../../../../../@babel/runtime/helpers/typeof");

function e(o, s) {
  function a(n, e, t, r, o, i) {
    n[i ? "unshift" : "push"](e), h(t, e, r, o)
  }

  function f(n) {
    return function(e) {
      var t = n.indexOf(e);
      t > -1 && n.splice(t, 1), h(0, e)
    }
  }

  function l(n) {
    v(b, n, 2)
  }

  function h(n, e, t, r) {
    if (e && (e.__comp__ = t = e.__comp__ || function() {
        for (var n = [], e = 0; e < arguments.length; e++) n[e] = arguments[e];
        for (var t = 0; t < n.length; t++) {
          var r = n[t];
          if (r && r.motionFactory) return r
        }
      }(t, s), t)) {
      var o = t.__unmotionCb__ = t.__unmotionCb__ || [];
      if (n && r) r.__cb__ = e, o.push(r);
      else {
        var i = o.findIndex((function(n) {
          return n && n.__cb__ === e
        }));
        i > -1 && o.splice(i, 1)
      }
    }
  }

  function v(n, e, t) {
    return n.forEach((function(n) {
      if (u(n)) try {
        if (1 === t) {
          var r = n(e);
          e = null != r ? r : e
        } else n(e)
      } catch (e) {
        2 !== t && l(e);
        var o = n.__comp__ || s || _;
        o && o.xlog && o.xlog("motionRunError", {
          text_stack: e ? e.stack || e.message || e + "" : e
        }), console.error("[motion] 运行错误: ", e)
      }
    })), e
  }

  function d(n) {
    n = function(n, e) {
      if (c(n)) {
        var t = n.catch((function(n) {
          var t = e(n);
          return null != t ? t : n
        }));
        return t.abort = n.abort, t
      }
      return console.warn("request is not promise"), n
    }(n, l);
    n.then((function(e) {
      (1 === x || n === j && 2 !== q) && S.provider(e, 1)
    })), j = n
  }

  function p(n, e, t) {
    if (null != n && o) {
      var i = void 0;
      if (1 === x || 2 === x ? i = 1 : 3 !== x || j || (i = 1), 2 === x && j && j.abort && (j.abort(), j = null, O = null), i) {
        q = 1;
        var u = this && this.$service ? this : y;
        d(function(n, e, t) {
          var o = wx.tn.getShadowInstance(),
            i = (t = t || o).$service || o.$service,
            u = r({}, n);
          if (e.headers) {
            for (var c in e.headers) e.headers[c] = encodeURIComponent(e.headers[c]);
            u.header = Object.assign(u.header || {}, e.headers), delete e.headers
          }
          return e.serviceConfig && (Object.assign(u, e.serviceConfig), delete e.serviceConfig), e.pagePath && (u.pagePath = e.pagePath, delete e.pagePath), i && i.request ? (u.needLog && t.xlog("motionNeedLog", {
            value: JSON.stringify(u),
            msg: JSON.stringify(e)
          }), i.request(r({}, u, {
            data: e
          }))) : void console.error("$service.request is not found")
        }(o, n, u))
      }
    }
    return O || (O = new Promise((function(n) {
      C = n
    }))), 1 === x && j ? j.then(e, t) : O.then(e, t)
  }
  if (void 0 === s && (s = this), i(o)) return function(n, r) {
    void 0 === n && (n = []);
    var o = e(null, r),
      i = [];
    return i.length = n.length, i.fill(null), n.forEach((function(n, e) {
        n.subscribe((function(n) {
          i[e] = n, i.every((function(n) {
            return !!n
          })) && o().provider(i)
        }))
      })),
      function() {
        var n = o.apply(null, arguments);
        return t(n, r)
      }
  }(o);
  o = o || {};
  var _ = wx.tn.getShadowInstance(),
    g = [],
    b = [],
    m = [],
    x = +o.mode || 1,
    w = o.ajaxNoProvider,
    y = s,
    P = null,
    C = null,
    O = null,
    j = null,
    q = 0,
    I = {},
    S = {
      then: function(n, e) {
        return 2 === q ? Promise.resolve(P).then(n) : p(null, n, e)
      },
      subscribe: function(n, e, t) {
        function r() {
          S.unsubscribe(n)
        }
        return n && (a(g, n, 1, e || this, r), t || 2 !== q || v([n], P, 3)), r
      },
      catch: function(n, e) {
        return n && a(b, n, 1, e || this, (function() {
          S.offCatch(n)
        })), O
      },
      tap: function(n, e) {
        function t() {
          S.untap(n)
        }
        return n && a(m, n, 1, this, t, e), t
      },
      unsubscribe: f(g),
      offCatch: f(b),
      untap: f(m),
      extendData: function(n) {
        I = n
      },
      provider: function(e, t) {
        I && e && "object" == n(e) && (e = Object.assign({}, e, I)), P = v(m, e, 1), q = 2, O && C && C(e), t && w || v(g, e, 3), wx.nextTick((function() {
          j = O = C = null
        }))
      },
      from: function(n) {
        c(n) && (q = 1, d(n))
      },
      get request() {
        return j
      },
      get state() {
        return q
      },
      get response() {
        return P
      },
      get options() {
        return o
      }
    },
    $ = function(n) {
      return null != n && p.call(this, n), S
    };
  return $._motion = 1, $
}

function t(n, e) {
  var t = Object.defineProperties({}, Object.getOwnPropertyDescriptors(n));
  return "subscribe,catch,tap".split(",").forEach((function(r) {
    t[r] = n[r].bind(e)
  })), t
}
var r = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var o = wx.tcfw.getShadowInstance().$utils,
  i = o.isArray,
  u = o.isFunction,
  c = o.isPromise;
exports.motionFactory = e;