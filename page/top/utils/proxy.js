require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../@babel/runtime/helpers/typeof");

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  if (Array.isArray(e)) {
    for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
    return n
  }
  return Array.from(e)
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(a, o) {
        try {
          var i = t[a](o),
            c = i.value
        } catch (e) {
          return void n(e)
        }
        return i.done ? void e(c) : Promise.resolve(c).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.locationTrackReport = exports.getLocationAuth = exports.$Component = exports.$Page = exports.proxyOptions = exports.getCurrentPageData = exports.isSceneryAppInited = exports.showExceptions = void 0;
var o, i = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  c = ("function" == typeof Symbol && t(Symbol.iterator), Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  }),
  s = require("./dateTime"),
  u = n(require("./navigation")),
  d = n(require("../../../util/location")),
  l = n(require("./Tracer")),
  f = n(require("./User")),
  p = require("../../../util/md5"),
  h = n(require("./api")),
  v = n(require("../behaviors/definedMpGet")),
  m = n(require("../behaviors/modalBehavior")),
  g = n(require("../behaviors/toastBehavior")),
  y = n(require("./System")),
  x = require("./tools"),
  _ = n(require("./track")),
  w = require("../track/eventTrack"),
  k = n(require("./eventBus.js")),
  b = (wx.tn.regeneratorRuntime, getApp()),
  S = wx.tcUtil.get,
  I = (exports.showExceptions = y.default.isDevelop, exports.isSceneryAppInited = !1),
  T = (o = a(e().mark((function t() {
    var n;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          n = (0, s.getCurrentTimeStamp)(), l.default.sessionId = (0, p.md5)("" + f.default.unionId + n);
        case 2:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function() {
    return o.apply(this, arguments)
  }),
  R = function() {
    var t = a(e().mark((function t() {
      var n, r, a, o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, h.default.getBaseConfig({
              resource: "traceSwitch"
            });
          case 2:
            n = e.sent, r = n.Body || {}, l.default.needTrace = r.needWxTrace || !1, l.default.collectData = r.needThisData, l.default.needCompress = r.needLZString, l.default.needStorage = r.needStorage, a = S(r, "nw.xcxreg"), "boolean" == typeof(o = S(r, "nw.needRes")) && (l.default.needRes = o), a && (l.default.reqStatusPattern = new RegExp(a)), "number" == typeof r.extendInfoLen && r.extendInfoLen > 0 && (l.default.limitStrLength = r.extendInfoLen);
          case 13:
          case "end":
            return e.stop()
        }
      }), t, void 0)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }(),
  D = function() {
    f.default.getLoginInfo(), exports.isSceneryAppInited = I = !0, new Promise((function(e, t) {
      return getApp().globalData.locationInfo || {}
    })), T(), wx.getSystemInfo({
      success: function(e) {
        y.default.systemInfo = c({}, e, {
          env: y.default.env,
          appLaunchInfo: __wxConfig.appLaunchInfo
        })
      }
    }), C(), L(), R(), wx.onError((function(e) {
      try {
        console.error(e);
        var t = E();
        if (function(e) {
            return /^page\/(top|scenery)/.test(e)
          }(t.route)) {
          var n = e.toString();
          l.default.putData({
            event_name: "traceError",
            log_level: "error",
            error_msg: n,
            target: n,
            extend_info: {
              data: t,
              error: e,
              from: "onError"
            }
          })
        }
      } catch (e) {
        _.default.ev({
          productCode: 2003,
          label: "proxy",
          value: e.toString(),
          category: "error",
          action: "wxOnError"
        })
      }
    })), wx.onUnhandledRejection((function(e) {
      var t = e.reason;
      if (function(e) {
          return "string" == typeof e && function(e) {
            return /page\/(top|scenery)/.test(e)
          }(e)
        }(S(t, "stack", ""))) {
        var n = E(),
          r = t.toString();
        l.default.putData({
          event_name: "traceError",
          log_level: "error",
          error_msg: r,
          target: r,
          extend_info: {
            data: n,
            error: t.stack,
            from: "onUnhandledRejection"
          }
        })
      }
    })), h.default.getBaseConfig({
      resource: "weappConfigV2"
    }).then((function(e) {
      var t = e.Body;
      t && (y.default.weappConfig = t)
    }))
  },
  A = function() {
    (0, x.isFn)(wx.getNetworkType) && wx.getNetworkType({
      success: function(e) {
        y.default.systemInfo.networkType = e
      }
    })
  },
  C = function() {
    A(), (0, x.isFn)(wx.getLocalIPAddress) && wx.getLocalIPAddress({
      success: function(e) {
        y.default.systemInfo.localIPAddress = e
      }
    }), (0, x.isFn)(wx.onNetworkWeakChange) && wx.onNetworkWeakChange((function(e) {
      A(), y.default.systemInfo.networkWeak = e
    })), (0, x.isFn)(wx.onNetworkStatusChange) && wx.onNetworkStatusChange((function(e) {
      A(), y.default.systemInfo.networkStatus = e
    }))
  },
  L = function() {
    (0, x.isFn)(wx.onMemoryWarning) && wx.onMemoryWarning((function(e) {
      l.default.putData({
        event_id: "memoryWarning",
        event_name: "memoryWarning",
        extend_info: e || ""
      })
    }))
  },
  E = exports.getCurrentPageData = function(e) {
    return {}
  },
  P = ["tap"],
  q = function(e) {
    return "function" == typeof e
  },
  G = function(e) {
    return e ? (0, s.getCurrentTimeStamp)() - e : 0
  },
  N = {
    onLoad: function() {
      for (var t = this, n = arguments.length, r = Array(n), o = 0; n > o; o++) r[o] = arguments[o];
      return a(e().mark((function n() {
        var a, o, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (e.prev = 0, u.default.getCurrentPage().route.toLowerCase().includes("/scenery/list")) {
                e.next = 18;
                break
              }
              if (void 0 !== b.wlGlobalData.locationAuth || b.wlGlobalData.trackLocation) {
                e.next = 8;
                break
              }
              return e.next = 6, F();
            case 6:
              e.next = 18;
              break;
            case 8:
              if (1 !== b.wlGlobalData.locationAuth || b.wlGlobalData.trackLocation) {
                e.next = 13;
                break
              }
              return e.next = 11, W();
            case 11:
              e.next = 18;
              break;
            case 13:
              if (1 !== b.wlGlobalData.locationAuth) {
                e.next = 18;
                break
              }
              if (!((a = b.wlGlobalData.trackLocation.locationTime) && (new Date).getTime() - a > 3e5)) {
                e.next = 18;
                break
              }
              return e.next = 18, W();
            case 18:
              e.next = 23;
              break;
            case 20:
              e.prev = 20, e.t0 = e.catch(0), console.log("proxy onLoad error", e.t0);
            case 23:
              b.wlGlobalData.isLocationCompleted = !0, k.default.emit("location_success", b.wlGlobalData.trackLocation), I || D(), t.sessionId || (t.sessionId = (0, p.md5)("" + f.default.unionId + u.default.getCurrentPageId() + (0, s.getCurrentTimeStamp)())), o = E(), (i = S(o, "options.outtrack")) && (getApp().wlGlobalData.outtrack = i), l.default.putData({
                event_id: "onLoad",
                event_name: "onLoad",
                extend_info: {
                  args: r,
                  data: o
                }
              }), t._isReady = !1, t._isRendered = !1, t._startRenderTime = (0, s.getCurrentTimeStamp)();
            case 34:
            case "end":
              return e.stop()
          }
        }), n, t, [
          [0, 20]
        ])
      })))()
    },
    onShow: function() {
      this._isEntry = !0, this._entryTime = (0, s.getCurrentTimeStamp)();
      var e = E();
      l.default.putData({
        event_id: "onShow",
        event_name: "onShow",
        extend_info: {
          data: e
        }
      }), wx.tcUtil && wx.tcUtil.onUserCaptureScreen((function() {
        if (u.default.isMpPageNow()) {
          var e = E();
          l.default.putData({
            event_id: "onUserCaptureScreen",
            event_name: "onUserCaptureScreen",
            extend_info: {
              data: e
            }
          })
        }
      }), !0), "function" == typeof wx.onScreenRecordingStateChanged && wx.onScreenRecordingStateChanged((function(e) {
        var t = E();
        l.default.putData({
          event_id: "onScreenRecording" + e.state,
          event_name: "onScreenRecording" + e.state,
          extend_info: {
            data: t
          }
        })
      }))
    },
    onReady: function() {
      this._isReady = !0;
      var e = E();
      l.default.putData({
        event_name: "onReadyRendered",
        firstRenderedTime: G(this._startRenderTime),
        extend_info: {
          data: e
        }
      })
    },
    onHide: function() {
      this._checkRender();
      var e = E(),
        t = G(this._entryTime);
      1 == this._isEntry ? this._isEntry = !1 : t = 0, l.default.putData({
        event_id: "onHide",
        event_name: "onHide",
        stayTime: t,
        extend_info: {
          data: e
        }
      }), l.default.rerport(), this.data && this.data._stayTimeTrackId && w.EventTrack.track(this.data._stayTimeTrackId, t)
    },
    onUnload: function() {
      this._checkRender();
      var e = E(),
        t = G(this._entryTime);
      1 == this._isEntry ? this._isEntry = !1 : t = 0;
      var n = {};
      if (n.data = e, l.default.needStorage && (0, x.isFn)(wx.batchGetStorageSync)) {
        var r = function() {
          var e = wx.getStorageInfoSync(),
            t = {},
            n = e.keys.filter((function(e) {
              return /^scenery/.test(e)
            })) || [];
          if (n.length && wx.batchGetStorageSync) {
            var r = wx.batchGetStorageSync(n);
            r && r.forEach((function(e, r) {
              t[n[r]] = e
            }))
          }
          return t
        }();
        n.storage = r
      }
      l.default.putData({
        event_id: "onUnload",
        event_name: "onUnload",
        stayTime: t,
        extend_info: n
      }), l.default.rerport(), this.data && this.data._stayTimeTrackId && w.EventTrack.track(this.data._stayTimeTrackId, t)
    },
    onShareAppMessage: function() {
      var e = E();
      l.default.putData({
        event_id: "onShareAppMessage",
        event_name: "onShareAppMessage",
        extend_info: {
          data: e
        }
      })
    },
    _renderedHandle: function() {
      this._isRendered = !0;
      var e = E();
      l.default.putData({
        event_name: "onAnimationRendered",
        firstRenderedTime: G(this._startRenderTime),
        extend_info: {
          data: e
        }
      })
    },
    _checkRender: function() {
      var e = E();
      this._isReady || l.default.putData({
        event_name: "onReadyRendered",
        firstRenderedTime: G(this._startRenderTime),
        extend_info: {
          data: e
        }
      }), this._isRendered || l.default.putData({
        event_name: "onAnimationRendered",
        firstRenderedTime: G(this._startRenderTime),
        extend_info: {
          data: e
        }
      })
    }
  },
  M = {},
  O = function() {
    var t = a(e().mark((function t(n, a, o) {
      var i, c, s, u, d, f;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            i = n[0], "component" == o ? q(c = M[a]) && c.call.apply(c, [this].concat(r(n))) : q(s = N[a]) && s.call.apply(s, [this].concat(r(n))), i && P.includes(i.type) && (u = i.mark || {}, d = JSON.stringify(u), f = E(this), l.default.putData({
              event_id: a,
              event_name: i.type,
              target: d,
              extend_info: {
                data: f,
                methodName: a,
                args: n
              }
            }), w.EventTrack.checkEvent(i));
          case 3:
          case "end":
            return e.stop()
        }
      }), t, this)
    })));
    return function(e, n, r) {
      return t.apply(this, arguments)
    }
  }(),
  j = function(t) {
    var n = t.originMethod,
      r = t.methodName,
      o = t.type;
    return n.toString().includes("async") ? function() {
      var t = a(e().mark((function t() {
        for (var a = arguments.length, i = Array(a), c = 0; a > c; c++) i[c] = arguments[c];
        var s, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, O.call(this, i, r, o), e.next = 4, n.call.apply(n, [this].concat(i));
            case 4:
              return e.abrupt("return", e.sent);
            case 7:
              e.prev = 7, e.t0 = e.catch(0), console.error(e.t0), s = E(this), u = e.t0.toString(), l.default.putData({
                event_id: r,
                event_name: "traceError",
                log_level: "error",
                error_msg: u,
                target: u,
                extend_info: {
                  data: s,
                  error: e.t0.stack,
                  methodName: r,
                  args: i
                }
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [0, 7]
        ])
      })));
      return function() {
        return t.apply(this, arguments)
      }
    }() : function() {
      for (var e = arguments.length, t = Array(e), a = 0; e > a; a++) t[a] = arguments[a];
      try {
        return O.call(this, t, r, o), n.call.apply(n, [this].concat(t))
      } catch (e) {
        console.error(e);
        var i = E(this),
          c = e.toString();
        l.default.putData({
          event_id: r,
          event_name: "traceError",
          log_level: "error",
          error_msg: c,
          extend_info: {
            data: i,
            error: e.stack,
            methodName: r,
            args: t
          }
        })
      }
    }
  },
  U = exports.proxyOptions = function(e, t) {
    Object.keys(e).forEach((function(n) {
      if (q(e[n])) {
        var r = e[n];
        e[n] = j({
          originMethod: r,
          methodName: n,
          type: t
        })
      }
    }))
  },
  F = (exports.$Page = function(e) {
    try {
      Object.keys(N).forEach((function(t) {
        e[t] || "onShareAppMessage" == t || (e[t] = function() {})
      })), U(e, "page"), e.behaviors = [v.default, m.default, g.default].concat(r(e.behaviors || []))
    } catch (e) {
      console.error(e)
    }
    Page(e)
  }, exports.$Component = function(e) {
    try {
      Object.keys(M).forEach((function(t) {
        e[t] || (e[t] = function() {})
      }));
      var t = e.methods || {};
      Object.keys(t).forEach((function(e) {
        var n = t[e];
        t[e] = j({
          originMethod: n,
          methodName: e,
          type: "component"
        })
      })), e.behaviors = [v.default, m.default, g.default].concat(r(e.behaviors || []))
    } catch (e) {
      console.error(e)
    }
    Component(e)
  }, exports.getLocationAuth = function() {
    var t = a(e().mark((function t() {
      var n = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.abrupt("return", new Promise((function(t) {
              var r;
              wx.getSetting ? wx.getSetting({
                success: (r = a(e().mark((function r(a) {
                  var o;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (!(o = a.authSetting["scope.userLocation"])) {
                          e.next = 8;
                          break
                        }
                        if (b.wlGlobalData.locationAuth = 1, n) {
                          e.next = 6;
                          break
                        }
                        return e.next = 6, W();
                      case 6:
                        e.next = 9;
                        break;
                      case 8:
                        b.wlGlobalData.locationAuth = 0;
                      case 9:
                        t(o);
                      case 10:
                      case "end":
                        return e.stop()
                    }
                  }), r, void 0)
                }))), function(e) {
                  return r.apply(this, arguments)
                }),
                fail: function(e) {
                  t(!1)
                }
              }) : t(!1)
            })));
          case 1:
          case "end":
            return t.stop()
        }
      }), t, void 0)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }()),
  W = function() {
    var t = a(e().mark((function t() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.abrupt("return", new Promise((function(e) {
              d.default.location({
                type: "gcj02",
                cache: 3600,
                showPrivacy: !1,
                timeout: 2,
                callback: function(t) {
                  t.locationFail || (b.wlGlobalData.trackLocation = {
                    countryId: t.Pid_path && t.Pid_path.length ? t.Pid_path[1] : 0,
                    countryName: t.detail && t.detail.address_component && t.detail.address_component.nation,
                    province: t.detail && t.detail.address_component && t.detail.address_component.province,
                    provinceId: t.Pid,
                    district: t.detail && t.detail.address_component && t.detail.address_component.district,
                    countyId: 0,
                    cityName: t.Name,
                    cityId: t.Id,
                    latitude: t.latitude,
                    longitude: t.longitude,
                    locationTime: (new Date).getTime()
                  }), e(!0)
                }
              })
            })));
          case 1:
          case "end":
            return e.stop()
        }
      }), t, void 0)
    })));
    return function() {
      return t.apply(this, arguments)
    }
  }(),
  B = exports.locationTrackReport = function() {
    function e() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, e)
    }
    return i(e, null, [{
      key: "trackFn",
      value: function(e) {
        var t = this;
        b.wlGlobalData.trackLocation ? (e(), this.tracked = !0) : (this.locationReportInterval && clearInterval(this.locationReportInterval), this.locationReportInterval = setInterval((function() {
          0 === b.wlGlobalData.locationAuth ? clearInterval(t.locationReportInterval) : b.wlGlobalData.trackLocation && (e(), t.tracked = !0, clearInterval(t.locationReportInterval))
        }), 1e3), setTimeout((function() {
          t.locationReportInterval && clearInterval(t.locationReportInterval), t.tracked || e()
        }), 5e3))
      }
    }]), e
  }();
B.tracked = !1, B.locationReportInterval = null;