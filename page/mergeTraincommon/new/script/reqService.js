var e = require("../../../../@babel/runtime/helpers/typeof");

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

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, i) {
        try {
          var u = t[a](i),
            o = u.value
        } catch (e) {
          return void r(e)
        }
        return u.done ? void e(o) : Promise.resolve(o).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}

function a() {
  k && clearTimeout(k), S && clearTimeout(S), h.length && ((0, b.getRequestCount)() > y ? S = setTimeout(a, 50) : (h.shift()(), h.length && (k = setTimeout((function() {
    a()
  }), 3e3))))
}

function i(e, t) {
  var r = {};
  return e && t && t.length && t.map((function(t) {
    var n = e[t];
    n && "object" == (void 0 === n ? "undefined" : o(n)) && (n = JSON.parse(JSON.stringify(n))), r[t] = n
  })), r
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var u, o = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  s = require("version"),
  c = t(require("utils")),
  f = require("config"),
  p = require("../store/store"),
  d = require("../../../flightcommon/tq/tq"),
  l = require("../../../flightcommon/wk/index"),
  g = t(require("../../../../util/regenerator-runtime")),
  m = require("api"),
  b = require("../../../../util/util.js"),
  v = require("../../new/store/storage.js").storage,
  h = [],
  y = 8,
  S = null,
  k = null,
  T = function(e) {
    var t = e.complete;
    e.complete = function(e) {
      setTimeout(a, 0), t && t(e)
    }, h.push((function() {
      (0, d.request)(e)
    })), a()
  },
  x = function(e) {
    var t = v.get("commonLocationCache") || {
        data: {}
      },
      r = getApp().globalData || {},
      n = t.data,
      a = n.Id,
      i = n.detail,
      u = (void 0 === i ? {} : i).ad_info,
      o = void 0 === u ? {} : u,
      d = o.nation,
      l = void 0 === d ? "" : d,
      g = o.province,
      m = void 0 === g ? "" : g,
      b = o.city,
      h = void 0 === b ? "" : b,
      y = o.district,
      S = o.location,
      k = void 0 === S ? {} : S,
      T = {},
      x = {
        refId: e.refId || e.refid || r.wxrefid,
        isAuth: (r.train || {}).isSearchAuth,
        appVersion: s.WXAPPVersion,
        tcVersion: s.pubAppVersion,
        pid: f.pid,
        appId: f.appId,
        native: f.native,
        traceId: p.trainStore.getStore("tTraceId") || c.default.uuid(),
        location: {
          country: l,
          province: m,
          city: h,
          region: y,
          cityId: a,
          lat: k.lat || "",
          lon: k.lng || ""
        },
        diySearch: !v.get("diyIsClosed")
      };
    return e._hxFChannel && "F" === e._hxFChannel && (x.refId = e.refId || e.refid || "", delete e.__hxFChannel), T.openId || (T = wx.tcUtil.getUser()), T.unionId && T.openId || (T.openId = v.get("tongcheng.openid"), T.unionId = v.get("tongcheng.unionid"), T.aesOpenId = v.get("tongcheng.aesOpenId"), T.aesUnionId = v.get("tongcheng.aesUnionId")), T.sectoken || (T.sectoken = "wxTrainGetUnionidSectokenNull"), e && e.needLocType && x && x.location && (x.location.type = t.data.locType || "gcj02"), Object.assign(e, T, x)
  },
  q = {},
  I = 0,
  C = {},
  w = (u = n(g.default.mark((function e(t, r) {
    var a, i, u, o, s = this;
    return g.default.wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (C[t] || (C[t] = {}), a = C[t], i = a.reqTask, u = a.expires, o = a.data, !(u && Math.abs(O.getServerDate().getTime() - u) <= 6e5)) {
            e.next = 5;
            break
          }
          return e.abrupt("return", Promise.resolve(o));
        case 5:
          if (!i) {
            e.next = 7;
            break
          }
          return e.abrupt("return", i);
        case 7:
          return a.reqTask = new Promise(function() {
            var e = n(g.default.mark((function e(t) {
              var n;
              return g.default.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.next = 2, r();
                  case 2:
                    n = e.sent, a.reqTask = null, n && (a.data = n, a.expires = O.getServerDate().getTime()), t(n);
                  case 6:
                  case "end":
                    return e.stop()
                }
              }), e, s)
            })));
            return function(t) {
              return e.apply(this, arguments)
            }
          }()), e.abrupt("return", a.reqTask);
        case 9:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e, t) {
    return u.apply(this, arguments)
  }),
  A = function() {
    var e = n(g.default.mark((function e(t, r) {
      var a, u, o, s, f, d, l, m = this;
      return g.default.wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (u = (a = t || {}).url, o = a.params, 1 != a.__isCache) {
              e.next = 4;
              break
            }
            return delete t.__isCache, e.abrupt("return", r());
          case 4:
            if (o = o || {}, !/\/trainbffapi\/configuration$/.test(u)) {
              e.next = 9;
              break
            }
            return e.abrupt("return", O.apiReqCache(t, (function(e) {
              return !(!e || !e.iTrainSwitch)
            })));
          case 9:
            if (!/\/trainbffapi\/getUnionIdAbTest$/.test(u)) {
              e.next = 21;
              break
            }
            if (1 != o.type) {
              e.next = 14;
              break
            }
            return e.abrupt("return", O.apiReqCache(t));
          case 14:
            return e.next = 16, w(u, n(g.default.mark((function e() {
              var t, n;
              return g.default.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return o.type = 2, e.next = 3, r().then((function(e) {
                      return e
                    }), (function(e) {
                      return null
                    }));
                  case 3:
                    if (!(t = e.sent)) {
                      e.next = 11;
                      break
                    }
                    if (n = t.srvtime, delete t.srvtime, "{}" == JSON.stringify(t)) {
                      e.next = 10;
                      break
                    }
                    return t.srvtime = n, e.abrupt("return", t);
                  case 10:
                  case 11:
                    return e.abrupt("return", null);
                  case 12:
                  case "end":
                    return e.stop()
                }
              }), e, m)
            }))));
          case 16:
            return s = e.sent, f = o.keyNames ? o.keyNames.split("|") : [], e.abrupt("return", Promise.resolve(i(s, f)));
          case 19:
            e.next = 51;
            break;
          case 21:
            if (!/\/trainbffapi\/getConfiguration$/.test(u)) {
              e.next = 34;
              break
            }
            if (!o.unionIdAB) {
              e.next = 26;
              break
            }
            return e.abrupt("return", O.apiReqCache(t, (function(e) {
              return !(!e || !e.iTrainConfig)
            })));
          case 26:
            return e.next = 28, w(u, n(g.default.mark((function e() {
              var t;
              return g.default.wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return o.all = !0, e.next = 3, r().then((function(e) {
                      return e
                    }), (function(e) {
                      return null
                    }));
                  case 3:
                    if (!(t = e.sent) || !t.iTrainConfig || "{}" == JSON.stringify(t.iTrainConfig)) {
                      e.next = 6;
                      break
                    }
                    return e.abrupt("return", t.iTrainConfig);
                  case 6:
                    return e.abrupt("return", null);
                  case 7:
                  case "end":
                    return e.stop()
                }
              }), e, m)
            }))));
          case 28:
            return d = e.sent, l = o.keys || [], o.key && l.push(o.key), e.abrupt("return", Promise.resolve({
              iTrainConfig: i(d, l)
            }));
          case 32:
            e.next = 51;
            break;
          case 34:
            if (!/\/trainbffapi\/getStuBaseConfig$/.test(u)) {
              e.next = 38;
              break
            }
            return e.abrupt("return", O.apiReqCache(t, (function(e) {
              return !!(e && e.timeCollect && e.studentSaleIntervals)
            })));
          case 38:
            if (!/\/trainbffapi\/(getCodeByStationName|getCityCodeByStationName)$/.test(u)) {
              e.next = 42;
              break
            }
            return e.abrupt("return", O.apiReqCache(t, (function(e) {
              return !!(e && e[0] && e[1])
            })));
          case 42:
            if (!/\/trainbffapi\/querySaleDays$/.test(u)) {
              e.next = 46;
              break
            }
            return e.abrupt("return", O.apiReqCache(t, (function(e) {
              return !!(e && e.preA && e.preB)
            })));
          case 46:
            if (!/\/trainbffapi\/getWorkTime$/.test(u)) {
              e.next = 50;
              break
            }
            return e.abrupt("return", O.getWorkTime());
          case 50:
            /\/traintvbbffapi\/tvb\/(passengerList|assigneeQuery)$/.test(u) || /\/trainbffapi\/tcPassengerList$/.test(u) ? t.params = Object.assign({
              passVersion: 1
            }, o) : /\/trainbffapi\/shelfSearch$/.test(u) ? (p.trainStore.getStore("tTraceId") || p.trainStore.setStore("tTraceId", c.default.uuid()), t.params = Object.assign(O.getSessionArgs(), o)) : O.isAddSessionArgs(u) && (t.params = Object.assign(O.getSessionArgs(), o));
          case 51:
            return e.abrupt("return", r());
          case 52:
          case "end":
            return e.stop()
        }
      }), e, this)
    })));
    return function(t, r) {
      return e.apply(this, arguments)
    }
  }(),
  D = function(e) {
    return Array.isArray(m.tqIgnoreList) && m.tqIgnoreList.includes(e) ? {
      onlyError: !0
    } : null
  },
  O = {
    getWorkTime: function() {
      var e = this;
      return n(g.default.mark((function t() {
        var n, a, i, u, o, s, c, f, p, d, l, b, v, h, y, S, k, T;
        return g.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, O.apiPost(m.apiList.getConfiguration, {
                keys: ["WorkTimeConfig"]
              });
            case 2:
              if (e.t0 = e.sent, e.t0) {
                e.next = 5;
                break
              }
              e.t0 = {};
            case 5:
              return n = e.t0, a = n.iTrainConfig, i = (a || {}).WorkTimeConfig || [], u = [], i.length ? i.map((function(e) {
                return u.push([e.startTime, e.endTime])
              })) : u = [o = ["05:00", "01:00"],
                ["05:00", "23:30"], o, o, o, o, o
              ], s = u.pop(), u = [s].concat(r(u)), c = !0, f = O.getServerDate(), p = f.getDay(), d = f.getHours(), 10 > (l = f.getMinutes()) && (l = "0" + l), b = +("" + d + l), v = u[p] || ["05:00", "23:30"], h = +v[0].replace(":", ""), (y = +v[1].replace(":", "")) > h && b >= y ? c = !1 : (S = u[0 == p ? 6 : p - 1] || ["05:00", "23:30"], k = +S[0].replace(":", ""), T = +S[1].replace(":", ""), k > T ? b >= T && h > b && (c = !1) : h > b && (c = !1)), e.abrupt("return", {
                IsWorkTime: c,
                beginWorkTime: v[0],
                endWorkTime: v[1],
                srvtime: f.getTime() + ""
              });
            case 24:
            case "end":
              return e.stop()
          }
        }), t, e)
      })))()
    },
    getServerDate: function() {
      var e = new Date;
      return new Date(I + e.getTime() + 6e4 * (e.getTimezoneOffset() + 480))
    },
    setServerTimeDiff: function(e) {
      try {
        var t = new Date(+e);
        if ("Invalid Date" == t.toString()) return;
        var r = t.getTime() - (new Date).getTime();
        if (isNaN(r)) return;
        I = r
      } catch (e) {
        I = 0
      }
    },
    tGetSessionId: function() {
      return l.WuKongJS.getSessionId(v.get("tongcheng.openid") || "")
    },
    tRequest: function(e) {
      return A(e, (function() {
        e.params = x(e.params || {});
        var t = {};
        O.isAddSecSign(e.url || "") && O.addSecSign(e, t);
        var r = getApp() && getApp().globalData && getApp().globalData.scene;
        return new Promise((function(n, a) {
          try {
            T({
              url: e.url || "",
              data: e.params,
              header: Object.assign(f.requestHeader || {}, {
                "tc-scene": r
              }, t),
              method: e.type || "POST",
              timeout: e.timeout || null,
              projectId: 2,
              enableQuicTest: !0,
              canDomainDemotion: !0,
              $strategy: D(e.url),
              success: function(e) {
                var t = e.data,
                  r = t.data,
                  a = (t.code, e.header.srvtime);
                "[object Object]" === Object.prototype.toString.call(r) && (r ? r.srvtime = a : e.data.srvtime = a), a && O.setServerTimeDiff(a), n(r)
              },
              fail: function(e) {
                a(e)
              }
            })
          } catch (e) {
            a(e)
          }
        }))
      }))
    },
    getSessionArgs: function() {
      return {
        sessionId: p.trainStore.getStore("tTraceId")
      }
    },
    isAddSessionArgs: function(e) {
      return !!/\/trainbffapi\/(orderBook|grabBook|graranteeSeatBook|grabGuaranteeBook|goodsBook|grabAppendGoods|appendGoods)$/.test(e)
    },
    isAddSecSign: function(e) {
      return !!/\/traintvbbffapi\/tvb\/(verifyIdentity|verifyFace)$/.test(e)
    },
    addSecSign: function(e, t) {
      try {
        var r = require("../../../../page/hotelfw/core/tools/service/common/sdk.min.js");
        r.init();
        var n = {
            url: e.url,
            data: e.params,
            method: (e.type || "POST").toUpperCase()
          },
          a = r.signMiniSync(n);
        (a || {}).status && (t[a.key] = a.value)
      } catch (e) {
        console.error("signMiniSync Err: ", e)
      }
    },
    loadSubpackageJs: function(e) {
      var t = this;
      return n(g.default.mark((function r() {
        return g.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.abrupt("return", new Promise((function(t) {
                return require.async ? void(0, b.requireJsAsync)({
                  path: e,
                  cb: t
                }) : (e = "../../../.." + e, void require(e, t, (function(e) {
                  t(null), console.error("loadSubpackageJs Err: ", e)
                })))
              })));
            case 1:
            case "end":
              return t.stop()
          }
        }), r, t)
      })))()
    },
    apiGet: function(e, t) {
      var r = {
        url: e,
        type: "GET",
        params: t
      };
      return O.tRequest(r).then((function(e) {
        return e
      }), (function(e) {
        return e
      }))
    },
    apiPost: function(e, t) {
      var r = {
        url: e,
        type: "POST",
        params: t
      };
      return O.tRequest(r).then((function(e) {
        return e
      }), (function(e) {
        return e
      }))
    },
    cancelablePromise: function(e, t) {
      var r = void 0,
        n = !1,
        a = new Promise((function(a) {
          r = function() {
            n || (n = !0, t && t.needAbortBack && a("abort"))
          }, e((function(e) {
            n || (n = !0, a(e))
          }))
        }));
      return a._abort = r, a
    },
    apiReqCache: function(e, t) {
      var r = e = e || {},
        n = r.url,
        a = r.params;
      a = a || {};
      var i = "@" + JSON.stringify(a),
        u = (q[n] || {})[i];
      if (null != u && u.expires && Math.abs(O.getServerDate().getTime() - u.expires) <= 6e5) {
        var o = JSON.parse(u.data);
        return o && o.srvtime && (o.srvtime = O.getServerDate().getTime() + ""), Promise.resolve(o)
      }
      return e.__isCache = 1, O.tRequest(e).then((function(e) {
        return null != e && (q[n] || (q[n] = {}), (!t || t(e)) && (q[n][i] = {
          expires: O.getServerDate().getTime(),
          data: JSON.stringify(e)
        })), e
      }))
    },
    defRequest: function(e) {
      x(e.data || {}), e.data.traceId = p.trainStore.getStore("tTraceId") || "", e.enableQuicTest = !0, e.canDomainDemotion = !0, T(e)
    },
    assignToken: function(e) {
      return x(e)
    }
  };
exports.default = O;