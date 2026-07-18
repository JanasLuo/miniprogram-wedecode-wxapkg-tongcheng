var e = require("../../../@babel/runtime/helpers/typeof");

function t(e) {
  return !!V || ((K = function(e, t) {
    try {
      var r = JSON.parse(JSON.stringify(e)),
        n = JSON.parse(JSON.stringify(t));
      for (var a in n) n.hasOwnProperty(a) && (r[a] = n[a]);
      return r
    } catch (e) {}
  }(W, e = e || {})).on ? e.xcxId ? (z.xid = K.xcxId, wx.onUnhandledRejection((function(e) {
    var t = /page\/(flight|iflight|train|mergeTrain|newbus|newusecar)+/,
      r = e && e.reason && e.reason.stack || "";
    r && t.test(r) && t.test(O) && l(r)
  })), V = !0, !0) : (console.log("xcxId missing!"), !1) : void 0)
}

function r() {
  S.getUnionid((function(e, t) {
    z.uid = e, z.oid = t
  }), (function() {}), !1, !0)
}

function n(e) {
  var t = e;
  if (e && "object" === (void 0 === e ? "undefined" : h(e)) && (t = e.renderer || e.data && e.data.renderer), !t) try {
    var r = getCurrentPages() || [],
      n = r[r.length - 1];
    t = n && (n.renderer || n.data && n.data.renderer)
  } catch (e) {}
  return "skyline" === (t = (t || "").toString().toLowerCase()) || "webview" === t ? t : "unknown"
}

function a() {
  D.length && (D.forEach((function(e) {
    e.pu = O, e.rr = T, c(e)
  })), D = [])
}

function i(e, t) {
  var r = e.none,
    n = e.onlyError,
    a = e.sampling;
  if (e.normal) return !0;
  if (r) return !1;
  if (n && !t) return !1;
  var i = Math.random();
  return !(void 0 !== a && i > a)
}

function o(e, t) {
  try {
    var r = (e = e || {}).noTraceId || !1,
      a = e.$strategy || {
        normal: !0
      };
    if (t || !K.reqTiming) return q.apply(this, arguments);
    e.header = e.header || {};
    var o = e.projectId || "";
    1 === o && (r || e.header.tctracerid || (e.header.tctracerid = wx.tcUtil.guid()));
    var u = "",
      s = "";
    if (e.header.traceparent) {
      var p = (0, x.extractTraceId)(e.header.traceparent);
      u = p.tId, s = p.sId
    } else {
      var d = (0, x.generateTraceContext)(),
        f = d.traceparent,
        l = d.traceId,
        g = d.spanId;
      e.header.traceparent = f, u = l, s = g
    }
    var h = wx.tcUtil.guid();
    wx[h] = {
      start: +new Date
    };
    var m = e.success,
      b = e.fail,
      w = O,
      y = T,
      k = n(this);
    e.priority = e.priority || 3;
    var S = e.method || "POST",
      j = e.data || {},
      D = function(t, r) {
        r = [].slice.apply(r), wx[h] = wx[h] || {}, wx[h].end = +new Date;
        var n = {
          au: e.url && e.url.split("?")[0] || "",
          am: S,
          rf: wx[h].start,
          rt: wx[h].end,
          ad: wx[h].end - wx[h].start,
          protocol: wx.tcUtil.get(r, "[0].profile.protocol", ""),
          traceid: u || "",
          spanid: s || ""
        };
        if (r.length) {
          var p = r[0],
            d = p.statusCode || "",
            f = void 0,
            l = p.errMsg || "",
            g = p.data || {},
            m = !1;
          if (-1 !== l.indexOf("request:ok") ? (f = d || 1001515, g.hasOwnProperty("apiSuccess") && (g.apiSuccess || (n.qs = JSON.stringify(j)), n.apiSuc = g.apiSuccess ? 1 : 0), g.hasOwnProperty("apiCode") && (n.apiCode = g.apiCode)) : -1 !== l.indexOf("request:fail abort") ? (m = !0, f = 1001513) : (m = !0, f = 1001514, n.qs = JSON.stringify(j)), e.__isAborted && (m = !0, f = 1001512), n.errinfo = l, n.as = d, n.sc = f, n.ad >= 0 && i(a, m)) {
            var b = {
              api: v({
                at: "wx.request"
              }, n),
              pu: w,
              rr: y,
              rm: k,
              pid: e.tqpid || "",
              projectId: o
            };
            c(b)
          }
          var x = e.header && e.header.tctracerid || "";
          x && (p.tctracerid = x)
        }
        return delete wx[h], t && "function" == typeof t ? t.apply(this, r) : void 0
      };
    e.success = function() {
      D(m, arguments)
    }, e.fail = function() {
      D(b, arguments)
    };
    var I = q.apply(this, arguments),
      E = I.abort;
    return I.abort = function(t) {
      e.__isAborted = !0, E.apply(this, arguments)
    }, I
  } catch (e) {}
}

function c(e, t) {
  if (!e || !(0, x.isObjByType)(e) || (0, x.isObjEmpty)(e)) return !1;
  if (Math.random() > K.rate) return !1;
  if (e.dk = R, e.tqid = wx.tcUtil.guid(), e.tqtid = (0, x.getTraceId)(), e.st = +new Date, !e.pu) {
    if (!O) return D.push(e);
    e.pu = O, e.rr = T
  }(function(e) {
    return !(!e || "object" !== (void 0 === e ? "undefined" : h(e))) && !!(e.api || e.err || e.pg)
  })(e) && (e.rm = n(e.rm));
  var r = K.projectConfig || [],
    a = !1;
  e.pid ? a = !0 : r.length && r.forEach((function(t, r) {
    (new RegExp(t.reg, "gi").test(O || e.pu) || e.projectId == r + 1) && (e.pid = t.id, e.pname = t.name, a = !0)
  })), a && (j.push(e), H && clearTimeout(H), t || j.length >= 30 ? (p(j, t), j = []) : H = setTimeout((function() {
    j.length && (p(j), j = [])
  }), 3e3))
}

function u(e, t) {
  return !t && e && e.base && (e.base.zip = "no"), o({
    url: "https://apmfront.17u.cn/fms/xcx",
    method: "POST",
    header: {
      "Content-Type": "application/json",
      TCTqCompress: t || ""
    },
    priority: 3,
    projectId: 0,
    data: e
  }, "TQ")
}

function s(e, t) {
  b.default.newEv({
    pagename: "tqkit",
    productCode: 2002,
    category: "微信小程序天穹",
    action: "数据压缩",
    label: e,
    value: t || e,
    immediately: !0
  })
}

function p(e, t) {
  var r = function(e) {
    var t = {};
    return e = e.reduce((function(e, r) {
      return r.tqid ? t[r.tqid] || (t[r.tqid] = e.push(r)) : e.push(r), e
    }), [])
  }(e);
  z.sysid = (0, x.getSessionId)();
  var n = {
      base: Object.assign(z, (0, k.getNetWorkInfo)()),
      list: r
    },
    a = wx.tcUtil.getApp().globalData.tqZipAB || "";
  return r.length <= 7 || t || !wx.createWorker || "A" !== a && "B" !== a ? u(n) : (Q || (Q = wx.tcWorker.createWorker()).onMessage(X, (function(e) {
    var t = e.hash || "",
      r = $[t];
    if (r || !t) {
      var n = e.data;
      0 == n.indexOf("N4Ig") ? u(e.data, "LZ") : (u(r), s("加密失败", n)), $[t] = ""
    } else s("加密超时", Date.now() - F[t] + "^" + e.stat.time + "^" + t);
    F[t] = ""
  })), void(Q ? (G += 1, n && n.base && (n.base.zip = "yes"), Q.postMessage({
    key: X,
    hash: G,
    api: "LZString",
    data: n,
    success: function(e) {
      $[G] = n, F[G] = Date.now(), setTimeout((function() {
        $[G] && (u(n), delete $[G], F[G] = "", s("加密超过1s", ""))
      }), 1e3, G)
    },
    fail: function(e) {
      u(n)
    }
  })) : u(n)))
}

function d() {
  getApp().globalData = getApp().globalData || {};
  var e = getApp().globalData.wxrefid || "";
  z.rid = e
}

function f() {
  (0, x.getSystemInfo)((function(e) {
    var t = z;
    if (t.br = e.brand || "", t.mo = e.model || "", t.pr = e.pixelRatio || "", t.lan = e.language || "", t.plfv = e.version || "", e.system) {
      var r = e.system.split(" ");
      t.osn = r[0] || "", t.osv = r[1] || ""
    }
    t.sytm = e.system, t.pf = e.platform || "", t.fss = e.fontSizeSetting || "", t.sdkv = e.SDKVersion || "", t.bml = e.benchmarkLevel || ""
  }))
}

function l(e) {
  K.gError && function(e) {
    if (e) {
      var t = O,
        r = T,
        a = n();
      setTimeout((function() {
        c({
          err: {
            es: e,
            et: "onError"
          },
          pu: t,
          rr: r,
          rm: a
        })
      }), 100)
    }
  }(e)
}
var g, v = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  h = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  m = require("../../../util/common.js"),
  b = (g = m) && g.__esModule ? g : {
    default: g
  },
  w = require("../../../util/config.js"),
  y = require("../../flight/fcommon/scripts/config"),
  x = require("../util/utils.js"),
  k = require("../util/network"),
  S = require("../../../util/userInfo.js"),
  q = require("../../../util/util.js").requestData,
  j = [],
  D = [],
  I = void 0,
  O = void 0,
  T = void 0,
  E = !1,
  R = void 0,
  C = void 0,
  A = void 0,
  U = void 0,
  _ = void 0,
  P = "_tq_home_btn_click_",
  B = void 0,
  N = void 0,
  J = !1,
  L = "page/flight/views/book1/book1|page/flight/views/frbook1/frbook1",
  M = "page/iflight/views/book1/book1|page/iflight/flightList/pages/book1/book1",
  W = {
    on: !0,
    gError: !0,
    xcxId: "",
    projectConfig: [{
      name: "国内机票",
      id: "63ccf2769d8cf9970bce267594d50c6b",
      reg: "^page/flight+"
    }, {
      name: "国际机票",
      id: "936a79490a134ea9641b1d3276b8c6d4",
      reg: "^page/iflight+"
    }, {
      name: "火车票",
      id: "5c808104974e82f9a2c12a5ccbc1ba8e",
      reg: "^page/(train|mergeTrain)+"
    }, {
      name: "汽车票",
      id: "cf6f4ce492453f794b118b783b907373",
      reg: "^page/newbus+"
    }, {
      name: "融合用车",
      id: "27b7789186ff70a2ecd4bd3ed26903d9",
      reg: "^page/newusecar+"
    }],
    reqTiming: !0,
    render: !0,
    rate: 1
  },
  z = {
    ve: "1.2.0.20251028",
    av: w.appVersion || "",
    fv: y.xcxVersion || 0,
    plf: "xcx"
  },
  K = {},
  V = !1,
  Z = !1,
  H = void 0,
  Q = "",
  $ = {},
  F = {},
  G = 0,
  X = "tqkit",
  Y = !1;
module.exports = {
  tqKit: function(e) {
    return t(e), V
  },
  $http: o,
  request: o,
  sendError: function(e) {
    var t = e.message || "",
      r = e.stack || "",
      a = e.name || "",
      i = {},
      o = O,
      u = T,
      s = n();
    t && (i.em = t), r && (i.es = r), a && (i.en = a), (0, x.isObjEmpty)(i) || (i.et = "try catch", setTimeout((function() {
      c({
        err: i,
        pu: o,
        rr: u,
        rm: s
      })
    }), 100))
  },
  report: function(e) {
    return !(!e || !(0, x.isObjByType)(e) || (0, x.isObjEmpty)(e)) && c({
      custom: e,
      pu: O,
      rr: T
    })
  },
  onAppLaunch: function(e) {
    var t = new Date;
    N = +t, z.scene = e.scene || "";
    var n = e.referrerInfo || {
      appid: ""
    };
    z.appid = n.appId || "", f(), r()
  },
  onAppHide: function() {
    var e = new Date;
    C = "", A = "", c({
      pg: {
        aoht: +e
      },
      pu: _
    }, !0), _ = ""
  },
  onAppError: l,
  onUnload: function() {
    E = !0, c({
      pg: {
        poult: +new Date
      },
      pu: O,
      rr: T
    });
    var e = (0, x.getRouteStack)();
    z.rr = e.current, setTimeout((function() {
      E = !1
    }), 300)
  },
  onLoad: function(e) {
    J = !0, Z = !0, R = wx.tcUtil.guid();
    var t = wx.tcUtil.JsonToQuery(e),
      n = new Date;
    U = C = +n;
    var i = {
      poldt: C
    };
    t && (i.opu = t);
    var o = (0, x.getRouteStack)();
    O = o.current || "", T = o.prev, f(), d.call(V), r(), a();
    var u = void 0,
      s = void 0;
    try {
      u = new RegExp(L, "gi"), s = new RegExp(M, "gi")
    } catch (e) {}
    if (u && u.test(O) || s && s.test(O)) {
      var p = (0, x.getGlobalDataByKey)("flightCommon") || {},
        l = p[P] || "";
      if (l) {
        var g = U,
          v = g - l;
        i.hbct = l, i.eb1t = g, i.eb1t_ms = v, delete p[P]
      }
    }
    c({
      pg: i,
      pu: O,
      rr: T
    })
  },
  onShow: function() {
    try {
      var e = new Date;
      if (I = +e, J) J = !1;
      else {
        if (Y || (R = wx.tcUtil.guid(), Y = !1), d.call(V), r(), function() {
            var e = (0, x.getRouteStack)();
            O = e.current || ""
          }(), !E) {
          var t = (0, x.getRouteStack)();
          z.rr = t.prev
        }
        a()
      }
      var n = {
        post: I
      };
      Z && C && I && (n.l2s = I - C, Z = !1), c({
        pg: n,
        pu: O,
        rr: T
      })
    } catch (e) {}
  },
  onReady: function() {
    var e = new Date;
    if (A = +e, d.call(V), K.render) {
      var t = {
        port: A
      };
      A && C && (t.l2r = A - C), A && I && (t.s2r = A - I), c({
        pg: t,
        pu: O,
        rr: T
      })
    }
  },
  onHide: function() {
    c({
      pg: {
        poht: +new Date
      },
      pu: O,
      rr: T
    }), _ = O, O = ""
  },
  onReachBottom: function() {
    c({
      pg: {
        porbt: +new Date
      },
      pu: O,
      rr: T
    })
  },
  onPullDownRefresh: function() {
    c({
      pg: {
        popdt: +new Date
      },
      pu: O,
      rr: T
    })
  },
  onAppShow: function(e) {
    e = e || {}, Y = !0;
    var t = new Date;
    B = +t, C = "", A = "";
    var n = (0, x.getRouteStack)().current;
    n || (n = e.path || "page/home/index/index");
    var a = {
      aost: B
    };
    N && (R = wx.tcUtil.guid(), a.aolt = N), c({
      pg: a,
      pu: n
    }), N = "", B = "", f(), r()
  },
  send: c,
  baseProps: z,
  setFlightBook1Route: function(e) {
    e && (L = e)
  },
  setIflightBook1Route: function(e) {
    e && (M = e)
  }
};