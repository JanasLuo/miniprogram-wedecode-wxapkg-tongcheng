Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.Service = void 0, require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  s = require("../../../../@babel/runtime/helpers/objectSpread2"),
  u = require("../../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../../@babel/runtime/helpers/createClass"),
  o = require("../utils/util"),
  c = function() {
    function c() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      u(this, c), this.defaults = s({
        baseURL: "",
        taskId: null,
        canAbort: !1,
        header: {},
        timeout: 5e3,
        retry: 0,
        retryCount: 0,
        retryTimeout: 2e3,
        responseType: "text",
        dataType: "json",
        enableHttp2: !0,
        enableQuic: !0,
        canDomainDemotion: !0,
        createRequestId: null,
        onResponseNeedRetry: null,
        onHeadersReceived: null,
        onBeforeRequest: null,
        onAfterRequest: null,
        onSaveCache: null,
        onReadCache: null,
        onResponse: null,
        onRequest: null,
        onAbort: null
      }, e), this.requestInterceptors = new Set, this.responseInterceptors = new Set
    }
    var i, l;
    return a(c, [{
      key: "get",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "GET"
        }))
      }
    }, {
      key: "post",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "POST"
        }))
      }
    }, {
      key: "put",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "PUT"
        }))
      }
    }, {
      key: "delete",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "DELETE"
        }))
      }
    }, {
      key: "head",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "HEAD"
        }))
      }
    }, {
      key: "options",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "OPTIONS"
        }))
      }
    }, {
      key: "patch",
      value: function(e, t) {
        return this.request(s(s({
          url: e
        }, t), {}, {
          method: "PATCH"
        }))
      }
    }, {
      key: "request",
      value: function(t) {
        try {
          return t ? t.url && "string" == typeof t.url ? ((t = function(t, n) {
            var s = {},
              u = wx.tcValidate.isFunction;
            return new Set([].concat(e(Object.keys(t)), e(Object.keys(n)))).forEach((function(e) {
              var a = n[e],
                o = t[e];
              u(a) && u(o) ? s[e] = function(e) {
                return function() {
                  var t, n, s = r(e);
                  try {
                    for (s.s(); !(n = s.n()).done;) {
                      var u = n.value,
                        a = u.apply(this, arguments);
                      null != a && (t = a)
                    }
                  } catch (e) {
                    s.e(e)
                  } finally {
                    s.f()
                  }
                  return t
                }
              }([o, a]) : s[e] = null != a ? a : o
            })), s
          }(this.defaults, t)).createRequestId ? t.__TaskId__ = t.createRequestId(t) : t.__TaskId__ = wx.tcUtil.guid(), this._reuseOrRequest(t)) : Promise.reject("bad request, url is required and must be a string") : Promise.reject("bad request, config is required")
        } catch (t) {
          return Promise.reject(t)
        }
      }
    }, {
      key: "_reuseOrRequest",
      value: function(e) {
        var t = c.cachePool;
        if (t.has(e.__TaskId__)) return t.get(e.__TaskId__);
        var r = this._httpRequest(e);
        r.abort = r.cancel = function() {
          c.abort(e.__TaskId__)
        }, t.set(e.__TaskId__, r);
        var n = function() {
            t.delete(e.__TaskId__)
          },
          s = setTimeout(n, 3e3);
        return r.finally((function() {
          n(), clearTimeout(s)
        })), r
      }
    }, {
      key: "_httpRequest",
      value: (l = n(t().mark((function e(n) {
        var s, u, a, o, i, l, d, p, f, h;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n.__StartTime__ = Date.now(), n.header = Object.assign({}, this.defaults.header || {}, n.header || {}), n.retry = Math.min(1, n.retry || 0), n.retryCount = 0, s = r(this.requestInterceptors), e.prev = 2, s.s();
            case 4:
              if ((u = s.n()).done) {
                e.next = 13;
                break
              }
              if (a = u.value, e.t0 = a && n, !e.t0) {
                e.next = 11;
                break
              }
              return e.next = 10, a(n);
            case 10:
              n = e.sent;
            case 11:
              e.next = 4;
              break;
            case 13:
              e.next = 18;
              break;
            case 15:
              e.prev = 15, e.t1 = e.catch(2), s.e(e.t1);
            case 18:
              return e.prev = 18, s.f(), e.finish(18);
            case 21:
              if (n && n.url) {
                e.next = 23;
                break
              }
              return e.abrupt("return", Promise.reject("request has been aborted"));
            case 23:
              if (n.url.startsWith("http://") || n.url.startsWith("https://")) {
                e.next = 28;
                break
              }
              if (n.baseURL) {
                e.next = 26;
                break
              }
              return e.abrupt("return", Promise.reject("bad request, need baseUrl or url start with http:// or https://"));
            case 26:
              o = "".concat(n.baseURL, "/").concat(n.url), n.url = o.slice(0, 8) + o.slice(8).replace(/\/+/g, "/");
            case 28:
              if (!n.onReadCache) {
                e.next = 33;
                break
              }
              return e.next = 31, n.onReadCache(n);
            case 31:
              (l = e.sent) && (l.__fromCache__ = !0, i = Promise.resolve(l));
            case 33:
              d = (d = i || c.dispatchRequest(n, n.requestAdapter || c.defaultAdapter)).then((function(e) {
                return (e = e || {
                  errMsg: "request:fail unknown error",
                  errCode: -1
                }).config = n, n.__EndTime__ = Date.now(), n.onResponse && n.onResponse(e), n.onSaveCache && !e.__fromCache__ && n.onSaveCache(e), e
              })), p = r(this.responseInterceptors);
              try {
                for (p.s(); !(f = p.n()).done;) "function" == typeof(h = f.value) ? d = d.then(h) : h && (d = d.then(h.fulfilled, h.rejected))
              } catch (e) {
                p.e(e)
              } finally {
                p.f()
              }
              return e.abrupt("return", (n.onAfterRequest && (d = d.then(n.onAfterRequest, n.onAfterRequest)), d));
            case 38:
            case "end":
              return e.stop()
          }
        }), e, this, [
          [2, 15, 18, 21]
        ])
      }))), function(e) {
        return l.apply(this, arguments)
      })
    }, {
      key: "addRequestInterceptor",
      value: function(e) {
        e && this.requestInterceptors.add(e)
      }
    }, {
      key: "addResponseInterceptor",
      value: function(e) {
        e && this.responseInterceptors.add(e)
      }
    }, {
      key: "extend",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          r = t.options,
          n = t.requestInterceptors,
          s = t.responseInterceptors;
        return c.create({
          options: Object.assign({}, this.defaults, r || {}),
          requestInterceptors: [].concat(e(this.requestInterceptors), e(n || [])),
          responseInterceptors: [].concat(e(this.responseInterceptors), e(s || []))
        })
      }
    }, {
      key: "bindCtx",
      value: function(e) {
        var t = this;
        return new Proxy(t, {
          get: function(r, n, u) {
            return "bindCtx" === n ? r[n].bind(t) : ["get", "post", "put", "delete", "head", "options", "patch"].includes(n) ? function(r, u) {
              return t[n](r, s(s({}, u || {}), {}, {
                ctx: e
              }))
            } : "request" === n ? function(r) {
              return t.request(s(s({}, r || {}), {}, {
                ctx: e
              }))
            } : r[n]
          }
        })
      }
    }], [{
      key: "defaultAdapter",
      value: function(e) {
        return new Promise((function(t, r) {
          var n = wx.tcfw.getShadowInstance(),
            u = e.success,
            a = e.fail,
            o = e.onRequest,
            i = c.requestPool,
            l = s(s({}, e), {}, {
              success: function(e) {
                u && u(e), t(e)
              },
              fail: function(t) {
                a && a(t), r(t), t && "active" === t.isAbort && e.onAbort && e.onAbort(t, e)
              },
              complete: function() {
                i.delete(e.__TaskId__), i.delete(e.taskId)
              },
              onRequest: function(t) {
                e.__wxRequestTime__ = Date.now(), t.onHeadersReceived && t.onHeadersReceived((function(t) {
                  e.__headerReceivedTime__ = Date.now(), e.onHeadersReceived && e.onHeadersReceived(t, e)
                })), o && o(t, e, l)
              }
            }),
            d = n.$api.request(l);
          e.__TaskId__ && i.set(e.__TaskId__, d), e.taskId && i.set(e.taskId, d)
        }))
      }
    }, {
      key: "dispatchRequest",
      value: (i = n(t().mark((function e(r, n) {
        var s, u;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (u = function(e) {
                  if (e instanceof Error) return e;
                  if (e && e.errMsg && e.errMsg.includes("abort")) return e;
                  var t = +r.retryCount || 0;
                  return r.retry > 0 && t < r.retry ? (r.retryCount = t + 1, (0, o.sleep)(+r.retryTimeout || 0).then((function() {
                    return c.dispatchRequest(r, n)
                  }))) : e
                }, e.t0 = "function" == typeof r.onBeforeRequest, !e.t0) {
                e.next = 5;
                break
              }
              return e.next = 5, r.onBeforeRequest(r);
            case 5:
              return e.prev = 5, e.next = 8, n(r);
            case 8:
              if ((s = (s = e.sent) || {
                  errMsg: "request:fail 自定义 requestAdapter 响应为空",
                  errCode: -1
                }).config = r, e.t1 = r.onResponseNeedRetry, !e.t1) {
                e.next = 16;
                break
              }
              return e.next = 15, r.onResponseNeedRetry(s);
            case 15:
              e.t1 = e.sent;
            case 16:
              if (!e.t1) {
                e.next = 20;
                break
              }
              e.t2 = u(s), e.next = 21;
              break;
            case 20:
              e.t2 = s;
            case 21:
              return e.abrupt("return", e.t2);
            case 24:
              return e.prev = 24, e.t3 = e.catch(5), e.abrupt("return", u(e.t3 = e.t3 || {
                errMsg: "request:fail unknown error",
                errCode: -1
              }));
            case 27:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [5, 24]
        ])
      }))), function(e, t) {
        return i.apply(this, arguments)
      })
    }, {
      key: "create",
      value: function(e) {
        var t = e.options,
          r = e.requestInterceptors,
          n = e.responseInterceptors,
          s = new c(t);
        return s.requestInterceptors = new Set(r || []), s.responseInterceptors = new Set(n || []), s
      }
    }, {
      key: "abort",
      value: function(e) {
        var t = c.requestPool.get(e);
        t && t.abort && (t.abort(), c.requestPool.delete(e), c.cachePool.delete(e))
      }
    }]), c
  }();
exports.Service = c, c.requestPool = new Map, c.cachePool = new Map;