var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = function() {
    function e(e, t) {
      for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
      }
    }
    return function(t, r, n) {
      return r && e(t.prototype, r), n && e(t, n), t
    }
  }(),
  n = t(require("../../../util/util")),
  a = t(require("./navigation")),
  o = t(require("./User")),
  i = t(require("../utils/config")),
  u = require("../../../util/md5"),
  l = require("./dateTime"),
  s = t(require("./index")),
  d = t(require("./System")),
  f = t(require("./track")),
  c = (wx.tn.regeneratorRuntime, "wl240715"),
  p = function() {
    if (!v.needTrace) return v.needCollect = !1, void v.clear();
    getApp().wlGlobalData.worker || (getApp().wlGlobalData.worker = wx.tcWorker.createWorker());
    var e = getApp().wlGlobalData.worker,
      t = v.reportQueue.shift();
    e.onMessage(c, (function(e) {
      v.isWorkerCompressing = !1, v.upload({
        data: e.data
      }), g()
    })), e.postMessage({
      key: c,
      api: "LZString",
      data: t,
      debug: !0
    }), v.isWorkerCompressing = !0
  },
  g = function() {
    return v.isWorkerCompressing ? void 0 : v.reportQueue.length ? void p() : void(a.default.isMpPageNow() || getApp().wlGlobalData.worker && (getApp().wlGlobalData.worker.terminate(c), getApp().wlGlobalData.worker = null))
  },
  v = function() {
    function t() {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, t)
    }
    return r(t, null, [{
      key: "putData",
      value: function(e) {
        var r = e.delay,
          n = void 0 === r ? 0 : r,
          c = e.event_id,
          p = e.encryptedEventId,
          g = e.event_name,
          v = e.target,
          m = e.cost_time,
          _ = e.firstRenderedTime,
          y = void 0 === _ ? 0 : _,
          w = e.stayTime,
          h = void 0 === w ? 0 : w,
          b = e.log_level,
          k = void 0 === b ? "trace" : b,
          I = e.error_msg,
          S = void 0 === I ? "" : I,
          C = e.extend_info,
          x = void 0 === C ? {} : C;
        if (t.needCollect) try {
          if (-1 === (k = ["fatal", "error", "warn", "info", "debug", "trace"].indexOf(k))) return;
          var q = (0, l.getCurrentTimeStamp)(),
            D = a.default.getCurrentPage(),
            P = a.default.getOptions(),
            Q = t.locationInfo,
            T = Q.longitude,
            O = Q.latitude,
            A = a.default._pageConfig[D.route] || {},
            G = a.default._pageConfig[a.default.getLastPage().route] || {};
          t.collectData || delete x.data, x.systemInfo = d.default.systemInfo;
          try {
            var L = wx.getStorageInfoSync();
            x.storageInfo = {
              currentSize: L.currentSize,
              limitSize: L.limitSize
            }
          } catch (e) {
            console.error(e), x.storageInfo = {
              error_msg: e.toString()
            }
          }
          c = c || g;
          var R = {
            log_time: q - n,
            from_type: 0,
            plat_id: i.default.platId,
            unique_key: o.default.unionId,
            session_id: t.sessionId,
            page_session_id: D.sessionId,
            event_id: p || (0, u.md5)("" + o.default.unionId + c + q),
            event_name: g,
            target: v,
            page_type: A.id,
            page_route: D.route,
            parent_page_session: a.default.getLastPage().sessionId,
            parent_page_type: G.id,
            parent_page_route: a.default.getLastPage().route,
            ref_id: a.default.getRefid(),
            member_id: o.default.memberId,
            wx_scene: P.scene,
            user_ip: "",
            lon: T,
            lat: O,
            flutter_version: "",
            rn_version: "",
            wx_version: d.default.version,
            device_brand: d.default.systemInfo.brand,
            device_model: d.default.systemInfo.model,
            device_system: d.default.systemInfo.system,
            cost_time: m,
            first_content_paint: y,
            time_on_page: h,
            log_level: k,
            error_msg: S,
            env: ["release", "trial", "develop"].indexOf(d.default.env),
            extend_info: JSON.stringify(x)
          };
          t.traceQueue.push(s.default.deepClone(R)), JSON.stringify(t.traceQueue).length >= t.limitStrLength && t.rerport()
        } catch (e) {
          console.error(e), f.default.ev({
            productCode: 2003,
            label: "Tracer",
            value: e.toString(),
            category: "error",
            action: "putData"
          })
        }
      }
    }, {
      key: "clear",
      value: function() {
        t.traceQueue = []
      }
    }, {
      key: "rerport",
      value: function() {
        if (t.traceQueue.length) {
          if (!t.needCompress) return t.upload({
            data: JSON.stringify(t.traceQueue),
            header: {
              needCompress: 0
            }
          }), void t.clear();
          t.reportQueue.push(s.default.deepClone(t.traceQueue)), t.clear(), g()
        }
      }
    }, {
      key: "upload",
      value: (c = function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(a, o) {
              try {
                var i = t[a](o),
                  u = i.value
              } catch (e) {
                return void r(e)
              }
              return i.done ? void e(u) : Promise.resolve(u).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function t(r) {
        var a = r.data,
          o = void 0 === a ? "" : a,
          u = r.header,
          l = void 0 === u ? {} : u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!d.default.isDevelop) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              setTimeout((function() {
                n.default.requestData({
                  url: i.default.wchat17u + "/scenerytracelog/trace",
                  method: "POST",
                  header: l,
                  data: o,
                  timeout: 300
                })
              }));
            case 3:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), function(e) {
        return c.apply(this, arguments)
      })
    }]), t;
    var c
  }();
exports.default = v, v.isWorkerCompressing = !1, v.traceQueue = [], v.reportQueue = [], v.limitStrLength = 1e5, v.locationInfo = {}, v.sessionId = "", v.needCollect = !0, v.needTrace = !0, v.collectData = !1, v.needCompress = !1, v.reqStatusPattern = new RegExp("^5"), v.needRes = !0, v.needStorage = !1;