var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, s) {
        try {
          var o = t[i](s),
            a = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(a) : Promise.resolve(a).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}

function n() {
  return {
    networkType: (e = l.default.systemInfo && l.default.systemInfo.networkType, "string" == typeof e ? e : e && e.networkType || ""),
    networkStatus: l.default.systemInfo && l.default.systemInfo.networkStatus || null,
    networkWeak: l.default.systemInfo && l.default.systemInfo.networkWeak || null
  };
  var e
}

function i(e) {
  return e ? "string" == typeof e ? e : e.errMsg || e.ResultMsg || e.message || "" : ""
}

function s(e) {
  if (e && 200 === e.StateCode) return !1;
  var t = i(e).toLowerCase();
  return !/request:fail (cancel(ed|led)?|abort|interrupted)/.test(t) && (function() {
    var e = n(),
      t = e && e.networkStatus;
    return e && "none" === e.networkType || t && !1 === t.isConnected
  }() || v.some((function(e) {
    return t.indexOf(e) > -1
  })))
}

function o(e) {
  return e && e.type ? e.type : ""
}

function a() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = e.pageType,
    r = void 0 === t ? "" : t,
    n = e.debug,
    i = void 0 !== n && n,
    s = e.debugPrefix,
    a = void 0 === s ? "[network-recover]" : s,
    u = e.recoverDebounce,
    c = void 0 === u ? f : u,
    l = e.recoverMinInterval,
    h = void 0 === l ? y : l,
    v = e.getFailureKey,
    d = void 0 === v ? o : v,
    g = e.retry;
  return new k({
    pageType: r,
    debug: i,
    debugPrefix: a,
    recoverDebounce: c,
    recoverMinInterval: h,
    getFailureKey: d,
    retry: g
  })
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var u = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  c = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }();
exports.getNetworkSnapshot = n, exports.getErrorMsg = i, exports.isNetworkError = s, exports.createNetworkRecover = a;
var l = t(require("./System")),
  h = t(require("./Tracer")),
  f = 300,
  y = 3e3,
  v = ["timeout", "request:fail", "err_connection", "err_name_not_resolved", "err_internet_disconnected", "err_network", "403 forbidden"],
  k = function() {
    function t(e) {
      (function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      })(this, t), Object.assign(this, e), this.failures = {}, this.retryTimer = null, this.retrying = !1, this.checkingNetwork = !1, this.lastRetryAt = 0, this.started = !1, this.context = {}
    }
    return c(t, [{
      key: "log",
      value: function() {
        var e;
        if (this.debug) {
          for (var t = arguments.length, r = Array(t), n = 0; t > n; n++) r[n] = arguments[n];
          (e = console).log.apply(e, [this.debugPrefix].concat(r))
        }
      }
    }, {
      key: "start",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.context = e, this.started || (this.started = !0, this.log("start"))
      }
    }, {
      key: "stop",
      value: function() {
        this.started = !1, this.failures = {}, this.context = {}, this.retrying = !1, this.checkingNetwork = !1, this.lastRetryAt = 0, this.log("stop"), this.clearRetryTimer()
      }
    }, {
      key: "checkNetworkRequest",
      value: function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e3;
        return new Promise((function(r) {
          if (wx.downloadFile) {
            var n = Date.now();
            wx.downloadFile({
              url: "https://file.40017.cn/img140017cnproduct/mpwl/list/cdn_check_min.png?t=" + n,
              timeout: t,
              success: function() {
                e.log("checkNetworkRequest success", Date.now() - n), r(!0)
              },
              fail: function(t) {
                e.log("checkNetworkRequest fail", Date.now() - n, t), r(!1)
              }
            })
          } else r(!1)
        }))
      }
    }, {
      key: "clearRetryTimer",
      value: function() {
        this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null)
      }
    }, {
      key: "scheduleRecoverRetry",
      value: function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.recoverDebounce;
        !this.started || this.retryTimer || this.retrying || this.checkingNetwork || !this.hasFailures() || (this.retryTimer = setTimeout((function() {
          e.retryTimer = null, e.checkAndRetryFailedRequests()
        }), t), this.log("scheduleRecoverRetry", Object.keys(this.failures), t))
      }
    }, {
      key: "checkAndRetryFailedRequests",
      value: (o = r(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!this.retrying && !this.checkingNetwork && this.hasFailures()) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return this.checkingNetwork = !0, this.log("checkAndRetryFailedRequests start", Object.keys(this.failures)), e.prev = 4, e.next = 7, this.checkNetworkRequest();
            case 7:
              if (r = e.sent, this.log("checkAndRetryFailedRequests result", r), !r || !this.hasFailures()) {
                e.next = 12;
                break
              }
              return e.next = 12, this.retryFailedRequests();
            case 12:
              e.next = 17;
              break;
            case 14:
              e.prev = 14, e.t0 = e.catch(4), this.log("checkAndRetryFailedRequests error", e.t0);
            case 17:
              return e.prev = 17, this.checkingNetwork = !1, this.hasFailures() && this.scheduleRecoverRetry(this.recoverMinInterval), e.finish(17);
            case 21:
            case "end":
              return e.stop()
          }
        }), t, this, [
          [4, 14, 17, 21]
        ])
      }))), function() {
        return o.apply(this, arguments)
      })
    }, {
      key: "retryFailedRequests",
      value: function() {
        var t = r(e().mark((function t() {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!this.retrying && this.hasFailures()) {
                  e.next = 2;
                  break
                }
                return e.abrupt("return");
              case 2:
                if (this.retrying = !0, this.lastRetryAt = Date.now(), this.log("retryFailedRequests start", Object.keys(this.failures)), e.prev = 5, "function" != typeof this.retry) {
                  e.next = 9;
                  break
                }
                return e.next = 9, this.retry.call(this, this.failures, this.context);
              case 9:
                e.next = 14;
                break;
              case 11:
                e.prev = 11, e.t0 = e.catch(5), this.log("retryFailedRequests error", e.t0);
              case 14:
                return e.prev = 14, this.retrying = !1, e.finish(14);
              case 17:
              case "end":
                return e.stop()
            }
          }), t, this, [
            [5, 11, 14, 17]
          ])
        })));
        return function() {
          return t.apply(this, arguments)
        }
      }()
    }, {
      key: "hasFailures",
      value: function() {
        return Object.keys(this.failures).length > 0
      }
    }, {
      key: "recordFail",
      value: function(e) {
        if (!this.started) return !1;
        if (!e || !s(e.error)) return !1;
        var t = this.getFailureKey(e);
        if (!t) return !1;
        var r = this.failures[t],
          o = n(),
          a = i(e.error);
        return this.failures[t] = u({}, r, e, {
          errorMsg: r && r.errorMsg || a,
          network: r && r.network || o,
          recordedAt: r && r.recordedAt || Date.now()
        }), r || (this.log("recordFail", t, this.failures[t]), this.trackFail(this.failures[t])), this.scheduleRecoverRetry(), !0
      }
    }, {
      key: "markSuccess",
      value: function(e) {
        if (this.started) {
          var t = this.getFailureKey(e),
            r = this.failures[t];
          r && (this.log("markSuccess", t, e, r), this.trackRecover(r, this.isNetworkRecoverSuccess(e)), delete this.failures[t], this.hasFailures() || this.clearRetryTimer())
        }
      }
    }, {
      key: "isNetworkRecoverSuccess",
      value: function(e) {
        return !(!e || !e._networkRecoverRetry)
      }
    }, {
      key: "trackFail",
      value: function(e) {
        var t = n();
        h.default.putData({
          event_name: "weak_network_fail",
          target: e.url,
          log_level: "error",
          error_msg: e.errorMsg,
          extend_info: {
            "页面类型": this.pageType,
            "请求路径": e.url,
            "失败信息": e.errorMsg,
            "失败网络类型": e.network.networkType,
            "当前网络快照": t
          }
        })
      }
    }, {
      key: "trackRecover",
      value: function(e, t) {
        var r = n();
        h.default.putData({
          event_name: t ? "weak_network_recover_success" : "weak_network_recover_success_normal",
          target: e.url,
          log_level: "info",
          error_msg: e.errorMsg,
          extend_info: {
            "页面类型": this.pageType,
            "请求路径": e.url,
            "失败信息": e.errorMsg,
            "失败网络类型": e.network.networkType,
            "恢复网络类型": r.networkType,
            "当前网络快照": r,
            "间隔时间ms": Date.now() - e.recordedAt
          }
        })
      }
    }]), t;
    var o
  }();
exports.default = a;