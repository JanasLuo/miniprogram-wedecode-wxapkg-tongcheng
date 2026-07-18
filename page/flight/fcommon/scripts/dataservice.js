function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function i(r, a) {
        try {
          var o = t[r](a),
            c = o.value
        } catch (e) {
          return void n(e)
        }
        return o.done ? void e(c) : Promise.resolve(c).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}

function n() {
  var e = wx.tcUtil.get(l, "globalData.locationInfo", {}),
    t = e.latitude,
    n = void 0 === t ? "" : t,
    i = e.longitude;
  return {
    latitude: n,
    longitude: void 0 === i ? "" : i
  }
}
var i = e(require("./utils")),
  r = e(require("./config")),
  a = e(require("../../../flightcommon/tq/tq")),
  o = e(require("../../../../util/regenerator-runtime")),
  c = require("./privacyAuth"),
  d = require("../../../../fw/core/create-component/utils"),
  s = {
    userinfo: null,
    traceId: "",
    plat: 852,
    sid: "",
    refid: "477490115",
    savingRefid: "",
    tcVersion: "1.0.0",
    h2Switch: !1
  },
  u = {},
  l = getApp(),
  f = {
    defaultCacheParam: function(e) {
      s.traceId || (s.traceId = i.default.uuid());
      var t = getApp().globalData,
        n = t.wxrefid && "undefined" != t.wxrefid ? t.wxrefid : "477490115";
      "319527329" === n && (n = "477490115"), n = s.savingRefid && "0" != s.savingRefid && "undefined" != s.savingRefid ? s.savingRefid : n, s.refid = n, t.FlightH2Switch && (s.h2Switch = !0), s.scenecode = (t.scene || "").toString();
      var r = wx.tcUtil.getUser();
      r && (s.sid || (s.sid = i.default.wk.getSessionId(r.openId) || ""), s.userinfo = {
        openId: r.openId,
        session_key: i.default.md5(r.openId, !0),
        unionId: r.unionId
      }, s.secToken = r.sectoken), (0, c.getPrivacyAuthStatus)().then((function(t) {
        s.isGuest = t && 1 == t.status ? 1 : 0, e && e()
      })).catch((function(t) {
        s.isGuest = 1, e && e()
      }))
    },
    requestPromise: function(e, n) {
      var i = this,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "POST";
      return t(o.default.mark((function t() {
        var a, c;
        return o.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = i, c = new Promise((function(t, i) {
                a.requestData(e, {
                  data: n,
                  timeout: n.timeout || a.timeout,
                  method: r,
                  enableQuicTest: !0,
                  canDomainDemotion: !0,
                  callback: function(e) {
                    if (e && !e.error && e.res) {
                      var n = wx.tcUtil.get(e, "res.data");
                      wx.tcValidate.isObject(n) && (n._tracerid = e.tctracerid || wx.tcUtil.get(e, "res.tctracerid", "")), t(n)
                    } else i(new Error("requestPromise callback Error"))
                  }
                })
              })), t.abrupt("return", c.then((function(e) {
                return [null, e]
              })).catch((function(e) {
                return [e, null]
              })));
            case 3:
            case "end":
              return t.stop()
          }
        }), t, i)
      })))()
    },
    requestData: function(e, t) {
      var n = this,
        r = i.default.uuid();
      t.cbId = r, u[r] = t, n.defaultCacheParam((function() {
        n._request(e, t)
      }))
    },
    _request: function(e, t) {
      var i = this;
      t || (t = {
        data: {}
      }), t.data || (t.data = {}), t.data.openId = s.userinfo.openId, t.data.session_key = s.userinfo.session_key, t.data.unionid = s.userinfo.unionId, t.data.refid = t.data.indepRefid || s.refid, t.data.plat = s.plat, t.data.SessionId = s.sid, t.data.SecToken = s.secToken, t.data.xcxVersion = r.default.xcxVersion || "", t.data.linkTrackerId || (t.data.linkTrackerId = s.traceId);
      var o = {
        "Content-Type": "application/json",
        tcsectoken: s.secToken,
        tcuserid: s.userinfo.unionId || "",
        tcplat: s.plat,
        tcsessionid: s.sid,
        tcversion: s.tcVersion,
        appVersion: getApp() && getApp().appVersion || "",
        tcunionid: s.userinfo.unionId || "",
        tcopenid: s.userinfo.openId || "",
        diysearch: wx.tcfw.getStorageSync("diyIsClosed") ? 0 : 1,
        scenecode: s.scenecode,
        tcguest: s.isGuest,
        tclng: n().longitude,
        tclat: n().latitude
      };
      t.header && (o = Object.assign(t.header, o));
      a.default.request({
        url: e,
        data: t.data,
        header: o,
        timeout: t.timeout || i.timeout,
        method: t.method || "GET",
        projectId: 1,
        enableHttp2: s.h2Switch,
        enableQuicTest: !0,
        canDomainDemotion: !0,
        $strategy: {
          sampling: 1
        },
        success: function(e) {
          t && t.callback && !t.__hasAbort && t.callback({
            error: !1,
            res: e,
            tctracerid: o.tctracerid || ""
          })
        },
        fail: function() {
          t.__hasAbort || i._failFn(t)
        },
        complete: function() {
          delete u[t.cbId]
        }
      })
    },
    _setToken: function(e, t) {
      this.defaultCacheParam((function() {
        e || (e = {}), e.openId = s.userinfo.openId, e.session_key = s.userinfo.session_key, e.unionid = s.userinfo.unionId, e.refid = s.refid, e.plat = s.plat, e.SessionId = s.sid, e.SecToken = s.secToken, e.xcxVersion = r.default.xcxVersion || "", e.linkTrackerId || (e.linkTrackerId = s.traceId);
        var i = {
          "Content-Type": "application/json",
          tcsectoken: s.secToken,
          tcuserid: s.userinfo.unionId || "",
          tcplat: s.plat,
          tcsessionid: s.sid,
          tcversion: s.tcVersion,
          appVersion: getApp() && getApp().appVersion || "",
          diysearch: wx.tcfw.getStorageSync("diyIsClosed") ? 0 : 1,
          scenecode: s.scenecode,
          tclng: n().longitude,
          tclat: n().latitude
        };
        t && t(e, i)
      }))
    },
    abort: function() {
      for (var e in u)(0, d.hasOwn)(u, e) && (u[e].__hasAbort = !0)
    },
    _failFn: function(e) {
      e && e.callback && e.callback({
        error: !0,
        res: {}
      })
    },
    getUnionId: function() {
      return s.userinfo.unionId
    },
    getTraceId: function() {
      return s.traceId || (s.traceId = i.default.uuid()), s.traceId
    },
    getRefid: function() {
      return s.refid
    },
    setSavingRefid: function(e) {
      s.savingRefid = e
    },
    timeout: 15e3
  };
f.defaultCacheParam(), module.exports = f;